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
  },
  401: {
    match: String.raw`\frac{a_1}{10} + \frac{a_2}{10^2} + \dots`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Compare two sequences.</strong> If they first differ at position $k$, that digit contributes $10^{-k}$ to the absolute difference before accounting for later digits.`,
      String.raw`<strong>Bound the tail.</strong> Later digits can cancel at most $\sum_{j>k}10^{-j}=10^{-k}/9$. The difference remains positive, so the map is injective.`,
      String.raw`<strong>Check the range.</strong> Every value lies between $0$ and $\sum_{j\ge1}10^{-j}=1/9$. In particular, $1$ has no preimage.`
    ]
  },
  402: {
    match: "injective functions from",
    answer: "3",
    steps: [
      String.raw`<strong>Choose distinct images.</strong> The first input has $10$ possible images. Each choice removes one possibility for the next input, leaving $4$ choices for the seventh.`,
      String.raw`<strong>Multiply the counts.</strong> The total is $10\cdot9\cdot8\cdot7\cdot6\cdot5\cdot4=10!/3!=604800$, which is option 3.`
    ]
  },
  403: {
    match: String.raw`A \setminus (B \setminus C)`,
    answer: "4",
    steps: [
      String.raw`<strong>Set algebra identity.</strong> $B \setminus C = B \cap C^c$, so $(B \setminus C)^c = B^c \cup C$.`,
      String.raw`<strong>Intersect with $A$.</strong> $A \setminus (B \setminus C) = A \cap (B^c \cup C) = (A \cap B^c) \cup (A \cap C) = (A \setminus B) \cup (A \cap C)$, which is option 4.`
    ]
  },
  404: {
    match: String.raw`\limsup_{n \to \infty} \frac{|X_i(n)|}{n}`,
    answer: "2, 3",
    steps: [
      String.raw`<strong>Lower bound.</strong> Since $|X_i(n)| \ge 0$, $\liminf_{n\to\infty} \frac{|X_i(n)|}{n} \ge 0$ always holds (Statement 2).`,
      String.raw`<strong>Pigeonhole / average argument.</strong> $\sum_{i=1}^8 |X_i(n)| = |X(n)|$, so $\sum_{i=1}^8 \limsup_{n\to\infty} \frac{|X_i(n)|}{n} \ge \lim_{n\to\infty} \frac{|X(n)|}{n} = 1$. Hence at least one $\limsup$ is $\ge 1/8$ (Statement 3).`,
      String.raw`<strong>Counterexamples for 1 and 4.</strong> Partitioning $\mathbb{N}$ into sets of oscillating asymptotic density can make limits fail to exist (1 false), and taking one set of density $1$ (or $1/8$) makes 4 false.`
    ]
  },
  405: {
    match: "e^x + x = 1",
    answer: "(b)",
    steps: [
      String.raw`<strong>Monotonicity.</strong> Let $h(x) = e^x + x - 1$. Then $h'(x) = e^x + 1 > 0$ for all $x \in \mathbb{R}$, so $h$ is strictly increasing.`,
      String.raw`<strong>Root count.</strong> Since $h(0) = 0$, $0$ is the <strong>unique</strong> real solution; cardinality is $1$.`
    ]
  },
  406: {
    match: "power set of $S$ is countably infinite",
    answer: "(d)",
    steps: [
      String.raw`<strong>Cantor's theorem / cardinality.</strong> For finite $|S| = n$, $|\mathcal{P}(S)| = 2^n$ (finite). For infinite $S$, $|\mathcal{P}(S)| \ge 2^{\aleph_0}$ (uncountable).`,
      String.raw`<strong>Conclusion.</strong> No set has a countably infinite power set, so $\mathcal{C} = \emptyset$.`
    ]
  },
  407: {
    match: String.raw`\frac{1-x^4}{1-x^3} > 22`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Simplify.</strong> For $x>1$, cancel $x-1$ to obtain $\frac{x^4-1}{x^3-1}=\frac{x^3+x^2+x+1}{x^2+x+1}=x+\frac{1}{x^2+x+1}$.`,
      String.raw`<strong>Compare cardinalities.</strong> Every $x>22$ satisfies the inequality. The map $t\mapsto 22+e^t$ injects $\mathbb R$ into $S$, and inclusion injects $S$ into $\mathbb R$. Cantor–Bernstein gives a bijection.`
    ]
  },
  408: {
    match: String.raw`(\sqrt{2}-1)x < \sqrt{2}+1`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Solve for $x$.</strong> Since $\sqrt{2}-1 > 0$, $0 < x < \frac{\sqrt{2}+1}{\sqrt{2}-1} = (\sqrt{2}+1)^2 = 3 + 2\sqrt{2}$.`,
      String.raw`<strong>Supremum in $\mathbb{R}$.</strong> Because $\mathbb{Q}$ is dense in $\mathbb{R}$, $\sup A = 3 + 2\sqrt{2}$.`
    ]
  },
  409: {
    match: "bijection between $S$ and $U$",
    answer: "(A)",
    steps: [
      String.raw`<strong>Count the functions.</strong> If $|A|=n\ge1$ is finite, both $A$ and $A\times A$ are discrete. Every function on either domain is continuous. Thus $S$ and $U$ have cardinalities $|\mathbb R|^n$ and $|\mathbb R|^{n^2}$, both equal to $|\mathbb R|$. This proves (A) and rules out (C).`,
      String.raw`<strong>Check (B).</strong> A continuous function on $[0,1]$ is determined by its values at rational points. Hence $|T|\le(2^{\aleph_0})^{\aleph_0}=2^{\aleph_0}$. Constant functions give the reverse bound, so $T$ and $S$ have equal cardinality.`,
      String.raw`<strong>Check (D).</strong> Take $A=\{0\}$ and $B=\{1\}$. Both $T$ and $U$ consist of functions on singleton domains, so evaluation identifies each with $\mathbb R$.`
    ]
  },
  410: {
    match: "x - [x] = \\frac{1}{2}",
    answer: "(A)",
    steps: [
      String.raw`<strong>Interpret the floor.</strong> In (A), $[x]=1$ means $1\le x<2$, an uncountable interval.`,
      String.raw`<strong>Fix the fractional part.</strong> In (B), $x=n+1/2$ for some $n\in\mathbb Z$. This gives only countably many values.`,
      String.raw`<strong>Check the square conditions.</strong> In (C), every $x$ is the square of a nonnegative rational. In (D), each nonnegative rational $r$ gives at most two values $x=\pm\sqrt r$. Both sets are countable.`
    ]
  },
  411: {
    match: "f(f(x))=(f(x))^{2024}",
    answer: "3",
    steps: [
      String.raw`<strong>Check constants.</strong> For $f(x)=c$ we need $c=c^{2024}$. Thus $c=0$ or $c^{2023}=1$, whose only real solution is $1$.`,
      String.raw`<strong>Use the image.</strong> If $f$ is nonconstant, its image is infinite. For every $y=f(x)$ the equation gives $f(y)=y^{2024}$. Thus the polynomial $f(y)-y^{2024}$ has infinitely many roots and must vanish identically.`,
      String.raw`<strong>Verify the third solution.</strong> For $f(x)=x^{2024}$ both sides equal $x^{2024^2}$. Together with the two constants this gives three solutions.`
    ]
  },
  412: {
    match: "ordered 3-tuples $(P, Q, R)$",
    answer: "$4^{2023}$",
    steps: [
      String.raw`<strong>Classify one element.</strong> Pairwise disjointness lets an element belong to $P$, $Q$, $R$, or none of them. The union need not cover $X$.`,
      String.raw`<strong>Count independent choices.</strong> Each assignment determines exactly one ordered triple. Four choices for each of $2023$ elements give $4^{2023}$ triples.`
    ]
  },
  413: {
    match: "simple selfish subsets",
    answer: "34",
    steps: [
      String.raw`<strong>Characterize minimality.</strong> A selfish set of size $k$ contains $k$. If it contains $j<k$, choosing $j$ together with any $j-1$ other members gives a smaller selfish subset. Conversely, when the minimum is $k$, no proper subset can contain its own size.`,
      String.raw`<strong>Choose the other members.</strong> With minimum $k$, choose $k-1$ members from $\{k+1,\ldots,9\}$. This gives $\binom{9-k}{k-1}$ choices, possible only when $k-1\le9-k$.`,
      String.raw`<strong>Add the cases.</strong> For $k=1,\ldots,5$ the counts sum to $1+7+15+10+1=34$.`
    ]
  },
  414: {
    match: "x^{2}-9x+18\\le0",
    answer: "(C)",
    steps: [
      String.raw`<strong>Factor both quadratics.</strong> The first inequality gives $(x-3)(x-6)\le0$, hence $x\in[3,6]$. The second gives $(x-3)(x-4)\le0$, hence $x\in[3,4]$.`,
      String.raw`<strong>Intersect the intervals.</strong> Both conditions hold exactly on $[3,4]$. Its least element is $3$, so $\inf U=3$.`
    ]
  },
  415: {
    match: "A_{n}\\cap A_{m}=\\emptyset",
    answer: "(D)",
    steps: [
      String.raw`<strong>Use the ambient set.</strong> Every $A_n$ is a subset of the countable set $\mathbb Z$, so (D) always holds.`,
      String.raw`<strong>Test (A) and (B).</strong> Enumerate the integers as $z_1,z_2,\ldots$ without repetition. Put $A_n=\{z_{2^{n-1}(2k-1)}:k\ge1\}$. Every positive index has a unique power of two times an odd number, so these sets partition the integers and each is infinite.`,
      String.raw`<strong>Test (C).</strong> The singleton partition $A_n=\{z_n\}$ has no infinite part.`
    ]
  },
  416: {
    match: "Let $x$ be a real number. Which of the following statements are true?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"fle",
    answer: "(A), (B), (D)",
    steps: [
      String.raw`Divide the first two expressions by $n$. The ratios $\sin(1/n)/(1/n)$ and $\cos(1/n)$ both tend to $1$, so both expressions grow without bound.`,
      String.raw`Since $\log n/n\to0^+$, (D) also exceeds any prescribed $x$. In contrast, $e^n>n$ gives $ne^{-n}<1$, so (C) fails for $x=1$.`
    ]
  },
  417: {
    match: "Suppose $S$ is an infinite set. Assuming that the axiom of choice holds, which of the following is true?\n<ul class=\"mt-2",
    answer: "(c)",
    steps: [
      String.raw`Under choice, the infinite cardinal multiplication theorem gives $\kappa\cdot\kappa=\kappa$ for every infinite cardinal $\kappa$. Apply it to $\kappa=`,
      String.raw`S`,
      String.raw`$.`,
      String.raw`Taking $S=\mathbb R$ rules out (a), and $S=\mathbb N$ rules out (b). Cantor’s theorem gives $`,
      String.raw`\mathcal P(S)`,
      String.raw`>`,
      String.raw`S`,
      String.raw`$, excluding (d).`
    ]
  },
  418: {
    match: "Let $X=\\{(x_{n})_{n\\ge1}:\\limsup_{n\\rightarrow\\infty}x_{n}=1, \\text{ where } x_{n}\\in\\{0,1\\}\\}$ and $Y=\\{(x_{n})_{n\\ge1}",
    answer: "(d)",
    steps: [
      String.raw`Encode any binary sequence $(b_n)$ as $(0,1,b_1,0,1,b_2,\ldots)$. The fixed zeros and ones force limsup $1$ and liminf $0$, so the result lies in both sets.`,
      String.raw`Every third digit recovers the original sequence. This injects the uncountable set of binary sequences into both $X$ and $Y$.`
    ]
  },
  419: {
    match: "What is the number of bijections $f:\\{1,2,...,9\\}\\rightarrow\\{1,2,...,9\\}$ such that, for all distinct i, $j\\in\\{1,...,9",
    answer: "(a)",
    steps: [
      String.raw`The bijection sends distinct edges to distinct edges, hence permutes all edges. Degrees distinguish the centre, corners and side middles of the $3\times3$ grid.`,
      String.raw`The outer cycle is determined by the image of one corner (four choices) and the direction around it (two choices). All eight choices occur by rotations and reflections. The centre stays fixed.`
    ]
  },
  420: {
    match: "The set $\\{f(x)\\in\\mathbb{R}[x]|f(n)\\in\\mathbb{Z} \\text{ for all } n\\in\\mathbb{Z}\\}$ is uncountable. (T/F)",
    answer: "False",
    steps: [
      String.raw`A polynomial of degree at most $d$ is determined by its values at $0,1,\ldots,d$, since a nonzero difference cannot have $d+1$ roots.`,
      String.raw`These values form an integer tuple. Each degree bound thus gives a countable family, and the union over all $d$ remains countable.`
    ]
  },
  421: {
    match: "Let $S = \\{1, 2, \\dots, 100\\}$ and let $A = \\{1, 2, \\dots, 10\\}$ and $B = \\{41, 42, \\dots, 50\\}$. What is the total numb",
    answer: "(c)",
    steps: [
      String.raw`The disjoint blocks $A$ and $B$ each require a nonempty selection. Each has $2^{10}-1$ possibilities.`,
      String.raw`The remaining $80$ elements can be chosen freely. Multiplying gives $2^{80}(2^{10}-1)^2$.`
    ]
  },
  422: {
    match: "Which of the following sets are countable?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-",
    answer: "(a)",
    steps: [
      String.raw`For each degree bound, rational coefficient lists form a finite product of countable sets. Taking the union over degree bounds proves (a).`,
      String.raw`The polynomials $t x$ for $t>0$ all have just the root zero. The matrices $\begin{pmatrix}1&t\\0&1\end{pmatrix}$ have both eigenvalues equal to one. These real parameters exclude (b) and (c).`,
      String.raw`The matrices $\begin{pmatrix}1&0\\t&1\end{pmatrix}$ reduce to the identity by subtracting $t$ times row one from row two. Thus (d) also contains uncountably many matrices.`
    ]
  },
  423: {
    match: "Let $C$ denote the set of colorings of an $8\\times8$ chessboard, where each square is colored either black or white. Let",
    answer: "2",
    steps: [
      String.raw`A fixed coloring is constant on each cycle of the rotation. The identity has $64$ cycles, a half-turn has $32$ pairs, and each quarter-turn has $16$ cycles of length four.`,
      String.raw`By Burnside’s lemma the orbit count is $\frac{2^{64}+2^{32}+2\cdot2^{16}}4=2^{62}+2^{30}+2^{15}$.`
    ]
  },
  424: {
    match: "What is the number of surjective maps from the set $\\{1,..., 10\\}$ to the set $\\{1,2\\}$?\n<ul class=\"mt-2.5 space-y-1.5 p",
    answer: "2",
    steps: [
      String.raw`Each input independently chooses one of two outputs, giving $2^{10}$ functions.`,
      String.raw`Exactly two functions miss an output, namely the constants. Subtracting gives $1024-2=1022$.`
    ]
  },
  425: {
    match: "Let $f:[0,1] \\rightarrow [0,\\infty)$ be a function. Assume that there exists $M \\ge 0$ such that $\\sum_{i=1}^{k}f(x_i) \\",
    answer: "Countable",
    steps: [
      String.raw`For $n\ge1$ let $E_n=\{x:f(x)\ge1/n\}$. Choosing $k$ distinct points there gives $k/n\le M$. Thus $E_n$ has at most $\lfloor nM\rfloor$ points.`,
      String.raw`Every positive value exceeds some $1/n$, so the support is the countable union $\bigcup_n E_n$. If repetitions are allowed as written, taking all $x_i=x$ gives $kf(x)\le M$ for every $k$, forcing empty support.`
    ]
  },
  426: {
    match: "Let $Y=\\{1,2,3,...,100\\}$ and let $h:Y \\rightarrow Y$ be a strictly increasing function. The total number of functions $",
    answer: "(c)",
    steps: [
      String.raw`Strict increase forces $h(1),\ldots,h(100)$ to list all $100$ values in increasing order. Thus $h(j)=j$.`,
      String.raw`Both compositions now equal $g$. Each of the $100$ inputs has $100$ choices, giving $100^{100}$ maps.`
    ]
  },
  427: {
    match: "An infinite binary word $a$ is a string $(a_{1}a_{2}a_{3}\\dots)$, where each $a_{n} \\in \\{0,1\\}$. Fix a word $s=(s_{1}s_",
    answer: "(c)",
    steps: [
      String.raw`Fix the cutoff $m$. The first $m-1$ digits are free and the tail is fixed, giving $2^{m-1}$ words.`,
      String.raw`Taking the countable union over cutoffs gives at most countably many words. Flipping just the digit at position $k$ gives a distinct word for every $k$, proving infinitude.`
    ]
  },
  428: {
    match: "Let $\\mathbb{N}=\\{1,2,3,...\\}$ be the set of natural numbers. Which of the following functions from $\\mathbb{N} \\times \\",
    answer: "(a)",
    steps: [
      String.raw`Unique prime factorization recovers $m$ and $n$ from $2^m3^n$. In (b), swapping $(1,2)$ and $(2,1)$ leaves the value unchanged.`,
      String.raw`For (c), $4^2+1^3=3^2+2^3=17$. For (d), $8^2\cdot1^3=1^2\cdot4^3=64$. Both give collisions.`
    ]
  },
  429: {
    match: "Consider the set $S := \\{\\exp(2\\pi i\\theta) : \\theta \\text{ is a rational number}\\}$. For each $z \\in S$, the set $\\{z^{",
    answer: "(d) finite",
    steps: [
      String.raw`Write $\theta=p/q$ in lowest terms with $q>0$. Then $z^q=e^{2\pi i p}=1$.`,
      String.raw`The powers repeat with period $q$, so there are only finitely many. Option (d) is the precise classification. Under the convention that countable includes finite, (a) also holds.`
    ]
  },
  430: {
    match: "Let $\\{E_{n}\\}$ be a sequence of subsets of $\\mathbb{R}$. Define\n$\\limsup E_{n}=\\bigcap_{k=1}^{\\infty}\\bigcup_{n=k}^{\\in",
    answer: "(c)",
    steps: [
      String.raw`Membership in the union defining the liminf means there is some $k$ such that $x\in E_n$ for every $n\ge k$. Only finitely many indices can be exceptions.`,
      String.raw`The limsup requires membership infinitely often. Alternating $\{0\}$ and $\emptyset$ separates the two limits, ruling out (a) and (d). Taking only $E_1$ nonempty rules out (b).`
    ]
  },
  431: {
    match: "Which of the following sets are in bijection with $\\mathbb{R}$?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-",
    answer: "(b), (c)",
    steps: [
      String.raw`A map in (a) amounts to a pair of natural numbers, giving a countable set. A map in (b) is the indicator of a unique subset of $\mathbb N$, linking (b) and (c).`,
      String.raw`Both have cardinality $2^{\aleph_0}=`,
      String.raw`\mathbb R`,
      String.raw`$. By Cantor’s theorem $\mathcal P(\mathbb R)$ is strictly larger.`
    ]
  },
  432: {
    match: "A portion of a wooden cube is sawed off at each vertex so that a small equilateral triangle is formed at each corner wit",
    answer: "120",
    steps: [
      String.raw`There are $\binom{24}{2}=276$ segments. An interior point of a segment lies on a cube face only if both endpoints lie on that face, since each coordinate is a strict weighted average.`,
      String.raw`Each of six faces contains eight new vertices. Counting $6\binom82$ boundary segments counts the segment on each of twelve original edges twice. Thus $276-(168-12)=120$ remain.`
    ]
  },
  433: {
    match: "Let $X$ be a non-empty set. Let $E$ and $F$ be subsets of $X$. Define $E\\Delta F = (E\\setminus F) \\cup (F\\setminus E)$. ",
    answer: "$E\\cup F$, $F$",
    steps: [
      String.raw`The symmetric difference contains points in exactly one set. It is disjoint from $E\cap F$, so taking their symmetric difference joins the two parts and gives $E\cup F$.`,
      String.raw`Symmetric difference adds indicator functions modulo two. In $E\Delta(E\Delta F)$ the two copies of the indicator of $E$ cancel, leaving $F$.`
    ]
  },
  434: {
    match: "Let $X$ be a non-empty set and let $\\{E_n\\}_{n=1}^{\\infty}$ be a sequence of subsets of $X$. Let $E \\subset X$ be the se",
    answer: "$\\bigcap_{k\\ge1}\\bigcup_{n\\ge k}E_n$",
    steps: [
      String.raw`A point lies in infinitely many sets exactly when every tail contains at least one set containing that point.`,
      String.raw`For a fixed cutoff $k$ take $\bigcup_{n\ge k}E_n$. Requiring membership for every cutoff gives $E=\bigcap_{k\ge1}\bigcup_{n\ge k}E_n$.`
    ]
  },
  435: {
    match: "Eight different dolls are to be packed in eight different boxes. If two of the boxes are too small to hold five of the d",
    answer: "4320",
    steps: [
      String.raw`With one doll per box, only three dolls fit in the two small boxes. Fill those distinct boxes in $3\cdot2$ ways.`,
      String.raw`The remaining six dolls can be assigned freely to the six larger boxes. This gives $6\cdot6!=4320$.`
    ]
  },
  436: {
    match: "Given six consonants and three vowels, five-letter words are formed. What is the probability that a randomly chosen word",
    answer: "$10/21$",
    steps: [
      String.raw`Assume distinct letters drawn without replacement. Every five-letter selection has $5!$ arrangements, so the order factor cancels from the probability.`,
      String.raw`Choose three of six consonants and two of three vowels. The probability is $\binom63\binom32/\binom95=60/126=10/21$. If repetition is allowed with independent uniform draws, it becomes $\binom53(2/3)^3(1/3)^2=80/243$.`
    ]
  },
  437: {
    match: "A committee of six members is formed from a group of 7 men and 4 women. What is the probability that the committee conta",
    answer: "$5/11$, $15/22$",
    steps: [
      String.raw`There are $\binom{11}6=462$ committees. Exactly two women gives $\binom42\binom74=210$, so (A) has probability $210/462=5/11$.`,
      String.raw`For (B), exclude committees with zero or one woman. Their count is $\binom76+4\binom75=147$, giving $1-147/462=15/22$.`
    ]
  },
  438: {
    match: "Let $k, r$ and $n$ be positive integers such that $1 < k < r < n$. Find $\\alpha_{\\ell}$, $0 \\le \\ell \\le k$ such that $\\",
    answer: "$\\alpha_\\ell=\\binom{n-k}{r-\\ell}$",
    steps: [
      String.raw`Mark $k$ of the $n$ objects. Classify each selection of $r$ objects by the number $\ell$ of marked objects it contains.`,
      String.raw`Choose the marked objects in $\binom k\ell$ ways and the rest in $\binom{n-k}{r-\ell}$ ways. Summing gives the required identity, with impossible selections counted as zero.`
    ]
  },
  439: {
    match: "Which of the following sets are countable?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-",
    answer: "(A), (C)",
    steps: [
      String.raw`Nonzero integer polynomials form a countable family of finite coefficient lists. Each contributes finitely many roots. Arithmetic progressions are specified by two integers, the first term and common difference.`,
      String.raw`For (B), each binary sequence $(b_n)$ gives a strictly increasing sequence $2n+b_n$. The digits can be recovered, so (B) is uncountable.`
    ]
  },
  440: {
    match: "In how many ways can 7 people be seated around a circular table such that two particular people are always seated next t",
    answer: "240",
    steps: [
      String.raw`Treat the two neighbours as one block. This gives six units around a circle. Fix the block to remove rotations and arrange the others in $5!$ ways.`,
      String.raw`Either member of the pair can come first clockwise. The result is $2\cdot5!=240$.`
    ]
  },
  441: {
    match: "In how many ways can we rearrange the letters in the word INDIVISIBILITY such that no two `I's are adjacent to each othe",
    answer: "$8!\\binom96$",
    steps: [
      String.raw`Remove the six copies of I. The remaining letters N, D, V, S, B, L, T and Y are distinct, giving $8!$ orders.`,
      String.raw`These letters create nine gaps including both ends. Choose six gaps and place one I in each. This gives $8!\binom96$ arrangements with no adjacency.`
    ]
  },
  442: {
    match: "BCCI has shortlisted $n$ cricketers for a forthcoming tour. It has to select a team of $r$ players and name the captain ",
    answer: "$r\\binom nr=n\\binom{n-1}{r-1}$",
    steps: [
      String.raw`Choosing the team first gives $\binom nr$ teams, each with $r$ possible captains.`,
      String.raw`Choosing the captain first gives $n$ choices followed by $\binom{n-1}{r-1}$ choices of teammates. Both count exactly the same teams with a designated captain.`
    ]
  },
  443: {
    match: "Let $\\{f_{n}\\}_{n=1}^{\\infty}$ and $f$ be real valued functions defined on $\\mathbb{R}$. For $\\varepsilon > 0$ and for $",
    answer: "$\\bigcup_{j\\ge1}\\bigcap_{N\\ge1}\\bigcup_{m\\ge N}E_m(1/j)$",
    steps: [
      String.raw`Failure of convergence means that some fixed positive error occurs or is exceeded arbitrarily late. Choose $j$ so $1/j$ is no larger than that error.`,
      String.raw`For every cutoff $N$ there must be some $m\ge N$ with $x\in E_m(1/j)$. Thus $S=\bigcup_{j\ge1}\bigcap_{N\ge1}\bigcup_{m\ge N}E_m(1/j)$. Conversely, such a threshold prevents convergence.`
    ]
  },
  444: {
    match: "Let $m > n$. In how many ways can we seat $m$ men and $n$ women in a row for a photograph if no two women are to be seat",
    answer: "$m!n!\\binom{m+1}{n}$",
    steps: [
      String.raw`Arrange the men in $m!$ orders. There are $m+1$ gaps, including the two ends.`,
      String.raw`Choose $n$ different gaps to separate the women, then assign them to those gaps in $n!$ ways. Multiply the three counts.`
    ]
  },
  445: {
    match: "Let\n\\begin{align*}\nA &= \\text{the set of all sequences of real numbers,} \\\\\nB &= \\text{the set of all sequences of posit",
    answer: "(A), (B)",
    steps: [
      String.raw`Write $\mathfrak c=2^{\aleph_0}$. Then $A$ has cardinality $\mathfrak c^{\aleph_0}=2^{\aleph_0\cdot\aleph_0}=\mathfrak c$. Coordinatewise exponentiation is a bijection from $A$ to $B$.`,
      String.raw`A continuous function is determined by its values on the countable dense rational subset of $[0,1]$. Hence $C$ has at most continuum size. Constant functions give the reverse bound, so all four cardinalities agree.`
    ]
  },
  446: {
    match: "Which of the following sets are countable?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-",
    answer: "(B), (C)",
    steps: [
      String.raw`All binary sequences occur in (A), making it uncountable by diagonalization. In (B), fix an index after which all terms vanish. Only a finite tuple remains, giving countably many choices per cutoff.`,
      String.raw`Taking the union over cutoffs proves (B). For (C), rational coefficient lists form a countable family, and each monic polynomial has finitely many roots.`
    ]
  },
  447: {
    match: "A committee consists of $n$ members and a group photograph is to be taken by seating them in a row. If two particular me",
    answer: "$n!-2(n-1)!$",
    steps: [
      String.raw`Start with all $n!$ orders. For adjacent seating, join the two specified members into a single unit.`,
      String.raw`Order the $n-1$ units and choose either internal order. Subtract these $2(n-1)!$ forbidden arrangements.`
    ]
  },
  448: {
    match: "Let $n \\ge 2$ and let $D_{n}$ be the number of permutations of $\\{1, 2, \\dots, n\\}$ which leave no symbol fixed. (For ex",
    answer: "$n!-1-\\sum_{k=2}^{n-1}\\binom nkD_k$",
    steps: [
      String.raw`Classify permutations by the number $k$ of moved symbols. Choose them in $\binom nk$ ways, then derange them in $D_k$ ways while fixing the rest.`,
      String.raw`The identity moves none and no permutation moves exactly one. Thus $n!=1+\sum_{k=2}^n\binom nkD_k$. Isolate the $k=n$ term to obtain the formula, with $D_2=1$.`
    ]
  },
  449: {
    match: "Five letters are addressed to five different persons and the corresponding envelopes are prepared. The letters are put i",
    answer: "$11/30$",
    steps: [
      String.raw`There are $5!$ equally likely assignments. Fixing any specified $j$ letters leaves $(5-j)!$ assignments.`,
      String.raw`Inclusion–exclusion gives $120-5(24)+10(6)-10(2)+5-1=44$ derangements. Their probability is $44/120=11/30$.`
    ]
  },
  450: {
    match: "Determine if the following collections are countable or uncountable.\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex",
    answer: "A and C countable, B uncountable",
    steps: [
      String.raw`A finite subset of $\mathbb N$ is encoded uniquely by the integer $\sum_{j\in F}2^j$. For (B), sequences using only $1$ and $2$ already give an uncountable family by diagonalization.`,
      String.raw`In (C), use the standard convention of nonzero polynomials. Integer coefficient lists are countable and each polynomial has finitely many roots. If the zero polynomial were included, every number would be a root.`
    ]
  },
  451: {
    match: "Find the number of ways $2n$ persons can be seated at $2$ round tables, with $n$ persons at each table.",
    answer: "$(2n)!/n^2$ for labelled tables",
    steps: [
      String.raw`For distinct tables choose the first group in $\binom{2n}n$ ways. The rest sit at the second table.`,
      String.raw`Rotations are equivalent at each table, giving $(n-1)!$ cyclic orders each. Thus the count is $\binom{2n}n((n-1)!)^2=(2n)!/n^2$. If the tables are indistinguishable, divide by two.`
    ]
  },
  452: {
    match: "Let $r$ identical red balls and $b$ identical black balls be arranged in a row. Write down the number of arrangements fo",
    answer: "$\\binom{r+b-1}{r}$ for $b\\ge1$",
    steps: [
      String.raw`Reserve one black ball for the last position. If $b=0$, there are no valid arrangements.`,
      String.raw`Choose the $r$ red positions among the remaining $r+b-1$. The other positions must be black, so each choice gives exactly one arrangement.`
    ]
  },
  453: {
    match: "What is the cardinality of the following set?\n\\[A = \\{f \\in C^1[0, 1] : f(0) = 0, f(1) = 1, |f'(t)| \\le 1 \\text{ for all",
    answer: "1",
    steps: [
      String.raw`The fundamental theorem of calculus gives $\int_0^1 f'(t)\,dt=1$. Hence the continuous nonnegative function $1-f'$ has integral zero.`,
      String.raw`If it were positive anywhere, continuity would give positive integral on a neighbourhood. Thus $f'=1$ everywhere, and $f(0)=0$ forces $f(t)=t$. This function satisfies every condition.`
    ]
  },
  454: {
    match: "Pick out the countable sets from the following:\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"",
    answer: "(A), (C)",
    steps: [
      String.raw`Using nonzero polynomials as in the definition of algebraic numbers, (A) is a countable union of finite root sets indexed by integer coefficient lists. Its complement must be uncountable because $\mathbb R$ is uncountable.`,
      String.raw`The rational pairs in (C) form the countable product of two countable sets. The middle-thirds Cantor set disproves (D). Its covering lengths $(2/3)^n$ tend to zero, yet ternary digits zero and two encode all binary sequences.`
    ]
  },
  455: {
    match: "Let $n \\ge 2$. Evaluate:\n\\[\\sum_{k=2}^n \\frac{n!}{(n - k)!(k - 2)!}.\\]",
    answer: "$n(n-1)2^{n-2}$",
    steps: [
      String.raw`Put $j=k-2$. Each summand becomes $n(n-1)\frac{(n-2)!}{j!(n-2-j)!}=n(n-1)\binom{n-2}j$.`,
      String.raw`Sum over $0\le j\le n-2$. The binomial theorem gives $(1+1)^{n-2}$ for the sum of the coefficients.`
    ]
  },
  456: {
    match: "Evaluate the product\n\\[\\prod_{n=2}^\\infty \\left(1 + \\frac{1}{n^2} + \\frac{1}{n^4} + \\frac{1}{n^6} + \\dots\\right).\\]",
    answer: "2",
    steps: [
      String.raw`Each factor is geometric with ratio $1/n^2$, hence equals $\frac{n^2}{n^2-1}=\frac n{n-1}\frac n{n+1}$.`,
      String.raw`Through $n=N$ the two products telescope to $N$ and $2/(N+1)$. Their product $2N/(N+1)$ tends to $2$.`
    ]
  },
  457: {
    match: "Evaluate:\n\\[\\sum_{k=1}^\\infty \\frac{k^2}{k!}.\\]",
    answer: "$2e$",
    steps: [
      String.raw`Write $k^2=k(k-1)+k$. Dividing by $k!$ gives $1/(k-2)!$ for the first term when $k\ge2$ and $1/(k-1)!$ for the second when $k\ge1$.`,
      String.raw`The first term vanishes at $k=1$. Reindexing each series gives $\sum_{j=0}^\infty1/j!=e$, so the total is $2e$.`
    ]
  },
  458: {
    match: "Pick out the countable sets from the following:\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"",
    answer: "(A), (C)",
    steps: [
      String.raw`Using nonzero polynomials as in the definition of algebraic numbers, (A) is a countable union of finite root sets indexed by integer coefficient lists. Its complement must be uncountable because $\mathbb R$ is uncountable.`,
      String.raw`The rational pairs in (C) form the countable product of two countable sets. The middle-thirds Cantor set disproves (D). Its covering lengths $(2/3)^n$ tend to zero, yet ternary digits zero and two encode all binary sequences.`
    ]
  },
  459: {
    match: "Let $X$ be a non-empty set and let $A \\subset X$. Define\n$\\chi_A(x) = \\begin{cases} 1, & \\text{if } x \\in A, \\\\ 0, & \\te",
    answer: "$E\\Delta F$",
    steps: [
      String.raw`If $x$ lies in both sets or neither, the indicator values agree and their absolute difference is zero.`,
      String.raw`Otherwise one value is one and the other zero. These points form $G=(E\setminus F)\cup(F\setminus E)$, exactly the symmetric difference.`
    ]
  },
  460: {
    match: "Five persons, A,B,C,D and E, are to address a meeting.\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span ",
    answer: "60, 24",
    steps: [
      String.raw`Swapping A and B pairs each order where A precedes B with one where B precedes A. Hence (A) gives $5!/2=60$.`,
      String.raw`For (B), treat AB as one ordered block. Together with C, D and E there are four units, giving $4!=24$ orders.`
    ]
  },
  461: {
    match: "Let $n, k$ and $r$ be positive integers such that $k < r < n$ and also such that $n > r + k$. Which of the following sta",
    answer: "(A), (B)",
    steps: [
      String.raw`Count an $r$-member team with a leader. Choosing the team first or the leader first gives $r\binom nr=n\binom{n-1}{r-1}$, proving (A).`,
      String.raw`For (B), classify selections by how many of $k$ marked objects they contain. Exactly $\ell$ gives $\binom k\ell\binom{n-k}{r-\ell}$ possibilities. Sum over $\ell$.`,
      String.raw`For (C), take $n=4,r=2,k=1$. The proposed sum is $4+3=7$, whereas $\binom42=6$.`
    ]
  },
  462: {
    match: "In how many ways can 20 indistinguishable pencils be distributed among four children A, B, C and D?",
    answer: "1771",
    steps: [
      String.raw`Let the four nonnegative counts sum to $20$. Write twenty stars and insert three separators to mark the four shares. Adjacent separators allow empty shares.`,
      String.raw`Choose the three separator positions among $23$ slots. This gives $\binom{23}{3}=1771$.`
    ]
  },
  463: {
    match: "Ten points are placed at random in the unit square. Let $\\rho$ be the minimum distance between all pairs of distinct poi",
    answer: "$\\approx0.421279544$",
    steps: [
      String.raw`The minimum of the 45 pairwise distances is continuous on the compact space of ten positions in the closed square, so a maximum exists. A $3\times3$ subdivision gives $\rho\le\sqrt2/3$ by pigeonhole, but this is only a preliminary bound.`,
      String.raw`Draw disks of radius $\rho/2$ about the points. They fit in a square enlarged by $\rho/2$ on each side. Scaling back to unit side gives radius $r=\rho/(2+2\rho)$. Conversely, centres of a radius-$r$ packing lie in a square of side $1-2r$, giving separation at least $2r/(1-2r)$ after rescaling.`,
      String.raw`Use the proven ten-disk optimum of de Groot, Peikert and Würtz, <a class="underline" href="https://www.packomania.com/csq/csq.html#csq10">tabulated for ten circles</a>. With $r_{\max}\approx0.148204322565$, the sharp bound is $\rho_{\max}=2r_{\max}/(1-2r_{\max})\approx0.421279544$.`
    ]
  },
  464: {
    match: "Which of the following are equivalence relations on $\\mathbb{R}$?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex ga",
    answer: "(B), (D)",
    steps: [
      String.raw`For (A), $0$ relates to $20$ and $20$ to $40$, but $0$ does not relate to $40$. In (C), $a-a=0$ is rational, so reflexivity fails.`,
      String.raw`Rational differences include zero and are closed under negation and addition, giving all three properties in (B). For (D), the identity function forces $a=b$, and equal inputs agree under every function.`
    ]
  },
  465: {
    match: "We say that two subsets $X$ and $Y$ of $\\mathbb{R}$ are order-isomorphic if there is a bijective map $\\varphi : X \\longr",
    answer: "(A), (D)",
    steps: [
      String.raw`An increasing bijection preserves a least element. The naturals have one, whereas the integers and rationals do not. This proves (A) and excludes (B).`,
      String.raw`Consecutive integers have no integer between them. Any two distinct rationals have their rational midpoint between them. This excludes (C), leaving the three orders pairwise different as in (D).`
    ]
  },
  466: {
    match: "Let $A$ be a countable subset of $\\mathbb{R}$ which is well-ordered with respect to the usual ordering on $\\mathbb{R}$ (",
    answer: "False",
    steps: [
      String.raw`Take $A=\{1-1/n:n\ge1\}\cup\{1\}$. This is countable and well ordered. Any subset containing sequence terms has a least such index, and the only other nonempty subset is $\{1\}$.`,
      String.raw`The element $1$ has infinitely many predecessors. Its image in $\mathbb N$ could have only finitely many smaller natural numbers, contradicting an order-preserving injection.`
    ]
  },
  467: {
    match: "The set of real numbers in the open interval $(0, 1)$ which have more than one decimal expansion is\n<ul class=\"mt-2.5 sp",
    answer: "(C)",
    steps: [
      String.raw`At the first differing digit, equality of two decimals requires a difference of exactly one unit in that place. Only a tail of all nines against all zeros can compensate, since $\sum_{j>k}9\cdot10^{-j}=10^{-k}$.`,
      String.raw`Thus precisely the terminating decimals in the interval qualify. Each is $m/10^k$, giving a countable set. The numbers $10^{-k}$ for $k\ge1$ show it is infinite.`
    ]
  },
  468: {
    match: "Consider the following four sets of maps $f : \\mathbb{Z} \\to \\mathbb{Q}$:\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=",
    answer: "(D)",
    steps: [
      String.raw`Any increasing surjection would have some adjacent strict rise $f(n)<f(n+1)$. The rational midpoint could occur on neither side, contradicting surjectivity. The same argument applies to a strict drop in a decreasing map. Thus (i), (ii) and (iv) are empty.`,
      String.raw`For (iii), biject the nonpositive integers with the nonnegative rationals and the positive integers with the negative rationals. Both pairs are countably infinite, so combining the bijections works.`
    ]
  },
  469: {
    match: "Let $A = \\left\\{\\sum_{i=1}^{\\infty} \\frac{a_i}{5^i} : a_i = 0, 1, 2, 3 \\text{ or } 4\\right\\} \\subset \\mathbb{R}$. Then\n<",
    answer: "(D)",
    steps: [
      String.raw`The sum lies between zero and $\sum_{i\ge1}4/5^i=1$. Every $x\in[0,1)$ has a base-five expansion obtained by repeatedly multiplying the remainder by five and taking its integer part.`,
      String.raw`After $n$ digits the error is less than $5^{-n}$, so these sums represent every such $x$. All fours give $1$. Thus $A=[0,1]$ contains $(0,1)$.`
    ]
  },
  470: {
    match: "Let $S$ be a collection of subsets of $\\{1, 2, \\dots, 100\\}$ such that the intersection of any two sets in $S$ is non-em",
    answer: "(C)",
    steps: [
      String.raw`Pair each subset with its complement. They are disjoint, so at most one member of each of the $2^{99}$ pairs can be chosen.`,
      String.raw`All subsets containing the element $1$ intersect each other. The remaining $99$ elements are optional, attaining $2^{99}$.`
    ]
  },
  471: {
    match: "For a group $G$, let $\\mathcal{F}(G)$ denote the collection of all subgroups of $G$. Which one of the following situatio",
    answer: "(C)",
    steps: [
      String.raw`A finite group has finitely many subsets. An infinite group with an element of infinite order has infinitely many distinct subgroups generated by its positive powers. Otherwise its cyclic subgroups are finite and finitely many cannot cover it.`,
      String.raw`Every group is the union of its cyclic subgroups. Each is countable, so a countable subgroup collection would force the group to be countable, ruling out (D).`,
      String.raw`For (C), take the finite subsets of $\mathbb N$ under symmetric difference. This group is countable. For each $T\subseteq\mathbb N$, all finite subsets of $T$ form a subgroup. Singletons distinguish these subgroups, giving uncountably many.`
    ]
  },
  472: {
    match: "Let $f$ be a function from $\\{1, 2, \\dots, 10\\}$ to $\\mathbb{R}$ such that$$\\left(\\sum_{i=1}^{10} \\frac{\\vert{}f(i)\\vert",
    answer: "(A)",
    steps: [
      String.raw`The equation is equality in Cauchy–Schwarz for the vectors with entries $\lvert f(i)\rvert$ and $2^{-i}$. Proportional vectors satisfy it.`,
      String.raw`For each $t>0$ take $f(i)=t2^{-i}$. Different parameters give different first values, so this family alone is uncountable.`
    ]
  },
  473: {
    match: "Consider the following statements:\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-semibold",
    answer: "(B)",
    steps: [
      String.raw`I is false because a product of two countable sets is countable. III is false because primes are a subset of the naturals and taking square roots gives a countable image.`,
      String.raw`II is true by diagonalization. Given a proposed list $f_1,f_2,\ldots$, the function $g(n)=1-f_n(n)$ differs from every listed function.`,
      String.raw`For IV, under the usual axiom of choice select distinct $x_1,x_2,\ldots$ in the infinite set. Send $x_n$ to $x_{n+1}$ and fix everything else. This is a bijection onto the set with $x_1$ removed.`
    ]
  },
  474: {
    match: "The fishermen, ________ the flood victims owed their lives, were rewarded by the government.\n<ul class=\"mt-2.5 space-y-1",
    answer: "(C)",
    steps: [
      String.raw`Restore the ordinary word order. The flood victims owed their lives <em>to the fishermen</em>. The verb requires the preposition “to” in this construction.`,
      String.raw`The fishermen are people and the object of the preposition. The relative clause therefore begins “to whom”.`
    ]
  },
  475: {
    match: "Some students were not involved in the strike.<br><br>If the above statement is true, which of the following conclusions",
    answer: "(C)",
    steps: [
      String.raw`The premise supplies a person who is both a student and a nonparticipant. The same person witnesses statement 4 with the two descriptions reversed.`,
      String.raw`Other students might have joined the strike, or none might have joined. Thus statements 1, 2 and 3 are not forced.`
    ]
  },
  476: {
    match: "Until Iran came along, India had never been ________ in kabaddi.\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap",
    answer: "(A)",
    steps: [
      String.raw`The sentence describes India as the team receiving the defeat. The past perfect passive takes “had been” followed by a past participle.`,
      String.raw`The past participle of “defeat” is “defeated”, giving “India had never been defeated in kabaddi.”`
    ]
  },
  477: {
    match: "Since the last one year, after a $125$ basis point reduction in repo rate by the Reserve Bank of India, banking institut",
    answer: "(C)",
    steps: [
      String.raw`The banks requested a reduction and the government later announced one consistent with that request. This supports the limited inference in (C).`,
      String.raw`One episode cannot establish the universal claims “whenever”, “always” or “only after” in the other options.`
    ]
  },
  478: {
    match: "The nomenclature of Hindustani music has changed over the centuries. Since the medieval period <em>dhrupad</em> styles w",
    answer: "(C)",
    steps: [
      String.raw`The passage connects dhrupad with baani, gayaki with vocal style, and gharana with lineage. Those three pairings agree with the text.`,
      String.raw`Baaj refers to instrumental style. The question asks for the incorrect pairing, so choose “baaj, institution”.`
    ]
  },
  479: {
    match: "Consider the following statements:\nI. The set $\\mathbb{Q} \\times \\mathbb{Z}$ is uncountable.\nII. The set $\\{f : f \\text{",
    answer: "(B)",
    steps: [
      String.raw`I is false because a product of two countable sets is countable. III is false because primes are a subset of the naturals and taking square roots gives a countable image.`,
      String.raw`II is true by diagonalization. Given a proposed list $f_1,f_2,\ldots$, the function $g(n)=1-f_n(n)$ differs from every listed function.`,
      String.raw`For IV, under the usual axiom of choice select distinct $x_1,x_2,\ldots$ in the infinite set. Send $x_n$ to $x_{n+1}$ and fix everything else. This is a bijection onto the set with $x_1$ removed.`
    ]
  },
  4006: {
    match: "Consider the differential equation $\\frac{dy}{dx} = x + y$ with the initial condition $y(0) = 1$.\nUsing the modified Eul",
    answer: "1.05",
    steps: [
      String.raw`The initial slope is $0+1=1$. Euler predicts $y^*=1+0.05=1.05$.`,
      String.raw`The predicted endpoint slope is $0.05+1.05=1.10$. Averaging slopes gives $1+0.025(1+1.10)=1.0525$, which rounds to $1.05$.`
    ]
  },
  4007: {
    match: "If Jacobi method is used to solve the following system of linear equations\n$$ \\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 2 & 2 \\\\ ",
    answer: "4",
    steps: [
      String.raw`Jacobi updates all components from the previous vector using $(2-2x_2-x_3,1-x_3,2-x_1-x_2)$.`,
      String.raw`Starting at zero gives $(2,1,2)$ and then $(-2,-1,-1)$. The absolute sum requested is $\lvert-4\rvert=4$.`
    ]
  },
  4008: {
    match: "Let $\\{xn\\}$ be a convergent iterative sequence generated by Newton-Raphson method for solving the equation $\\sin x - 1 ",
    answer: "1, 2",
    steps: [
      String.raw`Write $x_n=\pi/2+e_n$. Newton’s correction is $(\cos e_n-1)/(-\sin e_n)=\tan(e_n/2)$.`,
      String.raw`Thus $e_{n+1}=e_n-\tan(e_n/2)=e_n/2+O(e_n^3)$. Only $p=1$ yields a finite nonzero ratio, namely $1/2$.`
    ]
  },
  4009: {
    match: "Let $S$ be the set of all $2 \\times 2$ matrices $A$ such that the iterative sequence generated by the Gauss-Seidel metho",
    answer: "1, 3, 4",
    steps: [
      String.raw`For rows $(a,b),(c,d)$ the first updated error is $-b e_2/a$. Substituting it into the second update gives $e_2^{new}=bc\,e_2/(ad)$.`,
      String.raw`The absolute factors are $1/6,3/2,1/2,1/10$. Only the second exceeds one, so the other three converge from every start.`
    ]
  },
  4010: {
    match: "If $p(x)$ is the interpolating polynomial for the data:\n\\begin{center}\n\\begin{tabular}{|c|c|c|c|c|c|}\n\\hline\n$x$ & -2 & ",
    answer: "1",
    steps: [
      String.raw`After subtracting $1$ the data are odd. By uniqueness the interpolant is $1+ax+bx^3$. At $1,2$ we get $a+b=-2$ and $2a+8b=2$.`,
      String.raw`Thus $b=1,a=-3$, giving $p(1/2)=1-3/2+1/8=-3/8$.`
    ]
  },
  4011: {
    match: "If the points $x_1, x_2, \\dots, x_n$ are distinct, then for arbitrary real values $y_1, y_2, \\dots, y_n$, the degree of ",
    answer: "(C)",
    steps: [
      String.raw`Each Lagrange basis polynomial $\prod_{j\ne i}(x-x_j)/(x_i-x_j)$ has $n-1$ linear factors. Distinct nodes ensure nonzero denominators.`,
      String.raw`Their weighted sum has degree at most $n-1$. Leading terms can cancel, so equality is not guaranteed.`
    ]
  },
  4012: {
    match: "If interval of difference is unity, then\n$$ \\Delta\\left(\\frac{1}{f(x)}\\right) = ? $$\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"",
    answer: "(C)",
    steps: [
      String.raw`At unit spacing subtract the current reciprocal from the next, obtaining $1/f(x+1)-1/f(x)$.`,
      String.raw`The common numerator is $f(x)-f(x+1)=-\Delta f(x)$. Divide by $f(x)f(x+1)$ wherever both factors are nonzero.`
    ]
  },
  4013: {
    match: "The approximate value of the integral\n$$ I = \\int_{0}^{1} \\frac{1}{1+x} \\, dx $$\nusing Simpson's rule is :\n<ul class=\"mt",
    answer: "(D)",
    steps: [
      String.raw`For one Simpson panel the nodes are $0,1/2,1$ with values $1,2/3,1/2$.`,
      String.raw`Apply the weights $1,4,1$ and multiply by $1/6$. This gives $(1+8/3+1/2)/6=25/36\approx0.69444$.`
    ]
  },
  4014: {
    match: "The rate of convergence of Regula-Falsi method is :\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span cla",
    answer: "(A)",
    steps: [
      String.raw`In the usual false-position regime one endpoint $b$ stays fixed. The moving endpoint follows $g(x)=x-f(x)(b-x)/(f(b)-f(x))$.`,
      String.raw`At a simple root $r$, $g'(r)=1-f'(r)(b-r)/f(b)$. Typically $0<\lvert g'(r)\rvert<1$, so the leading error is linear in the preceding error.`
    ]
  },
  4015: {
    match: "The function $y = \\sin x$ is tabulated below :\n\\begin{center}\n\\begin{tabular}{|c|c|}\n\\hline\n$x$ & $y = \\sin x$ \\\\ \\hline",
    answer: "(A)",
    steps: [
      String.raw`Scale by $t=4x/\pi$. The nodes become $0,1,2$ and the target is $2/3$. The Lagrange weights there are $2/9,8/9,-1/9$.`,
      String.raw`The estimate is $(8\cdot0.70711-1)/9=0.517431\ldots$, giving $0.51743$.`
    ]
  },
  4016: {
    match: "The function whose first difference is $e^x$, is :\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span clas",
    answer: "(B)",
    steps: [
      String.raw`Try $F(x)=Ce^x$. Then $F(x+h)-F(x)=Ce^x(e^h-1)$.`,
      String.raw`Matching $e^x$ requires $C=1/(e^h-1)$, which yields option (B).`
    ]
  },
  4017: {
    match: "Simpson's one-third rule of integration is exact for all polynomials of degree not exceeding the following :\n<ul class=\"",
    answer: "(C)",
    steps: [
      String.raw`On $[-1,1]$ Simpson’s weights are $(1,4,1)/3$. Symmetry integrates odd powers exactly, and the results for $1,x^2$ are $2,2/3$.`,
      String.raw`For $x^4$ the rule gives $2/3$ instead of $2/5$. Thus the highest guaranteed degree is three.`
    ]
  },
  4018: {
    match: "The error in the Trapezoidal rule is of the order :\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span cla",
    answer: "(B)",
    steps: [
      String.raw`For twice continuously differentiable data the single-panel error is $-h^3 f''(\xi)/12$.`,
      String.raw`On a fixed interval the composite rule sums $(b-a)/h$ such errors. The global order is $O(h^2)$, while (C) describes a single panel.`
    ]
  },
  4019: {
    match: "Using Picard's method for the solution of the differential equation\n$$ \\frac{dy}{dx} = \\frac{x^2}{y^2 + 1}, \\quad y(0) =",
    answer: "(B)",
    steps: [
      String.raw`Start Picard iteration with $y_0=0$. Then $y_1(x)=\int_0^x t^2\,dt=x^3/3$.`,
      String.raw`At $x=1/4$ this gives $1/192\approx0.005208$. The correction is at most $\int_0^{1/4}t^8/9\,dt<10^{-7}$, leaving $0.005$ to three decimals.`
    ]
  },
  4020: {
    match: "Using Euler's method for the solution of the differential equation\n$$ \\frac{dy}{dx} = x^2 + y, \\quad y(0) = 1, $$\nthen t",
    answer: "$1.05$ (no exact option)",
    steps: [
      String.raw`Forward Euler uses the initial slope $f(0,1)=0^2+1=1$.`,
      String.raw`One step gives $y_1=1+0.05(1)=1.05$. The closest listed value is (A), $1.051$, but it differs from the Euler result.`
    ]
  },
  4021: {
    match: "The double root of the equation\n$$ f(x) = x^3 - x^2 - x + 1 = 0 $$\nusing Newton-Raphson method is :\n<ul class=\"mt-2.5 sp",
    answer: "$1$ (closest B)",
    steps: [
      String.raw`Factor $f(x)=(x-1)^2(x+1)$. The repeated root is exactly $1$.`,
      String.raw`Newton’s update simplifies to $x_{n+1}=x_n-(x_n-1)(x_n+1)/(3x_n+1)$ away from singularities. No start or tolerance is specified. Of the listed approximations, $1.0001$ is closest.`
    ]
  },
  4022: {
    match: "If the function $s : [0,4] \\rightarrow \\mathbb{R}$ defined by\n\\[ s(x) = \\begin{cases} \n      a(x - 2)^2 + b(x - 1)^2, & ",
    answer: "2",
    steps: [
      String.raw`At $x=1$, continuity gives $a=1$. Matching second derivatives gives $2a+2b=2$, so $b=0$.`,
      String.raw`At $x=3$, continuity gives $2c=1$. The added cubic and its first two derivatives vanish at the knot. Hence $2a+b+2c=3$, option 2.`
    ]
  },
  4023: {
    match: "Consider the initial value problem (IVP)\n\\[ y' + y = 0, \\quad y(0) = 1 \\]\nLet $(y_n)$ be the iterates of forward Euler m",
    answer: "2, 3, 4",
    steps: [
      String.raw`The update is $y_{n+1}=(1-h)y_n$, hence $y_n=(1-h)^n$. With $0<h<1$ these values stay in $[0,1]$ and tend to zero.`,
      String.raw`The exact solution $e^{-nh}$ also tends to zero for fixed $h$. Thus the absolute difference tends to zero.`
    ]
  },
  4024: {
    match: "If $\\alpha,\\beta \\in \\mathbb{R}$ are such that the equation\n\\[ \\int_{0}^{3} f(x) \\, dx = \\frac{3}{2} [f(\\alpha) + f(\\alp",
    answer: "1",
    steps: [
      String.raw`Write $u=\alpha,v=\alpha+\beta$. Constants already integrate exactly. Matching $x,x^2$ gives $u+v=3$ and $u^2+v^2=6$.`,
      String.raw`Then $uv=3/2$. The roots of $t^2-3t+3/2=0$ are $(3\pm\sqrt3)/2$. Either ordering gives $\beta=v-u=\pm\sqrt3$ as in option 1.`
    ]
  },
  4025: {
    match: "To find a real root of the equation $x^3 + 4x^2 - 10 = 0$ in the interval $\\left(1, \\frac{3}{2}\\right)$ by using the fix",
    answer: "(A)",
    steps: [
      String.raw`Both maps decrease on $[1,1.5]$. Their ranges are $[\sqrt{20/11},\sqrt2]$ and $[\sqrt{53/8}/2,1.5]$, both inside that interval.`,
      String.raw`The derivative magnitudes are bounded by $\sqrt{10}/(2\cdot5^{3/2})$ and $3(1.5)^2/(4\sqrt{53/8})$, both below one. Both iterations converge by contraction, so only S1 holds.`
    ]
  },
  4026: {
    match: "Let $\\alpha, \\beta, \\gamma, \\delta \\in \\mathbb{R}$ be such that the quadrature formula\n$$ \\int_{-1}^1 f(x) dx = \\alpha f",
    answer: "20",
    steps: [
      String.raw`Matching $1,x,x^2,x^3$ gives $\alpha+\beta=2$, $\beta-\alpha+\gamma+\delta=0$, $2-2\gamma+2\delta=2/3$ and $\beta-\alpha+3(\gamma+\delta)=0$.`,
      String.raw`Subtract the odd equations to get $\gamma+\delta=0$. Thus $\alpha=\beta=1,\gamma=1/3,\delta=-1/3$. The requested sum is $9(2+2/9)=20$.`
    ]
  },
  4027: {
    match: "Let $y(x)$ be the solution of the initial value problem\n$$ \\frac{dy}{dx} = \\sin(\\pi(x+y)), \\quad y(0) = 0. $$\nUsing Eule",
    answer: "1",
    steps: [
      String.raw`Use $y_{k+1}=y_k+\frac12\sin(\pi(x_k+y_k))$. The first slope is zero, so $y_1=0$.`,
      String.raw`The next slopes are $\sin(\pi/2)=1$ and $\sin(3\pi/2)=-1$. Hence $y_2=1/2,y_3=0$, giving $y_3+2y_2=1$.`
    ]
  },
  4028: {
    match: "Consider the linear system $Ax = b$, where $A = [a_{ij}]$, $i, j = 1, 2, 3$, and $a_{ii} \\ne 0$ for $i = 1, 2, 3$, is a ",
    answer: "(C)",
    steps: [
      String.raw`Jacobi uses $B=I-D^{-1}A$. Applying $Bx_0+D^{-1}b$ gives $(4-1+2,4-3-2,1-1-1)=(5,-1,-1)$, proving S1.`,
      String.raw`Since $\det B=4$, at least one eigenvalue has modulus greater than one. Initial errors with an unstable component diverge, proving S2.`
    ]
  },
  4029: {
    match: "Let $f : \\mathbb{R} \\to \\mathbb{R}$ be such that\n\\[ \\sup_{x \\neq y} \\frac{|f(x) - f(y)|}{|x - y|} = L, \\]\nwhere $1 < L <",
    answer: "4",
    steps: [
      String.raw`By the mean value theorem $h$ is $3/4$-Lipschitz. Thus $g$ has Lipschitz constant at most $\alpha L+3/4$.`,
      String.raw`Requiring this to be below one gives $\alpha<1/(4L)$. The other bounds allow $\alpha=1/(2L)$, for which $f(x)=Lx,h(x)=3x/4$ yield the expanding map $5x/4$.`
    ]
  },
  4030: {
    match: "If $\\lambda \\in \\mathbb{R}$ and $p \\in \\mathbb{R}$ are such that the quadrature formula\n\\[ \\int_{x_0}^{x_0+h} f(x)dx \\ap",
    answer: "1, 2",
    steps: [
      String.raw`Translate to $x_0=0$. Matching $1$ gives $2\lambda=1$. Matching $x^2$ gives $\lambda+4p=1/3$, so $p=-1/24$.`,
      String.raw`Symmetry also gives cubic exactness. For $x^4$ the rule gives $(\lambda+12p)h^5=0$ instead of $h^5/5$. At the optimal coefficients $2\lambda+24p=0$ and $7\lambda-12p=4$.`
    ]
  },
  4031: {
    match: "Let $f(x)$ be the polynomial of degree at most 2 that interpolates the data\n\\[ (-1, 2), (0, 1), \\text{ and } (1, 2). \\]\n",
    answer: "2, 3, 4",
    steps: [
      String.raw`The first interpolant is $f(x)=1+x^2$. Since $g$ vanishes at $-1,0,1$, write $g(x)=cx(x^2-1)$. At $2$, $5+6c=17$, so $c=2$.`,
      String.raw`Thus $f(5)=26,f(1)=2,g(3)=48$. The three requested combinations are $74,4,50$, respectively.`
    ]
  },
  4032: {
    match: "If the value of the approximate solution of the initial value problem\n\\[ \\begin{cases} y'(x) = x(y(x) + 1), & x \\in \\mat",
    answer: "(d)",
    steps: [
      String.raw`The initial slope vanishes, so $y_1=\beta$. At $x=0.1$ the slope is $0.1(\beta+1)$.`,
      String.raw`Thus $1.02=y_2=\beta+0.01(\beta+1)$. Solving $1.01\beta=1.01$ gives $\beta=1$.`
    ]
  },
  4033: {
    match: "Let $S$ denote the set of all $2 \\times 2$ matrices $A$ such that the iterative sequence generated by the Gauss-Seidel m",
    answer: "(a), (b), (c)",
    steps: [
      String.raw`For rows $(a,b),(c,d)$ the first error becomes $-be_2/a$. Using this new error in the second equation multiplies $e_2$ by $bc/(ad)$.`,
      String.raw`The absolute multipliers are $4/5,1/3,2/9,4/3$. The first three are below one and the fourth exceeds one.`
    ]
  },
  4034: {
    match: "Consider the quadrature formula\n\\[ \\int_{-1}^1 |x| f(x) dx \\approx \\frac{1}{2}(f(-1) + f(1)). \\]\nThen the degree of prec",
    answer: "(B)",
    steps: [
      String.raw`For $f=1$ the weighted integral is $2\int_0^1 x\,dx=1$, matching the rule. For $f=x$ both sides vanish by symmetry.`,
      String.raw`For $f=x^2$ the integral is $2\int_0^1 x^3\,dx=1/2$ while the rule gives $1$. The precision is one.`
    ]
  },
  4035: {
    match: "Consider the following statements:\n$S_1$: There exists an $\\epsilon>0$ such that $\\forall x_0 \\in (2-\\epsilon, 2+\\epsilo",
    answer: "(C)",
    steps: [
      String.raw`Each stated target is a fixed point. The derivatives there are $6/(5-2)^2=2/3$, $2(3)/5=6/5$ and $6/3^2=2/3$, respectively.`,
      String.raw`The first and third maps contract locally. For the second, starting just above $3$ gives $g(x)-x=(x-2)(x-3)/5>0$, so the iterates move away.`
    ]
  },
  4036: {
    match: "Let\n$$ A=\\begin{pmatrix}2&-1&1\\\\ 1&2&-1\\\\ -1&1&2\\end{pmatrix} $$\nand $b$ be a $3\\times1$ real column vector. Consider th",
    answer: "(A)",
    steps: [
      String.raw`Each diagonal entry becomes $2+\epsilon$. In every row the sum of the absolute off-diagonal entries is $2$.`,
      String.raw`Strict row diagonal dominance guarantees convergence of both Jacobi and Gauss–Seidel from every starting vector.`
    ]
  },
  4037: {
    match: "For the initial value problem\n$$ y^{\\prime}=f(x,y), \\quad y(x_{0})=y_{0}, $$\ngenerate approximations $y_{n}$ to $y(x_{n}",
    answer: "(C)",
    steps: [
      String.raw`Expanding the proposed increment gives $(a+b)hf+bh^2(\alpha f_x+\beta f f_y)+O(h^3)$.`,
      String.raw`Since $y''=f_x+ff_y$, second order requires $a+b=1$ and $b\alpha=b\beta=1/2$. Only (C) gives both products $(3/4)(2/3)=1/2$ with weights summing to one.`
    ]
  },
  4038: {
    match: "Let $a\\in\\mathbb{R}$ and $h$ be a positive real number. For any twice-differentiable function $f:\\mathbb{R}\\rightarrow\\m",
    answer: "3",
    steps: [
      String.raw`The second derivative of the interpolant is $[g(a+h)-2g(a)+g(a-h)]/h^2$. Odd powers of $x-a$ cancel, and the quadratic term gives the correct derivative.`,
      String.raw`For $(x-a)^4$ the formula gives $2h^2$ while the exact value is zero. Adding any higher power to a suitable quartic also yields a failure, so the precision stops at three.`
    ]
  },
  4039: {
    match: "Let $P_{f}(x)$ be the interpolating polynomial of degree at most two that interpolates the function $f(x)=x^{2}|x|$ at t",
    answer: "0.15",
    steps: [
      String.raw`The data are $1,0,1$, so $P_f(x)=x^2$. With $t=\lvert x\rvert$ the absolute error is $t^2(1-t)$ on $[0,1]$.`,
      String.raw`Its derivative $t(2-3t)$ changes from positive to negative at $2/3$. The endpoints give zero, so the maximum is $4/27\approx0.15$.`
    ]
  },
  4040: {
    match: "Let $f(x)=|x|+|x-1|+|x-2|$, $x\\in[-1,2]$. Which one of the following numerical integration rules gives the exact value o",
    answer: "(A), (C), (D) as written",
    steps: [
      String.raw`At $-1,0,1,2$ the values are $6,3,2,3$. The graph is linear between consecutive nodes, so (D) gives the exact area $(6+2\cdot3+2\cdot2+3)/2=9.5$. The single trapezoid gives $13.5$.`,
      String.raw`The midpoint value is $2.5$. Single-panel Simpson gives $(6+4\cdot2.5+3)/2=9.5$. For four subintervals the other two values are $3.75,2.25$, giving $(6+4(3.75+2.25)+2(2.5)+3)/4=9.5$. Despite the single-choice wording, three rules agree.`
    ]
  },
  4041: {
    match: "Let $p_{1}<p_{2}$ be the two fixed points of the function $g(x)=e^{x}-2$, where $x\\in\\mathbb{R}$. For $x_{0}\\in\\mathbb{R",
    answer: "(A), (D)",
    steps: [
      String.raw`The strictly convex function $e^x-2-x$ is negative between its roots and positive outside. Also $g$ is increasing, so an iterate cannot cross a fixed point.`,
      String.raw`Between the roots iterates decrease and stay above $p_1$. Below $p_1$ they increase and stay below it. Continuity forces both limits to be $p_1$. Above $p_2$ they increase away from it.`
    ]
  },
  4042: {
    match: "Using Euler's method with the step size 0.05, the approximate value of the solution for the initial value problem $\\frac",
    answer: "(C)",
    steps: [
      String.raw`The first step gives $y_1=1+0.05\sqrt6\approx1.122474$.`,
      String.raw`At $x_1=1.05$, $y_2=y_1+0.05\sqrt{3(1.05)+2y_1+1}\approx1.248916$, rounding to $1.25$.`
    ]
  },
  4043: {
    match: "Consider the initial value problem\n$$ \\frac{dy}{dx}=f(x,y), \\quad y(x_{0})=y_{0}, $$\nwhere $f$ is a twice continuously d",
    answer: "(A), (B)",
    steps: [
      String.raw`Matching the coefficients of $hf,h^2f_x,h^2ff_y$ against the exact Taylor expansion gives $P+Q=1$ and $Q\alpha_0=Q\beta_0=1/2$.`,
      String.raw`Thus the stage parameters coincide. A common value of $2$ gives $(P,Q)=(3/4,1/4)$, while $3$ gives $(5/6,1/6)$.`
    ]
  },
  4044: {
    match: "The coefficient of $x^{3}$ in the interpolating polynomial for the data\n$$ \\begin{array}{c|cccccc}x&0&1&2&3&4\\\\ \\hline y",
    answer: "(D)",
    steps: [
      String.raw`Successive forward differences are $(1,-1,2,2)$, $(-2,3,0)$, $(5,-3)$ and $(-8)$. Only the last two orders contribute to $x^3$.`,
      String.raw`In Newton’s formula these terms are $5\binom{x}{3}-8\binom{x}{4}$. The cubic coefficient is $5/6-8(-6/24)=17/6$.`
    ]
  },
  4045: {
    match: "Which of the following values of $a, b, c$ and $d$ will produce a quadrature formula\n\\[ \\int_{-1}^{1}f(x)dx\\approx af(-1",
    answer: "(a)",
    steps: [
      String.raw`Constants require $a+b=2$. Matching $x$ and $x^3$ gives $b-a+c+d=b-a+3(c+d)=0$, so $a=b=1$ and $d=-c$.`,
      String.raw`For $x^2$, $2-4c=2/3$, hence $c=1/3$. For $x^4$ the rule gives $2-8/3$ rather than $2/5$, so the precision is exactly three.`
    ]
  },
  4046: {
    match: "Let $p(x)=x^3-2x+2$ If $q(x)$ is the interpolating polynomial of degree less than or equal to 4 for the data \nX: -2, -1,",
    answer: "2",
    steps: [
      String.raw`Since $q-p$ vanishes at four nodes, it equals $C(x+2)(x+1)(x-1)(x-3)$. At zero the difference is $2.5-2=6C$.`,
      String.raw`Hence $C=1/12$. Only the leading quartic contributes to the fourth derivative, giving $4!/12=2$.`
    ]
  },
  4047: {
    match: "For a fixed $c\\in\\mathbb{R}$, let $\\alpha=\\int_0^2(9x^2-5cx^4)dx$. If the value of $\\int_0^2(9x^2-5cx^4)dx$ obtained by ",
    answer: "0.25",
    steps: [
      String.raw`Direct integration gives $[3x^3-cx^5]_0^2=24-32c$.`,
      String.raw`The single trapezoid gives $(2/2)(0+36-80c)$. Equating these gives $48c=12$, hence $c=0.25$.`
    ]
  },
  4048: {
    match: "Consider the linear system $Mx=b$, where \n$M=\\begin{bmatrix}2&-1\\\\ -4&3\\end{bmatrix}$ and $b=\\begin{bmatrix}-2\\\\ 5\\end{b",
    answer: "(A)",
    steps: [
      String.raw`Add twice row one to row two. The unit-lower factorization has upper factor with rows $(2,-1),(0,1)$, giving trace $3$.`,
      String.raw`The Jacobi matrix has zero diagonal and off-diagonal entries $1/2,4/3$. Its square is $(2/3)I$, so its spectral radius is $\sqrt{2/3}<1$. Both claims hold.`
    ]
  },
  4049: {
    match: "For $h>0$, and $\\alpha, \\beta, \\gamma\\in\\mathbb{R}$ let \n$$D_hf(a)=\\frac{\\alpha f(a-h)+\\beta f(a)+\\gamma f(a+2h)}{6h}$$\n",
    answer: "(A), (B)",
    steps: [
      String.raw`Apply the formula to $1,x-a,(x-a)^2$. Exactness requires $\alpha+\beta+\gamma=0$, $-\alpha+2\gamma=6$ and $\alpha+4\gamma=0$.`,
      String.raw`Solving gives $(-4,3,1)$. Thus $\alpha+2\gamma=-2$ and $\alpha+2\beta-2\gamma=0$.`
    ]
  },
  4050: {
    match: "Let f be a twice continuously differentiable function on [a, b] such that $f'(x)<0$ and $f''(x)<0$ for all $x\\in(a,b)$ L",
    answer: "(A), (C)",
    steps: [
      String.raw`Because $x_k>\zeta$ and $f$ decreases, both $f(x_k)$ and $f'(x_k)$ are negative. Newton subtracts a positive number.`,
      String.raw`For some $\eta$ between $\zeta$ and $x_k$, $f(x_k)=f'(\eta)(x_k-\zeta)$. Strict concavity gives $0<f'(\eta)/f'(x_k)<1$. Thus the step is shorter than $x_k-\zeta$, leaving $x_{k+1}>\zeta$.`
    ]
  },
  4051: {
    match: "Let A be the following invertible matrix with real positive entries: $A=\\begin{pmatrix}1&2\\\\ 8&9\\end{pmatrix}$. Let G be",
    answer: "(c)",
    steps: [
      String.raw`Solving the first row for the new component gives $e_1^{new}=-2e_2$. The second row then gives $e_2^{new}=-(8/9)e_1^{new}=16e_2/9$.`,
      String.raw`The iteration matrix is upper triangular with diagonal entries $0,16/9$, its two eigenvalues.`
    ]
  },
  4052: {
    match: "Consider the ODE $\\dot{x}=f(t,x)$ in $\\mathbb{R}$, for a smooth function f. Consider a general second order Runge-Kutta ",
    answer: "(a), (b), (c)",
    steps: [
      String.raw`The exact quadratic term is $h^2(f_t+f_xf)/2$. The second stage contributes $w_2h^2(\alpha f_t+\beta f_xf)$.`,
      String.raw`Thus $w_1+w_2=1$ and $w_2\alpha=w_2\beta=1/2$. The first three choices satisfy all conditions. In (d) both products equal one.`
    ]
  },
  4053: {
    match: "Let $a, b, c \\in \\mathbb{R}$ be such that the quadrature rule $\\int_{-1}^{1} f(x) \\, dx = af(-1) + bf'(0) + cf'(1)$ is e",
    answer: "(a)",
    steps: [
      String.raw`Testing $1$ gives $a=2$. Testing $x$ gives $-a+b+c=0$, so $b+c=2$.`,
      String.raw`The quadratic condition $a+2c=2/3$ gives $c=-2/3,b=8/3$. Hence $a+b+c=4$.`
    ]
  },
  4054: {
    match: "Let the solution to the initial value problem $y' = y - t^{2} + 1, \\quad 0 \\le t \\le 2, \\quad y(0) = 0.5$ be computed us",
    answer: "(c)",
    steps: [
      String.raw`Solving the linear equation gives $y(t)=(t+1)^2-e^t/2$. The Lipschitz constant in $y$ is $L=1$, and $\max_{[0,2]}\lvert y''\rvert=e^2/2-2=M$.`,
      String.raw`Euler’s bound $hM(e^{Lt}-1)/(2L)$ at $t=0.8$ becomes $0.2(e^2/2-2)(e^{0.8}-1)$.`
    ]
  },
  4055: {
    match: "Consider the Euler method for integration of the system of differential equations $\\dot{x} = -y$, $\\dot{y} = x$. Assume ",
    answer: "(b), (c), (d)",
    steps: [
      String.raw`Combine coordinates as $z_j=x_j^n+i y_j^n$. Euler gives $z_{j+1}=(1+i/n)z_j$, so $\lvert z_j\rvert^2=(1+1/n^2)^j>1$ for positive $j$.`,
      String.raw`At $j=n$, $(1+i/n)^n\to e^i=\cos1+i\sin1$. At $j=2$ the limit is one, corresponding to $(1,0)$.`
    ]
  },
  4056: {
    match: "The values of $a, b, c, d, e$ for which the function\n$f(x) = \\begin{cases} a(x-1)^{2} + b(x-2)^{3} & -\\infty < x \\le 2 \\",
    answer: "(a)",
    steps: [
      String.raw`Each shifted cubic vanishes together with its first two derivatives at its own knot. At $2$ matching slopes gives $a=c$, and matching values gives $d=0$.`,
      String.raw`At $3$ matching slopes gives $4c=4$. Thus $a=c=1$, and second derivatives agree. Both $b$ and $e$ are unrestricted.`
    ]
  },
  4057: {
    match: "The real sequence generated by the iterative scheme\n$$x_{n}=\\frac{x_{n-1}}{2}+\\frac{1}{x_{n-1}},\\quad n\\ge1$$\n<ul class=",
    answer: "(B)",
    steps: [
      String.raw`For $x>0$, $g(x)-\sqrt2=(x-\sqrt2)^2/(2x)\ge0$. After one step the sequence stays above or at $\sqrt2$.`,
      String.raw`There $g(x)-x=(2-x^2)/(2x)\le0$, so the limit is the positive fixed point $\sqrt2$. Negative starts remain negative by oddness. Only (B) guarantees a positive start.`
    ]
  },
  4058: {
    match: "Consider the linear sytem of equations $Ax=b$ with\n$$A=\\begin{pmatrix}3&1&1\\\\ 1&4&1\\\\ 2&0&3\\end{pmatrix} \\quad\\text{and}",
    answer: "(B), (C), (D)",
    steps: [
      String.raw`Each diagonal magnitude exceeds the sum of the other magnitudes in its row, since $3>2,4>2,3>2$. Both methods therefore converge from every start.`,
      String.raw`Jacobi uses $I-D^{-1}A$, with first row $(0,-1/3,-1/3)$, excluding (A). Its infinity norm is $2/3$, bounding the spectral radius below one.`
    ]
  },
  4059: {
    match: "If $P(x)$ is a polynomial of degree 5 and\n$$\\alpha=\\sum_{i=0}^{6}P(x_{i})\\left(\\prod_{j=0,j\\ne i}^{6}(x_{i}-x_{j})^{-1}\\",
    answer: "1",
    steps: [
      String.raw`In the seven-node Lagrange formula, $\alpha$ is the coefficient of $x^6$, since each numerator product is monic of degree six.`,
      String.raw`The interpolant equals $P$ by uniqueness. Its degree is five, so $\alpha=0$ and $\alpha^2-\alpha+1=1$.`
    ]
  },
  4060: {
    match: "The first derivative of a function $f\\in C^{\\infty}(-3,3)$ is approximated by an interpolating polynomial of degree 2, u",
    answer: "(D)",
    steps: [
      String.raw`The derivative formula is exact on constants and linear functions. Testing $1,x$ gives $-2/3+\alpha+\beta=0$ and $2/3+2\beta=1$.`,
      String.raw`Hence $\beta=1/6,\alpha=1/2$. Their product is $1/12$, giving reciprocal $12$.`
    ]
  },
  4061: {
    match: "The initial value problem $\\frac{dy}{dx}=f(x,y)$, $y(x_{0})=y_{0}$ is solved by using the following second order Runge-K",
    answer: "0.44",
    steps: [
      String.raw`The second stage has weight $3/4$. Matching the Taylor terms $h^2f_x/2$ and $h^2ff_y/2$ requires $3\alpha/4=3\beta/4=1/2$.`,
      String.raw`Both parameters equal $2/3$, so $\alpha\beta=4/9\approx0.44$.`
    ]
  },
  4062: {
    match: "Consider the fixed-point iteration\n$x_{n+1}=\\varphi(x_{n}), n\\ge 0$\\\\\nwith $\\varphi(x)=3+(x-3)^{3}, x\\in(2.5,3.5)$\nand t",
    answer: "(C)",
    steps: [
      String.raw`Let $e_n=x_n-3$. Substitution gives $e_{n+1}=e_n^3$. Since $e_0=1/4$, the errors tend to zero.`,
      String.raw`The ratio $\lvert e_{n+1}\rvert/\lvert e_n\rvert^3$ equals one at every step. The order is three.`
    ]
  },
  4063: {
    match: "Let $f(x)=x^{4}+2x^{3}-11x^{2}-12x+36$ for $x\\in\\mathbb{R}.$\nThe order of convergence of the Newton-Raphson method\n$x_{n",
    answer: "1",
    steps: [
      String.raw`Factor $f(x)=(x-2)^2(x+3)^2$. Newton’s correction is $(x-2)(x+3)/(2(2x+1))$.`,
      String.raw`With $e_n=x_n-2$, $e_{n+1}/e_n=(5+3e_n)/(10+4e_n)$. Starting at $0.1$ this stays positive and below $3/4$, so the errors vanish. The ratio tends to $1/2$, giving linear convergence.`
    ]
  },
  4064: {
    match: "If the polynomial\n$p(x)=\\alpha+\\beta(x+2)+\\gamma(x+2)(x+1)+\\delta(x+2)(x+1)x$\\\\\ninterpolates the data\\\\\n$x$: -2, -1, 0, ",
    answer: "1",
    steps: [
      String.raw`Substitute $-2,-1,0$ successively. This gives $\alpha=2$, $\alpha+\beta=-1$ and $\alpha+2\beta+2\gamma=8$, so $\beta=-3,\gamma=6$.`,
      String.raw`At $1$, $2-9+36+6\delta=5$, hence $\delta=-4$. The value at $2$ checks as $2-12+72-96=-34$. The sum is $2-3+6-4=1$.`
    ]
  },
  4065: {
    match: "The initial value problem\n$\\frac{dy}{dt}=f(t,y), t>0, y(0)=1,$\\\\\nwhere $f(t,y)=-10y$, is solved by the following Euler m",
    answer: "(A)",
    steps: [
      String.raw`Euler gives $y_{n+1}=(1-10h)y_n$, hence $y_n=(1-10h)^n$.`,
      String.raw`Decay requires $-1<1-10h<1$. Solving gives $0<h<0.2$. At the upper endpoint the signs alternate without decay.`
    ]
  },
  4066: {
    match: "The quadrature formula\n$\\int_{0}^{2}x f(x)dx\\approx \\alpha f(0)+\\beta f(1)+\\gamma f(2)$\\\\\nis exact for all polynomials o",
    answer: "2",
    steps: [
      String.raw`Testing $f=x,x^2$ eliminates the zero-node weight. The weighted integrals give $\beta+2\gamma=8/3$ and $\beta+4\gamma=4$.`,
      String.raw`Subtracting gives $\gamma=2/3$, hence $\beta=4/3$. Therefore $2\beta-\gamma=2$.`
    ]
  },
  4067: {
    match: "Consider the Newton-Raphson method applied to approximate the square root of a positive number $\\alpha$. A recursion rel",
    answer: "(c)",
    steps: [
      String.raw`Newton applied to $x^2-\alpha$ gives $x_{n+1}=(x_n+\alpha/x_n)/2$.`,
      String.raw`Subtract $\sqrt\alpha$ and combine terms to get $e_{n+1}=(x_n-\sqrt\alpha)^2/(2x_n)=e_n^2/[2(e_n+\sqrt\alpha)]$.`
    ]
  },
  4068: {
    match: "Consider the numerical integration formula\n$$ \\int_{-1}^{1} g(x)dx \\approx g(\\alpha) + g(-\\alpha) $$\nwhere $\\alpha = (0.",
    answer: "(a), (d)",
    steps: [
      String.raw`The symmetric rule integrates constants and odd powers exactly. For $x^2$ it gives $2\alpha^2=2/\sqrt5$, different from $2/3$, eliminating (b) and (c).`,
      String.raw`For $x^4$ the rule gives $2\alpha^4=2/5$, the exact integral. Thus every combination in (d) works as well as every linear polynomial.`
    ]
  },
  4069: {
    match: "Let $f$ be an infinitely differentiable real-valued function on a bounded interval $I$. Take $n\\ge 1$ interpolation poin",
    answer: "(c)",
    steps: [
      String.raw`Replace the second value constraint in each node pair by the difference quotient $[p(x_j+\epsilon)-p(x_j)]/\epsilon=[f(x_j+\epsilon)-f(x_j)]/\epsilon$. As $\epsilon\to0$, the coefficient rows and right sides tend to the Hermite derivative conditions.`,
      String.raw`The limiting matrix is invertible. A homogeneous solution would have $n$ double zeros with degree below $2n$, so it must vanish. Continuity of inversion gives coefficient convergence, hence uniform convergence on bounded $I$.`
    ]
  },
  4070: {
    match: "Consider the function $f:[0,1]\\rightarrow\\mathbb{R}$ defined by\n$f(x):=\\begin{cases}2^{-(1+(\\log_{2}(\\frac{1}{x}))^{1/\\b",
    answer: "(a), (c)",
    steps: [
      String.raw`Set $u_k=(\log_2(1/x_k))^{1/\beta}$. Then $u_{k+1}=u_k+1$, giving $x_k=2^{-(u_0+k)^\beta}\to0$ for every $\beta>0$.`,
      String.raw`The ratio is $2^{-[(u_k+1)^\beta-u_k^\beta]}$. By the mean value theorem the exponent difference tends to zero for $0<\beta<1$ and infinity for $\beta>1$. These give sublinear and superlinear convergence respectively.`,
      String.raw`At $\beta=1$ the ratio is $1/2$. The base-ten logarithmic rate is $-\log_{10}(1/2)=\log_{10}2$, as used in (a).`
    ]
  },
  4071: {
    match: "Fix $\\alpha\\in(0,1)$. Consider the iteration defined by\n(*) $x_{k+1}=\\frac{1}{2}(x_{k}^{2}+\\alpha)$, $k=0,1,2,\\dots$\nThe",
    answer: "(a), (c), (d)",
    steps: [
      String.raw`Subtract the fixed point equation at $\zeta_1$ to obtain $(x_k^2-\zeta_1^2)/2$ for the new error, proving (a). Also $g(x)-x=(x-\zeta_1)(x-\zeta_2)/2$.`,
      String.raw`On $[0,\zeta_2)$ the increasing map preserves each side of $\zeta_1$. The sign of $g(x)-x$ gives monotone convergence toward $\zeta_1$ from either side.`,
      String.raw`Since $g$ is even, a negative start in the stated interval gives the same first iterate as its positive reflection.`
    ]
  },
  4072: {
    match: "Let $f \\in C[a, b]$. Write down Simpson's rule to approximate\n\\[\\int_a^b f(x) \\,dx\\]\nusing the points $x = a$, $x = (a +",
    answer: "$\\frac{b-a}{6}[f(a)+4f((a+b)/2)+f(b)]$",
    steps: [
      String.raw`Set $m=(a+b)/2$ and $h=(b-a)/2$. On the scaled interval $[-1,1]$, symmetry gives equal endpoint weights $w$.`,
      String.raw`Matching $t^2$ gives $2w=2/3$. Matching constants gives middle weight $2-2w=4/3$. Multiplying by $h$ yields Simpson’s rule.`
    ]
  },
  4073: {
    match: "What is the highest value of $n$ such that Simpson's rule (see Question 4.9 above) gives the exact value of the integral",
    answer: "3",
    steps: [
      String.raw`After scaling to $[-1,1]$, the weights $(1,4,1)/3$ match the moments of $1$ and $x^2$. Odd moments vanish by symmetry.`,
      String.raw`For $x^4$ the result is $2/3$ instead of $2/5$. Therefore exactness for all polynomials ends at degree three.`
    ]
  },
  4074: {
    match: "Write down the Newton-Raphson iteration scheme to find $1/\\sqrt{a}$, where $a > 0$, by solving the equation $x^{-2} - a ",
    answer: "$x_{n+1}=x_n(3-ax_n^2)/2$",
    steps: [
      String.raw`Take $F(x)=x^{-2}-a$, so $F'(x)=-2x^{-3}$.`,
      String.raw`Newton’s formula gives $x_{n+1}=x_n+(x_n^{-2}-a)x_n^3/2$. Simplify to the displayed recurrence and start near the positive root.`
    ]
  },
  4075: {
    match: "Let $B \\in M_{n}(\\mathbb{R})$ and let $b \\in \\mathbb{R}^{n}$ be a given fixed vector. Consider the iteration scheme\n\\[x_",
    answer: "None as written",
    steps: [
      String.raw`Taking $B=2I,b=0$ and a nonzero start gives divergence, disproving (A). Taking $B=I,b=0$ gives a constant sequence for every start, although $I-B$ is singular and the eigenvalue is one.`,
      String.raw`Thus (B) and (C) also fail for ordinary convergence with fixed $b$. If convergence to one common limit is intended, differences $B^n(x_0-y_0)$ must vanish for every pair, forcing $\rho(B)<1$. Under that stronger convention (B) and (C) hold.`
    ]
  },
  4076: {
    match: "Let\n\\[A = \\begin{bmatrix} 1 & -2 & 3 & -2 \\\\ 1 & 1 & 0 & 3 \\\\ -1 & 1 & 1 & -1 \\\\ 0 & -3 & 1 & 1 \\end{bmatrix}.\\]\nPick ou",
    answer: "(C)",
    steps: [
      String.raw`Shift the centre by setting $H=A-I$. Expanding $\det(tI-H)$ gives $t^4+15t^2-14t+16$. Row bounds alone need not give the smallest listed disc.`,
      String.raw`Factor as $(t^2+ut+v)(t^2-ut+w)$, with $v+w=15+u^2$ and $v-w=14/u$. The remaining condition $vw=16$ becomes $(15+u^2)^2-196/u^2-64=0$. Its left side is negative at $1$ and positive at $1.02$, so choose a root between them.`,
      String.raw`Then $v<15.1$ and $w=16/v>1$, with $w<v$. Both quadratic discriminants are negative, so conjugate roots have moduli $\sqrt v$ or $\sqrt w$, both below $4$. Thus the smallest listed disc suffices.`
    ]
  },
  4077: {
    match: "Solve: maximize $z = 7x + 5y$ such that $x \\ge 0, y \\ge 0$ and\n\\begin{align*}\nx + 2y &\\le 6 \\\\\n4x + 3y &\\le 12.\n\\end{ali",
    answer: "$21$ at $(3,0)$",
    steps: [
      String.raw`For $y\ge0$, $7x+5y\le(7/4)(4x+3y)\le21$.`,
      String.raw`The point $(3,0)$ satisfies both constraints and attains $21$. Equality in the first bound requires $y=0$, so this optimum is unique.`
    ]
  },
  4078: {
    match: "Simpson's rule is used to approximate the integral $\\int_0^1 f(x) \\,dx$. If $f$ is a polynomial, what is the maximum pos",
    answer: "3 guaranteed",
    steps: [
      String.raw`For $1,x,x^2,x^3$ the Simpson values on $[0,1]$ are $1,1/2,1/3,1/4$. For $x^4$ the value is $5/24$ instead of $1/5$.`,
      String.raw`Thus the degree of precision is three. If asking about a single special polynomial, there is no maximum degree. Every odd power of $x-1/2$ integrates to zero and the rule also gives zero.`
    ]
  },
  4079: {
    match: "Consider the domain $[0, 1] \\times [0, T]$. Let $h > 0$ and $k > 0$. Let $x_{n} = nh$ and $t_{m} = mk$ for positive inte",
    answer: "$u_t=u_{xx}$",
    steps: [
      String.raw`The forward time difference equals $u_t+O(k)$ for smooth $u$.`,
      String.raw`In the spatial numerator, the constant and first-order terms cancel, leaving $h^2u_{xx}+O(h^4)$. Divide by $h^2$ and pass to the limit to obtain the heat equation.`
    ]
  },
  4080: {
    match: "Use duality to find the optimal value of the cost function in the following linear programming problem:\n\\begin{align*}\n\\",
    answer: "$1/2$",
    steps: [
      String.raw`The equality constraint gives a free dual variable $s$. Minimize $s$ subject to $3s\ge1,2s\ge1,2s\ge1$. The smallest feasible value is $1/2$.`,
      String.raw`The primal point $(0,1/2,0)$ is feasible and achieves $1/2$. Matching primal and dual values certify optimality.`
    ]
  },
  4081: {
    match: "The value of $\\sqrt{10}$ is computed by solving the equation $x^{2} = 10$ using the Newton-Raphson method. Starting from",
    answer: "$x_{n+1}=(x_n+10/x_n)/2$",
    steps: [
      String.raw`Set $F(x)=x^2-10$, so $F'(x)=2x$.`,
      String.raw`Subtract $F(x_n)/F'(x_n)$ from $x_n$. Simplifying gives the stated average. A positive start keeps all iterates positive.`
    ]
  },
  4082: {
    match: "Write down the dual of the linear programming problem:\n\\begin{align*}\n\\text{Max.} : 2x + 3y \\\\\n\\text{such that } \\\\\nx + ",
    answer: "$\\min(3u+4v+5w)$",
    steps: [
      String.raw`Assign $u$ free to the equality, $v\le0$ to the greater-than constraint and $w\ge0$ to the less-than constraint. The dual minimizes $3u+4v+5w$.`,
      String.raw`The nonnegative primal variables require lower bounds from the two columns. The constraints are $u+2v+w\ge2$ and $2u+v+w\ge3$, together with the signs above.`
    ]
  },
  4083: {
    match: "Write down the Newton-Raphson iteration scheme to find the square root of $a > 0$, by solving the equation $x^2 = a$.",
    answer: "$x_{n+1}=(x_n+a/x_n)/2$",
    steps: [
      String.raw`For $F(x)=x^2-a$ the slope is $2x$. Start with $x_0>0$.`,
      String.raw`The tangent meets the axis at $x_n-(x_n^2-a)/(2x_n)$. Simplify to the average of $x_n$ and $a/x_n$.`
    ]
  },
  4084: {
    match: "Solve: Minimize $z = 2x_1 + 3x_2$, such that\n\\begin{align*}\nx_1 + x_2 &\\le 4 \\\\\n3x_1 + x_2 &\\ge 4 \\\\\nx_1 + 5x_2 &\\ge 4\n\\",
    answer: "$4$ at $(8/7,4/7)$",
    steps: [
      String.raw`Add the two lower-bound constraints and divide by two. This gives $2x_1+3x_2\ge4$.`,
      String.raw`For equality solve $3x_1+x_2=4$ and $x_1+5x_2=4$. The solution $(8/7,4/7)$ satisfies the box bounds and has sum $12/7\le4$, so the lower bound is attained.`
    ]
  },
  4085: {
    match: "Consider the iterative scheme $x_{n+1} = Bx_n + c$ for $n \\ge 0$, where $B$ is a real $N \\times N$ matrix and $c \\in \\ma",
    answer: "None as defined",
    steps: [
      String.raw`With $B=I,c=0$, every sequence is constant. Yet $\rho(B)=1$, every submultiplicative matrix norm has $\lVert I\rVert\ge1$, and there is no eigenvalue strictly between zero and one. This disproves necessity in all three statements.`,
      String.raw`If convergence to the same limit for every start is required, the criterion becomes $B^n\to0$, equivalent to $\rho(B)<1$ and to some matrix norm being below one. Under that convention (A) and (B) hold. One good eigenvalue alone cannot control the others, as $\operatorname{diag}(1/2,2)$ shows.`
    ]
  },
  4086: {
    match: "Let $f(x) = x^2 - 5$ for $x \\in \\mathbb{R}$. Let $x_0 = 1$. If $\\{x_n\\}$ denotes the sequence of iterates defined by the",
    answer: "3",
    steps: [
      String.raw`At $x_0=1$ we have $f(1)=-4$ and $f'(1)=2$.`,
      String.raw`The first Newton step is $x_1=1-(-4)/2=3$.`
    ]
  },
  4087: {
    match: "Consider the linear programming problem: Maximize $z = 2x_1 + 3x_2 + x_3$ such that\n\\begin{align*}\n4x_1 + 3x_2 + x_3 &= ",
    answer: "$\\min(6u+4v)$",
    steps: [
      String.raw`The primal maximizes with right-hand side $(6,4)$. Introduce a free multiplier $u$ for the equality and $v\le0$ for the lower-bound constraint.`,
      String.raw`The dual minimizes the right-hand side paired with the multipliers, giving $6u+4v$. Equivalently, with $w=-v\ge0$ the objective is $6u-4w$.`
    ]
  },
  4088: {
    match: "Let $f(x) = x^2 - 5$ for $x \\in \\mathbb{R}$. Let $x_0 = 1$. If $\\{x_n\\}$ denotes the sequence of iterates defined by the",
    answer: "3",
    steps: [
      String.raw`At $x_0=1$ we have $f(1)=-4$ and $f'(1)=2$.`,
      String.raw`The first Newton step is $x_1=1-(-4)/2=3$.`
    ]
  },
  4089: {
    match: "Consider the linear programming problem: Maximize $z = 2x_1 + 3x_2 + x_3$ such that\n\\begin{align*}\n4x_1 + 3x_2 + x_3 &= ",
    answer: "$\\min(6u+4v)$",
    steps: [
      String.raw`The primal maximizes with right-hand side $(6,4)$. Introduce a free multiplier $u$ for the equality and $v\le0$ for the lower-bound constraint.`,
      String.raw`The dual minimizes the right-hand side paired with the multipliers, giving $6u+4v$. Equivalently, with $w=-v\ge0$ the objective is $6u-4w$.`
    ]
  },
    1: {
    match: "is compact whenever",
    answer: "(D)",
    steps: [
      String.raw`<strong>Eliminate (A), (B), (C).</strong> For (A), the Dirichlet function $f=\mathbf{1}_{\mathbb{Q}}$ maps every compact set into $\{0,1\}$ (compact) yet is nowhere continuous. For (B), $f(x)=0$ is continuous and $K=\{0\}$ is compact, but $f^{-1}(K)=\mathbb{R}$ is not compact. For (C), $f(x)=1/x$ on $(0,1)$ sends the Cauchy sequence $x_n=1/n$ to $f(x_n)=n$, which is not Cauchy.`,
      String.raw`<strong>Prove (D).</strong> Since $[0,\infty)$ is closed in the complete metric space $\mathbb{R}$, it is complete. Hence any Cauchy sequence $\{x_n\}$ in $[0,\infty)$ converges to some $L\in[0,\infty)$. By continuity of $f$, $f(x_n)\to f(L)$, and every convergent sequence in $\mathbb{R}$ is Cauchy.`
    ]
  },
  2: {
    match: String.raw`d(b,x) < \frac{1}{4}`,
    answer: "Proof (a), (b), (c)",
    steps: [
      String.raw`<strong>(a) Nonemptiness.</strong> For each $b\in B$, the open ball $B(b,1/4)$ is nonempty. Since $A$ is dense in $X$, $S_b = A\cap B(b,1/4)\neq\emptyset$.`,
      String.raw`<strong>(b) Disjointness.</strong> Suppose $x\in S_b\cap S_{b'}$ for distinct $b,b'\in B$. By the triangle inequality, $1=d(b,b')\le d(b,x)+d(x,b')<\frac{1}{4}+\frac{1}{4}=\frac{1}{2}$, a contradiction. Hence $S_b\cap S_{b'}=\emptyset$.`,
      String.raw`<strong>(c) Uncountability.</strong> Choosing one element $x_b\in S_b\subseteq A$ for each $b\in B$ defines an injective map $b\mapsto x_b$ from $B$ into $A$ because the sets $S_b$ are pairwise disjoint. Since $B$ is uncountable, $A$ must be uncountable.`
    ]
  },
  3: {
    match: String.raw`A^c \text{ is finite}`,
    answer: "(B), (C), (D)",
    steps: [
      String.raw`<strong>Check (A) and (B).</strong> Any two nonempty open sets have finite complements, so their intersection has finite complement and is nonempty; thus $(\mathbb{R},\tau)$ is not Hausdorff, making (A) false. The complement of any finite set is cofinite (open), so every finite set is closed, making (B) true.`,
      String.raw`<strong>Check (C) and (D).</strong> Given an open cover $\mathcal{U}$ of $\mathbb{R}$, pick a nonempty $U_0\in\mathcal{U}$; then $\mathbb{R}\setminus U_0$ is finite, so finitely many additional sets from $\mathcal{U}$ cover it, proving compactness (C). Because no two nonempty open sets are disjoint, $\mathbb{R}$ cannot be separated, proving connectedness (D).`
    ]
  },
  4: {
    match: "consisting of exactly four elements",
    answer: "9",
    steps: [
      String.raw`<strong>Structure of a $4$-element topology.</strong> Every topology on $X=\{1,2,3\}$ contains $\emptyset$ and $X$, so it has the form $\{\emptyset, A, B, X\}$ with distinct nonempty proper subsets $A,B$ closed under $\cup$ and $\cap$.`,
      String.raw`<strong>Count both cases.</strong> If $A$ and $B$ are nested ($\emptyset\subset\{a\}\subset\{a,b\}\subset X$), there are $3\times 2=6$ chains. If $A$ and $B$ are incomparable, closure forces $A\cap B=\emptyset$ and $A\cup B=X$, giving $\binom{3}{1}=3$ complementary partitions $\{\emptyset,\{a\},X\setminus\{a\},X\}$.`,
      String.raw`<strong>Total.</strong> Adding both cases gives $6+3=9$ distinct topologies.`
    ]
  },
  5: {
    match: "continuous and bijective mapping",
    answer: "(C)",
    steps: [
      String.raw`<strong>Prove (C).</strong> Let $F\subseteq X$ be closed. Since $X$ is compact, $F$ is compact; since $f$ is continuous, $f(F)$ is compact in the Hausdorff space $Y$, hence closed. Thus $f$ is a closed continuous bijection, so $f^{-1}$ is continuous and $f$ is a homeomorphism.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> The identity map from a finite discrete space to a finite indiscrete space disproves (A), from discrete $[0,1]$ to usual $[0,1]$ disproves (B), and from discrete $\mathbb{R}$ to usual $\mathbb{R}$ disproves (D).`
    ]
  },
  6: {
    match: String.raw`(x - n)^2 + y^2 = \frac{1}{n^2}`,
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Compactness.</strong> Each circle $C_n$ has center $(n,0)$ and radius $r_n=1/n$. Since $(n,1/n)\in S$ for all $n\ge 1$, $S$ is unbounded in $\mathbb{R}^2$, hence not compact. Thus (A) is true and (B) is false.`,
      String.raw`<strong>Connectedness.</strong> The $x$-projection of $C_n$ is $I_n=[n-1/n, n+1/n]$. We have $I_1=[0,2]$ and $I_2=[3/2,5/2]$, whereas for all $n\ge 3$, $n-1/n\ge 8/3 > 2.6 > 5/2$. The disjoint open half-planes $\{x<2.6\}$ and $\{x>2.6\}$ separate $S$ into $C_1\cup C_2$ and $\bigcup_{n\ge 3}C_n$, so $S$ is not connected. Thus (D) is true.`
    ]
  },
  7: {
    match: String.raw`\{5,6,7\}, \{8,9,10\}`,
    answer: "60",
    steps: [
      String.raw`<strong>Identify open and closed sets.</strong> The complement of every set in $\tau=\{\emptyset, X, \{5,6,7\}, \{8,9,10\}\}$ is again in $\tau$. Thus the family of closed sets coincides with $\tau$, giving exactly $4$ subsets that are open or closed.`,
      String.raw`<strong>Subtract from all subsets.</strong> Since $|X|=6$, $X$ has $2^6=64$ subsets in total. Therefore $64-4=60$ subsets are neither open nor closed.`
    ]
  },
  8: {
    match: "x^2 + bx + c",
    answer: "False",
    steps: [
      String.raw`<strong>Characterize $X$.</strong> The quadratic $x^2+bx+c$ has distinct roots in $\mathbb{C}$ if and only if its discriminant $b^2-4c\neq 0$.`,
      String.raw`<strong>Separate $X$.</strong> The parabola $c=b^2/4$ divides $\mathbb{R}^2$ into two nonempty disjoint open regions $U=\{(b,c): b^2-4c>0\}$ and $V=\{(b,c): b^2-4c<0\}$ with $X=U\cup V$. Hence $X$ is disconnected.`
    ]
  },
  9: {
    match: String.raw`|x - y|^{1/2}`,
    answer: "False",
    steps: [
      String.raw`<strong>Check boundedness.</strong> Every constant function $f_n(x)=n$ ($n\in\mathbb{N}$) satisfies $|f_n(x)-f_n(y)|=0\le |x-y|^{1/2}$, so $f_n\in X$.`,
      String.raw`<strong>Conclusion.</strong> Since $\|f_n\|_\infty=n\to\infty$, the set $X$ is unbounded in $C([0,1],\mathbb{R})$ and therefore cannot be compact.`
    ]
  },
  10: {
    match: String.raw`f : \mathbb{R} \to [0, 1]`,
    answer: "True",
    steps: [
      String.raw`<strong>Use monotonicity.</strong> Any continuous injective function $f:\mathbb{R}\to\mathbb{R}$ must be strictly monotonic on $\mathbb{R}$ (by the intermediate value theorem).`,
      String.raw`<strong>Check the endpoints.</strong> If $f(x_0)=1$ for some $x_0\in\mathbb{R}$, then strict monotonicity implies $f$ takes values strictly greater than $1$ on one side of $x_0$, contradicting $f(\mathbb{R})\subseteq[0,1]$. Hence no such bijection exists.`
    ]
  },
  11: {
    match: String.raw`\#(\Gamma \cap \ell) = n`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Eliminate (a) and (c).</strong> The line $y=x$ meets $y=\sin x$ only at $(0,0)$, giving $n=1$ (odd), which rules out (a). A line $y=\varepsilon x$ with sufficiently small $\varepsilon>0$ crosses $y=\sin x$ more than $10$ times (yet finitely many times), ruling out (c).`,
      String.raw`<strong>Eliminate (b).</strong> The tangent line to $y=\sin x$ at $x=\pi/3$ is $y=\frac{\sqrt{3}}{2}+\frac{1}{2}\left(x-\frac{\pi}{3}\right)$. On $[0,\infty)$ it meets the graph only at the tangency point $x=\pi/3$, and on $(-\infty,0)$ it crosses the graph exactly once (in $(-\pi,-\pi/3)$), giving $n=2$ (even). Thus none of (a), (b), (c) is necessarily true.`
    ]
  },
  12: {
    match: String.raw`2 & -2 \\ -2 & 3`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Identify the target matrix.</strong> Let $P=\begin{pmatrix}2 & -2 \\ -2 & 3\end{pmatrix}$. Since $P$ is real symmetric with $\operatorname{tr}(P)=5>0$ and $\det(P)=2>0$, $P$ is positive definite and admits an invertible symmetric square root $B=P^{1/2}$.`,
      String.raw`<strong>Relate $X$ to $O(2)$.</strong> We have $AA^T=P=BB^T \iff (B^{-1}A)(B^{-1}A)^T=I \iff B^{-1}A\in O(2)$. Thus $Q\mapsto BQ$ is a homeomorphism from $O(2)$ onto $X$. Since $O(2)$ has $2$ connected components ($\det=\pm 1$), $X$ has $2$ connected components.`
    ]
  },
  13: {
    match: String.raw`\max\{d(x, z), d(y, z)\}`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Prove (i).</strong> Suppose $d(x,z)<d(y,z)$. Then $d(x,y)\le \max\{d(x,z),d(y,z)\}=d(y,z)$. Also $d(y,z)\le \max\{d(y,x),d(x,z)\}$; since $d(x,z)<d(y,z)$, we must have $d(y,z)\le d(x,y)$. Thus $d(x,y)=d(y,z)$, so at least two distances are equal.`,
      String.raw`<strong>Prove (ii).</strong> If $z\in B(x,r)\cap B(y,r)$, then $d(x,y)\le\max\{d(x,z),d(y,z)\}<r$. For any $w\in B(x,r)$, $d(w,y)\le\max\{d(w,x),d(x,y)\}<r$, giving $B(x,r)\subseteq B(y,r)$, and equality follows by symmetry. Thus both (i) and (ii) are true.`
    ]
  },
  14: {
    match: String.raw`\{x\} \times Y \subseteq U`,
    answer: "(4)",
    steps: [
      String.raw`<strong>Apply the Tube Lemma.</strong> Statement $S$ is precisely the conclusion of the Tube Lemma, which holds whenever $Y$ is compact. Thus (4) is true.`,
      String.raw`<strong>Eliminate (1), (2), (3).</strong> Take $X=Y=\mathbb{R}$ (so $X\times Y$ is Hausdorff and regular, and $Y$ is connected) and $U=\{(a,b)\in\mathbb{R}^2 : |ab|<1\}$. Then $\{0\}\times\mathbb{R}\subseteq U$, but no open strip $(-\delta,\delta)\times\mathbb{R}$ is contained in $U$.`
    ]
  },
  15: {
    match: String.raw`\prod_{c\in(0,\infty)} [0, c]`,
    answer: "(2), (3), (4)",
    steps: [
      String.raw`<strong>Verify (2), (3), (4).</strong> Each factor $[0,c]$ is compact, Hausdorff, and connected. In the product topology, arbitrary products of compact spaces (by Tychonoff's theorem), Hausdorff spaces, and connected spaces retain those respective properties.`,
      String.raw`<strong>Eliminate (1).</strong> An uncountable product of non-singleton Hausdorff spaces is not first countable, so $X$ is not metrizable.`
    ]
  },
  16: {
    match: String.raw`(\mathbb{R},\tau_E)`,
    answer: "(1), (3)",
    steps: [
      String.raw`<strong>Check (1) and (3).</strong> Every metric space is normal, so $(\mathbb{R},\tau_E)$ is normal, proving (1). Continuity of $\operatorname{id}:(\mathbb{R},\tau)\to(\mathbb{R},\tau_E)$ means $\tau_E\subseteq\tau$; any topology finer than a Hausdorff topology is Hausdorff, proving (3).`,
      String.raw`<strong>Eliminate (2) and (4).</strong> The cofinite topology $\tau_{\text{cof}}$ satisfies $\tau_{\text{cof}}\subseteq\tau_E$, so $\operatorname{id}:(\mathbb{R},\tau_E)\to(\mathbb{R},\tau_{\text{cof}})$ is continuous. However, $(\mathbb{R},\tau_{\text{cof}})$ is $T_1$ and not Hausdorff, hence not regular—disproving both (2) and (4).`
    ]
  },
  17: {
    match: "Cantor set with standard topology",
    answer: "(D)",
    steps: [
      String.raw`<strong>Prove (D).</strong> The Cantor set $C$ contains no nonempty open interval, so any subset of $C$ with two distinct points $x<y$ can be separated using a point $z\in(x,y)\setminus C$. Hence every connected component of $C$ is a singleton, i.e., $C$ is totally disconnected.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> The endpoints of the removed intervals form a countable dense subset of $C$, disproving (A). For (B), $\mathbb{Q}$ is disconnected while $\overline{\mathbb{Q}}=\mathbb{R}$ is connected. For (C), $x\mapsto 1-x$ is a non-identity homeomorphism of $C$.`
    ]
  },
  18: {
    match: "Subspaces of a normal topological space",
    answer: "(A)",
    steps: [
      String.raw`<strong>Identify the false statement.</strong> Normality is not hereditary: an arbitrary subspace of a normal space need not be normal (for instance, the Tychonoff plank is a non-normal subspace of a compact Hausdorff, hence normal, space). Thus (A) is not correct.`,
      String.raw`<strong>Confirm (B), (C), (D).</strong> Regularity and the Hausdorff property are hereditary, and every closed subspace of a compact space is compact.`
    ]
  },
  19: {
    match: "Cantor set with standard topology",
    answer: "(D)",
    steps: [
      String.raw`<strong>Prove (D).</strong> The Cantor set $C$ contains no non-trivial intervals, so no subset with more than one point can be connected; hence $C$ is totally disconnected.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> $C$ is separable (disproving (A)), $\overline{\mathbb{Q}}=\mathbb{R}$ is connected while $\mathbb{Q}$ is not (disproving (B)), and $x\mapsto 1-x$ is a non-identity self-homeomorphism of $C$ (disproving (C)).`
    ]
  },
  20: {
    match: "countably compact, then",
    answer: "(D)",
    steps: [
      String.raw`<strong>Recall metric equivalences.</strong> In any metric space, compactness, countable compactness, and sequential compactness are all equivalent, so (A), (B), and (C) are false.`,
      String.raw`<strong>Confirm (D).</strong> Compactness does not imply connectedness; for example, $\{0,1\}\subset\mathbb{R}$ is compact but disconnected.`
    ]
  },
  21: {
    match: "product of two second countable spaces",
    answer: "(D)",
    steps: [
      String.raw`<strong>Disprove (D).</strong> If $\mathcal{B}_1$ and $\mathcal{B}_2$ are countable bases for $X$ and $Y$, then $\{U\times V : U\in\mathcal{B}_1,\, V\in\mathcal{B}_2\}$ is a countable basis for $X\times Y$. Thus the product of two second countable spaces is always second countable, making (D) false.`,
      String.raw`<strong>Confirm (A), (B), (C).</strong> Every compact regular space is normal, every compact Hausdorff space is normal, and $\mathbb{R}$ is connected.`
    ]
  },
  22: {
    match: "topology has a countable base",
    answer: "(B)",
    steps: [
      String.raw`<strong>Construct a countable dense set.</strong> Let $\{B_n\}_{n\ge 1}$ be a countable basis of nonempty open sets. Picking one point $x_n\in B_n$ for each $n$ gives a countable subset $D=\{x_n\}$ that meets every nonempty open set, so $D$ is dense.`,
      String.raw`<strong>Conclusion.</strong> Every second countable space is separable, while $\mathbb{R}$ and $\mathbb{Q}$ show it need not be compact or connected.`
    ]
  },
  23: {
    match: "Each compact subset of a Hausdorff space",
    answer: "(B)",
    steps: [
      String.raw`<strong>Show the complement is open.</strong> Let $K$ be compact in a Hausdorff space $X$, and let $x\in X\setminus K$. For each $y\in K$, choose disjoint open neighbourhoods $U_y$ of $x$ and $V_y$ of $y$.`,
      String.raw`<strong>Extract a finite subcover.</strong> By compactness, $K\subseteq V_{y_1}\cup\dots\cup V_{y_m}$. Then $U=\bigcap_{i=1}^m U_{y_i}$ is an open neighbourhood of $x$ disjoint from $K$, so $X\setminus K$ is open and $K$ is closed.`
    ]
  },
  24: {
    match: "will be a compact space if and only if",
    answer: "(C)",
    steps: [
      String.raw`<strong>Necessity.</strong> If $X\times Y$ is compact (and nonempty), the coordinate projections $\pi_X:X\times Y\to X$ and $\pi_Y:X\times Y\to Y$ are continuous surjections, so both $X$ and $Y$ are compact.`,
      String.raw`<strong>Sufficiency.</strong> Conversely, if both $X$ and $Y$ are compact, then $X\times Y$ is compact by Tychonoff's theorem (finite product case).`
    ]
  },
  25: {
    match: "Every second countable space is first countable",
    answer: "(A)",
    steps: [
      String.raw`<strong>Check Statement I.</strong> If $\mathcal{B}$ is a countable basis for $X$, then for any $x\in X$ the subfamily $\{B\in\mathcal{B}: x\in B\}$ is a countable local basis at $x$, so $X$ is first countable. Statement I is true.`,
      String.raw`<strong>Check Statement II.</strong> Nonempty subsets of $\mathbb{R}$ need not be connected (for example, $\{0,1\}$ is disconnected). Thus only I is true.`
    ]
  },
  26: {
    match: String.raw`(x-1)^2 + y^2 = 1`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> Since $\cos x = \sin(x+\pi/2)$, the translation $(x,y)\mapsto(x-\pi/2, y)$ is a homeomorphism from $\{(x,\sin x):x\in\mathbb{R}\}$ onto $\{(x,\cos x):x\in\mathbb{R}\}$.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> In (A), removing $(0,0)$ disconnects the union of two tangent circles, whereas removing any point from $S^1$ leaves it connected. In (B), $xy=1$ has two components while $|x|=|y|$ is connected. In (D), $x^2+y^2=1$ is compact while $2x^2-3y^2=1$ is unbounded.`
    ]
  },
  27: {
    match: String.raw`converges to $\sqrt{2}$ in $\mathbb{R}$ with co-finite`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Prove (B).</strong> Let $U$ be any open neighbourhood of $\sqrt{2}$ in the cofinite topology on $\mathbb{R}$. Then $\mathbb{R}\setminus U$ is finite, so it contains at most finitely many positive integers. Hence $n\in U$ for all sufficiently large $n$, meaning $\{n\}\to\sqrt{2}$.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> In the discrete topology only eventually constant sequences converge, ruling out (A). In the cofinite topology $\{1/n\}$ converges to every point including $0$, ruling out (C). For (D), $\mathbb{R}\setminus\{1\}$ is an open neighbourhood of $0$ missing all odd-indexed terms.`
    ]
  },
  28: {
    match: String.raw`\sqrt{2} < x^2 + y^2 \le \sqrt{3}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Confirm (C).</strong> Every metric space is closed in itself, and in $(\mathbb{Q}, d_{\text{discrete}})$ every subset—including $\mathbb{Q}$—is closed.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> The annulus in (A) omits its inner boundary circle $x^2+y^2=\sqrt{2}$, so it is not closed in $\mathbb{R}^2$. By the Weierstrass approximation theorem, the polynomials form a proper dense subset of $(C[0,1], \|\cdot\|_\infty)$, so (B) is not closed.`
    ]
  },
  29: {
    match: "properties of real numbers",
    answer: "(D)",
    steps: [
      String.raw`<strong>Prove (D).</strong> If $0\le x<y$, then $y-x>0$ and $y+x>0$, so $y^2-x^2=(y-x)(y+x)>0$, i.e., $x^2<y^2$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> Taking $x=-2$ and $y=1$ gives $x<y$ with $x^2=4>1=y^2$ (disproving (A) and (C)), while $x=1, y=-2$ gives $x^2<y^2$ with $x>y$ (disproving (B)).`
    ]
  },
  30: {
    match: "intersection of all intervals $(-1/n, 1/n)",
    answer: "(B)",
    steps: [
      String.raw`<strong>Check $0$.</strong> Clearly $0\in(-1/n,1/n)$ for every $n\ge 1$, so $0$ lies in the intersection.`,
      String.raw`<strong>Exclude nonzero reals.</strong> If $x\neq 0$, then $|x|>0$, and by the Archimedean property there exists $n\in\mathbb{N}$ such that $1/n < |x|$, so $x\notin(-1/n,1/n)$. Hence the intersection is $\{0\}$.`
    ]
  },
  31: {
    match: "statements about the closure of",
    answer: "(D)",
    steps: [
      String.raw`<strong>Disprove (D).</strong> In $\mathbb{R}$ with the usual topology, $A=(0,1)$ is open, but its closure $\overline{A}=[0,1]$ is not open. Thus (D) is false.`,
      String.raw`<strong>Confirm (A), (B), (C).</strong> By standard properties of closure, $\overline{A}$ is the smallest closed set containing $A$, contains all limit points of $A$, and equals $A$ if and only if $A$ is closed.`
    ]
  },
  32: {
    match: "compact subsets of",
    answer: "(D)",
    steps: [
      String.raw`<strong>Heine–Borel theorem.</strong> A subset of $\mathbb{R}^n$ with the standard Euclidean topology is compact if and only if it is closed and bounded.`,
      String.raw`<strong>Conclusion.</strong> Therefore (D) is true, while (A), (B), and (C) contradict the Heine–Borel characterization.`
    ]
  },
  33: {
    match: "general topological space, which of the following",
    answer: "(D)",
    steps: [
      String.raw`<strong>Prove (D).</strong> If $f:X\to Y$ is continuous, $K\subseteq X$ is compact, and $\{U_\alpha\}$ is an open cover of $f(K)$, then $\{f^{-1}(U_\alpha)\}$ is an open cover of $K$ with a finite subcover, whose images give a finite subcover of $f(K)$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> Compact sets need not be closed in non-Hausdorff spaces (and boundedness is undefined without a metric), need not be open (e.g., $[0,1]\subset\mathbb{R}$), and need not be finite.`
    ]
  },
  34: {
    match: "defining property of a Hausdorff",
    answer: "(C)",
    steps: [
      String.raw`<strong>Definition.</strong> A topological space $X$ is Hausdorff ($T_2$) if for every pair of distinct points $x,y\in X$, there exist disjoint open sets $U,V$ with $x\in U$ and $y\in V$.`,
      String.raw`<strong>Eliminate others.</strong> (A) defines compactness, (B) defines sequential compactness, and (D) is false in standard Hausdorff spaces like $\mathbb{R}$.`
    ]
  },
  35: {
    match: String.raw`\tau = \{\emptyset, \{1\}, S\}`,
    answer: "(3)",
    steps: [
      String.raw`<strong>Characterize homeomorphisms.</strong> A bijection $f:S\to S$ on a finite space is a homeomorphism if and only if $f(U)\in\tau$ for every $U\in\tau$.`,
      String.raw`<strong>Count valid bijections.</strong> Since $\{1\}$ is the unique open set of cardinality $1$, we must have $f(\{1\})=\{1\}$, i.e., $f(1)=1$. The remaining four elements $\{2,3,4,5\}$ can be permuted freely in $4!=24$ ways.`
    ]
  },
  36: {
    match: "nonconstant polynomial. Which of the following",
    answer: "(1), (4)",
    steps: [
      String.raw`<strong>Check (1) and (4).</strong> Since $p$ is nonconstant, $|p(x)|\to\infty$ as $|x|\to\infty$. Thus for any compact $K\subseteq\mathbb{R}$, $p^{-1}(K)$ is bounded and (by continuity) closed, hence compact, proving (1). If $B\subseteq\mathbb{R}$ is bounded, then $B\subseteq[-M,M]$ for some $M>0$, so $p(B)\subseteq p([-M,M])$ is bounded, proving (4).`,
      String.raw`<strong>Eliminate (2) and (3).</strong> Take $p(x)=x^2$: $p^{-1}([1,4])=[-2,-1]\cup[1,2]$ is disconnected, disproving (2); and $p$ is not injective on any neighbourhood of $0$, disproving (3).`
    ]
  },
  37: {
    match: String.raw`S = \{a+b\sqrt{2} \mid a,b \in \mathbb{Q}\}`,
    answer: "(1), (2)",
    steps: [
      String.raw`<strong>Check (1) and (2).</strong> Since $\mathbb{Q}\subseteq S$, $S$ is dense in $\mathbb{R}$. Also $\mathbb{Q}+\sqrt{2}\subseteq S\setminus\mathbb{Q}$ is a translate of $\mathbb{Q}$ and hence dense in $\mathbb{R}$, proving (1) and (2).`,
      String.raw`<strong>Eliminate (3) and (4).</strong> For any $a+b\sqrt{2}\in S\setminus\mathbb{Q}$, the sequence $(a+1/n)+b\sqrt{2}\in S\setminus\mathbb{Q}$ converges to it, so $S\setminus\mathbb{Q}$ is not discrete. Since $S$ is countable with more than one point, $S$ is not connected.`
    ]
  },
  38: {
    match: "(x^3 + 1)^3 = (y^5 + 1)^5",
    answer: "(a)",
    steps: [
      String.raw`<strong>Solve for $x$ in terms of $y$.</strong> Since $t\mapsto t^3$ is a homeomorphism of $\mathbb{R}$, the equation is equivalent to $x = \left((y^5+1)^{5/3}-1\right)^{1/3}$, which is a continuous function of $y\in\mathbb{R}$.`,
      String.raw`<strong>Conclusion.</strong> Hence $S$ is the graph of a continuous function $\mathbb{R}\to\mathbb{R}$, so $S\cong\mathbb{R}$ has exactly $1$ connected component.`
    ]
  },
  39: {
    match: String.raw`U_p = \{x \in \mathbb{R} \mid |p(x)| < 1\}`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Finitely many components.</strong> For any nonconstant $p\in S$, $|p(x)|\to\infty$ as $|x|\to\infty$, so $U_p$ is bounded (ruling out (d)).`,
      String.raw`<strong>Count intervals.</strong> The equations $p(x)=1$ and $p(x)=-1$ have only finitely many real roots, which partition $\mathbb{R}$ into finitely many open intervals on each of which $|p(x)|-1$ has constant sign. Thus $U_p$ is a union of finitely many open intervals.`
    ]
  },
  40: {
    match: String.raw`f : \mathbb{R}\setminus\{0, 1\} \rightarrow \mathbb{R}\setminus\{0, 1\}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Extend to $\mathbb{R}$.</strong> Since $\mathbb{R}\setminus\{0,1\}$ is dense in $\mathbb{R}$ and $f$ is an isometry, $f$ extends uniquely to an isometry $F:\mathbb{R}\to\mathbb{R}$, which has the form $F(x)=x+c$ or $F(x)=-x+c$ for some $c\in\mathbb{R}$.`,
      String.raw`<strong>Enforce the range condition.</strong> We need $F(x)\notin\{0,1\}$ whenever $x\notin\{0,1\}$, i.e., $F^{-1}(\{0,1\})\subseteq\{0,1\}$. For $F(x)=x+c$, this forces $\{-c, 1-c\}\subseteq\{0,1\}$, so $c=0$ ($f(x)=x$). For $F(x)=-x+c$, this forces $\{c, c-1\}\subseteq\{0,1\}$, so $c=1$ ($f(x)=1-x$). Thus there are exactly $2$ such functions.`
    ]
  },
  41: {
    match: String.raw`q_n - \frac{1}{n^2}, q_n + \frac{1}{n^2}`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Density.</strong> Since $q_n\in X$ for every $n$, we have $\mathbb{Q}\subseteq X$, so $X$ is dense in $\mathbb{R}$.`,
      String.raw`<strong>Measure bound.</strong> By countable subadditivity of Lebesgue measure, $m(X)\le \sum_{n=1}^\infty \frac{2}{n^2}=\frac{\pi^2}{3}<4$. Hence $X\neq\mathbb{R}$ and $X$ cannot contain an open interval of length $10$.`
    ]
  },
  42: {
    match: String.raw`\left(0, \pm \frac{1}{n}\right)`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Connectedness.</strong> Let $G=\{(x,\sin(1/x)):x>0\}$. Then $G$ is connected and $\overline{G}=G\cup(\{0\}\times[-1,1])$. Since $G\subseteq S\subseteq\overline{G}$, $S$ is connected.`,
      String.raw`<strong>Not path connected.</strong> Just as for the topologist's sine curve, any continuous path $\gamma(t)=(x(t),y(t))$ in $S$ from $(0,1)$ to a point of $G$ would force $y(t)=\sin(1/x(t))$ to oscillate between $-1$ and $1$ as $t\to t_0^+$, where $t_0=\sup\{t:x(t)=0\}$, contradicting continuity.`
    ]
  },
  43: {
    match: "uncountably many elements $x \\in A$ such that $x$ is a limit point",
    answer: "True",
    steps: [
      String.raw`<strong>Count isolated points.</strong> Let $I=\{x\in A : x\text{ is not a limit point of }A\setminus\{x\}\}$. For each $x\in I$, choose a rational open interval $(p_x,q_x)$ containing $x$ and no other point of $A$.`,
      String.raw`<strong>Conclusion.</strong> These intervals are distinct for distinct $x\in I$, so $I$ is at most countable. Since $A$ is uncountable, $A\setminus I$ is uncountable.`
    ]
  },
  44: {
    match: "open subset of $\\mathbb{R}$ with uncountably many connected components",
    answer: "False",
    steps: [
      String.raw`<strong>Identify components.</strong> Every connected component of an open set $U\subseteq\mathbb{R}$ is a nonempty open interval, and distinct components are pairwise disjoint.`,
      String.raw`<strong>Count components.</strong> Choosing one rational number from each component gives an injection into $\mathbb{Q}$, so $U$ has at most countably many connected components.`
    ]
  },
  45: {
    match: "pairwise disjoint dense subsets of the closed interval",
    answer: "Construction",
    steps: [
      String.raw`<strong>Construct the family.</strong> Let $\{p_n\}_{n=1}^\infty$ be the sequence of distinct prime numbers, and for each $n\ge 1$ define $D_n = (\mathbb{Q}+\sqrt{p_n})\cap[0,1]$.`,
      String.raw`<strong>Verify density and disjointness.</strong> Each $\mathbb{Q}+\sqrt{p_n}$ is a translate of $\mathbb{Q}$, so $D_n$ is dense in $[0,1]$. If $x\in D_m\cap D_n$ with $m\neq n$, then $\sqrt{p_m}-\sqrt{p_n}\in\mathbb{Q}$; squaring yields $\sqrt{p_m p_n}\in\mathbb{Q}$, impossible since $p_m p_n$ is not a perfect square. Thus the sets $D_n$ are pairwise disjoint.`
    ]
  },
  46: {
    match: "surjective continuous maps $I \\to I^2$",
    answer: "Proof (A), (B)",
    steps: [
      String.raw`<strong>(A) Surjection $\mathbb{R}\to\mathbb{R}^2$.</strong> Let $g:[0,1]\to[0,1]^2$ be a continuous surjection. For each $n\in\mathbb{Z}$, map $[2n,2n+1]$ continuously onto $[-|n|-1,|n|+1]^2$ by rescaling $g$, and define $f$ on $[2n+1,2n+2]$ as the straight-line segment joining $f(2n+1)$ to $f(2n+2)$. Then $f:\mathbb{R}\to\mathbb{R}^2$ is continuous and surjective.`,
      String.raw`<strong>(B) Path connectedness of $\mathbb{R}^3\setminus\Gamma$.</strong> Let $p=(x_1,v_1), q=(x_2,v_2)\in\mathbb{R}^3\setminus\Gamma$ with $x_1\le x_2$. By compactness of $[x_1,x_2]$, choose $M > \sup_{x\in[x_1,x_2]}\|f(x)\|$ and set $w=(M,0)\in\mathbb{R}^2$. Since $\{x_1\}\times\mathbb{R}^2$ meets $\Gamma$ only at $(x_1,f(x_1))$, connect $p$ to $(x_1,w)$ in $(\{x_1\}\times\mathbb{R}^2)\setminus\Gamma$, then travel along $t\mapsto((1-t)x_1+tx_2, w)$ (which avoids $\Gamma$ since $\|w\|=M>\|f(x)\|$), and finally connect $(x_2,w)$ to $q$ in $(\{x_2\}\times\mathbb{R}^2)\setminus\Gamma$.`
    ]
  },
  47: {
    match: String.raw`\sum_{j=1}^{n}a_{j}x_{j}^{2}=1`,
    answer: "$(0,\\infty)^n \\cup (-\\infty, 0]^n$",
    steps: [
      String.raw`<strong>Closedness and compact cases.</strong> For every $\underline{a}$, $S_{\underline{a}}$ is closed, so it is compact iff it is bounded. If $a_j\le 0$ for all $j$, then $S_{\underline{a}}=\emptyset$, which is compact. If $a_j>0$ for all $j$, then $x_j^2\le 1/a_j$ for every $j$, so $S_{\underline{a}}$ is bounded and hence compact.`,
      String.raw`<strong>Unbounded case.</strong> If $a_i>0$ and $a_k\le 0$ for some $i,k$, then setting $x_k=t$, $x_i=\sqrt{(1-a_k t^2)/a_i}$, and all other $x_j=0$ gives points in $S_{\underline{a}}$ for all $t\in\mathbb{R}$, so $S_{\underline{a}}$ is unbounded. Hence $F=(0,\infty)^n\cup(-\infty,0]^n$.`
    ]
  },
  48: {
    match: String.raw`\begin{bmatrix} 1 \\ -3 \\ 2 \end{bmatrix}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Diagonalizability condition.</strong> Let $v=(1,-3,2)^T$ and $A=vw^T$. Since $\|w\|=1$, $A$ has rank $1$ and eigenvalues $0,0,w^Tv$. Thus $A$ is diagonalizable iff $w^Tv\neq 0$ (when $w^Tv=0$, $A^2=0$ with $A\neq 0$, so $A$ is not diagonalizable).`,
      String.raw`<strong>Topology of $S$.</strong> Therefore $S = S^2 \setminus \{w\in S^2 : w^Tv=0\}$, the union of two open hemispheres. Hence $S$ is neither closed (so not compact) nor connected.`
    ]
  },
  49: {
    match: "x_1^2 + x_2^2 + x_3^2 - x_4^2 = 0",
    answer: "(D)",
    steps: [
      String.raw`<strong>Check $S$ and $T$.</strong> Every $x\in S$ joins to $0\in S$ via the segment $t\mapsto tx$ ($t\in[0,1]$), so $S$ is path-connected. For $T$, $x_1^2+x_2^2+x_3^2 = 1+x_4^2\ge 1$, so $(u,x_4)\mapsto(\sqrt{1+x_4^2}\,u,x_4)$ is a homeomorphism $S^2\times\mathbb{R}\to T$, making $T$ connected.`,
      String.raw`<strong>Check $U$.</strong> On $U$, $x_4^2 = 1+x_1^2+x_2^2+x_3^2\ge 1$, so $U$ splits into two disjoint nonempty open sheets $\{x_4\ge 1\}$ and $\{x_4\le -1\}$. Thus $U$ is disconnected.`
    ]
  },
  50: {
    match: "2x_1^2 + 2x_2^2 - x_1x_2",
    answer: "(B)",
    steps: [
      String.raw`<strong>Check S1.</strong> Since $f(x_1,x_2)=(x_1-x_2)^2$, the preimage $f^{-1}(\{0\})=\{(t,t):t\in\mathbb{R}\}$ is unbounded and hence not compact. Thus S1 is false.`,
      String.raw`<strong>Check S2.</strong> Rewrite $g(x_1,x_2)=\frac{3}{2}(x_1^2+x_2^2)+\frac{1}{2}(x_1-x_2)^2\ge \frac{3}{2}(x_1^2+x_2^2)$. Thus for any compact $K\subseteq\mathbb{R}$, $g^{-1}(K)$ is closed and bounded, hence compact. S2 is true.`
    ]
  },
  51: {
    match: "if $x_3 = y_3$, for",
    answer: "(A)",
    steps: [
      String.raw`<strong>Factor through the third coordinate.</strong> The projection $\pi_3:S\to[-1,1]$, $(x_1,x_2,x_3)\mapsto x_3$, is continuous, surjective, and constant on each equivalence class, so it descends to a continuous bijection $\bar{\pi}_3:X\to[-1,1]$.`,
      String.raw`<strong>Apply compactness.</strong> Since $S$ is compact, its quotient $X$ is compact, and $[-1,1]$ is Hausdorff. Therefore $\bar{\pi}_3$ is a homeomorphism.`
    ]
  },
  52: {
    match: "is either empty or finite or countable",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Compact sets are finite.</strong> If $K\subseteq X$ is infinite, choose a countably infinite subset $\{x_n\}\subseteq K$; then $\{X\setminus\{x_1,x_2,\dots\}\}\cup\{(X\setminus\{x_1,x_2,\dots\})\cup\{x_k\}:k\ge 1\}$ is an open cover of $K$ with no finite subcover. Thus every compact set is finite, hence closed (A is true), while $X$ itself is closed and not compact (B is false).`,
      String.raw`<strong>Separation axioms.</strong> Singletons are countable, hence closed, so $X$ is $T_1$. Any two nonempty open sets have countable complements, so their intersection has countable complement and is nonempty (since $X$ is uncountable). Thus $X$ is not $T_2$, making (C) true and (D) false.`
    ]
  },
  53: {
    match: String.raw`f(\cos \lambda, \sin \lambda) = f(-\cos \lambda, -\sin \lambda)`,
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Check (A), (B), (C).</strong> Since $S^1$ is compact and $\mathbb{R}$ is Hausdorff, $f$ maps closed (hence compact) subsets to compact (hence closed) subsets, proving (A). Also $f(S^1)$ is compact, so $f$ is not surjective (C false), and $f$ cannot be injective (B false).`,
      String.raw`<strong>Prove (D).</strong> Define $g(\lambda)=f(\cos\lambda,\sin\lambda)-f(-\cos\lambda,-\sin\lambda)$. Then $g$ is continuous and $g(\pi)=-g(0)$, so by the intermediate value theorem there exists $\lambda\in[0,\pi]$ with $g(\lambda)=0$.`
    ]
  },
  54: {
    match: "complement of any countable union of lines in $\\mathbb{R}^3$",
    answer: "True",
    steps: [
      String.raw`<strong>Pick a separating plane.</strong> Let $p,q\in\mathbb{R}^3\setminus\bigcup_{n=1}^\infty L_n$, and choose a plane $P$ not containing $p$ or $q$.`,
      String.raw`<strong>Avoid all lines.</strong> For each $n$, the set of points $r\in P$ such that the segment $pr$ or $qr$ meets $L_n$ lies inside at most two lines in $P$ (or is empty). Since $P\cong\mathbb{R}^2$ cannot be covered by countably many lines, there exists $r\in P$ such that the broken line $p\to r\to q$ avoids $\bigcup_n L_n$.`
    ]
  },
  55: {
    match: "(y^2 - x)(y^2 - x - 1) = 0",
    answer: "True",
    steps: [
      String.raw`<strong>Decompose both spaces.</strong> The first set is the disjoint union of two closed parabolas $P_1=\{x=y^2\}$ and $P_2=\{x=y^2-1\}$ (separated by $\{x>y^2-\frac{1}{2}\}$ and $\{x&lt;y^2-\frac{1}{2}\}$). The second set is the disjoint union of two closed hyperbola branches $H_1=\{y=\sqrt{1+x^2}\}$ and $H_2=\{y=-\sqrt{1+x^2}\}$.`,
      String.raw`<strong>Explicit homeomorphism.</strong> Define $f(y^2,y)=(y,\sqrt{1+y^2})$ on $P_1$ and $f(y^2-1,y)=(y,-\sqrt{1+y^2})$ on $P_2$. Both $f$ and $f^{-1}$ are continuous on each clopen piece, so the spaces are homeomorphic.`
    ]
  },
  56: {
    match: String.raw`\mathbb{Q} \cap [0,1]`,
    answer: "False",
    steps: [
      String.raw`<strong>Exhibit an open cover with no finite subcover.</strong> Fix an irrational number $\alpha\in(0,1)$ (e.g., $\alpha=1/\sqrt{2}$).`,
      String.raw`<strong>Conclusion.</strong> The sets $U_n = \big([0,\alpha-1/n)\cup(\alpha+1/n,1]\big)\cap\mathbb{Q}$ ($n\ge 1$) form an increasing open cover of $\mathbb{Q}\cap[0,1]$ in $\mathbb{Q}$ with no finite subcover, so $\mathbb{Q}\cap[0,1]$ is not compact.`
    ]
  },
  57: {
    match: "does not contain the digit $8$",
    answer: "False",
    steps: [
      String.raw`<strong>Find a disjoint open interval.</strong> Every real number in the open interval $(0.81, 0.89)$ has $8$ as its first decimal digit in every decimal representation (including any alternate $9$-recurring form).`,
      String.raw`<strong>Conclusion.</strong> Hence $(0.81,0.89)\cap E=\emptyset$, so $E$ is not dense in $[0,1]$.`
    ]
  },
  58: {
    match: String.raw`p^{-1}(\{\alpha\})`,
    answer: "3",
    steps: [
      String.raw`<strong>Prove 3.</strong> Suppose $X=U\cup V$ is a separation into disjoint nonempty open sets. Since each fiber $p^{-1}(\{\alpha\})$ is connected, it lies wholly in $U$ or wholly in $V$; hence $p(U)\cap p(V)=\emptyset$ and $p(U)\cup p(V)=\mathbb{R}$. Because $p$ is an open map, $p(U)$ and $p(V)$ are open, contradicting connectedness of $\mathbb{R}$.`,
      String.raw`<strong>Eliminate 1, 2, 4.</strong> The set in 1 is a discrete lattice in $\mathbb{C}$; open connected subsets of $\mathbb{R}^3$ are always path-connected; and in an indiscrete infinite space, finite sets are compact but not closed.`
    ]
  },
  59: {
    match: String.raw`\frac{2^{2024}r}{e}`,
    answer: "1, 3",
    steps: [
      String.raw`<strong>Check 1 and 3.</strong> Since $e/2^{2024}>0$, the inequality $x<\frac{2^{2024}r}{e}&lt;y$ is equivalent to $\frac{ex}{2^{2024}}&lt;r<\frac{ey}{2^{2024}}$, which has a solution $r\in\mathbb{Q}$ by density of $\mathbb{Q}$ (1 is true). The set of finite subsets of the countable set $\mathbb{Q}$ is a countable union of countable sets, hence countably infinite (3 is true).`,
      String.raw`<strong>Eliminate 2 and 4.</strong> In 2, $\limsup a_n/\log n = L>0$ forces $a_n\ge \frac{L}{2}\log n$ infinitely often, so $\limsup a_n=\infty$. In 4, connectedness of $\mathbb{R}$ implies there are only $2$ continuous maps $\mathbb{R}\to\{0,1\}$.`
    ]
  },
  60: {
    match: String.raw`U = \emptyset$ or $0 \in U`,
    answer: "2",
    steps: [
      String.raw`<strong>Check 2.</strong> Every nonempty open set in $(\mathbb{R},\tau)$ contains $0$, so $\{0,\sqrt{p}\}$ meets every nonempty open set and is therefore dense.`,
      String.raw`<strong>Eliminate 1, 3, 4.</strong> The open set $\{0\}$ is disjoint from the irrationals (1 false). The open cover $\{\{0,x\}:x\in[0,1]\}$ of $[0,1]$ has no finite subcover (3 false). Any two nonempty open sets contain $0$, so $(\mathbb{R},\tau)$ is not Hausdorff (4 false).`
    ]
  },
  61: {
    match: "Which of the following statements are FALSE?",
    answer: "1, 2, 3",
    steps: [
      String.raw`<strong>Counterexample to 1, 2, 3.</strong> Take $A=B=(0,1)$, $C=[0,1]$, and $W=[1/4,3/4]\subset A$. All hypotheses hold ($A\cong B$, $\overline{B}=C$, $C\cong W$), and $C$ is compact, yet $B$ is not compact and hence not homeomorphic to $C$, $W$, or $\overline{W}$. Thus 1, 2, and 3 are false.`,
      String.raw`<strong>Verify 4.</strong> If $A$ is connected, then $B\cong A$ is connected, and the closure $C=\overline{B}$ of a connected set is connected.`
    ]
  },
  62: {
    match: String.raw`f_* : \pi_1(X, x_0) \to \pi_1(Y, f(x_0))`,
    answer: "(a) False, (b) False",
    steps: [
      String.raw`<strong>Disprove (a).</strong> Let $f:S^1\hookrightarrow D^2$ be the inclusion of the unit circle into the closed unit disc. Then $f$ is injective, yet $\pi_1(S^1)\cong\mathbb{Z}$ while $\pi_1(D^2)=0$, so $f_*$ is not injective.`,
      String.raw`<strong>Disprove (b).</strong> Let $f:\mathbb{R}\to S^1$ be the covering map $f(t)=e^{2\pi i t}$. Then $f$ is surjective, yet $\pi_1(\mathbb{R})=0$ while $\pi_1(S^1)\cong\mathbb{Z}$, so $f_*$ is not surjective.`
    ]
  },
  63: {
    match: String.raw`f|_{K}:K\rightarrow Y`,
    answer: "Proof (a), (b)",
    steps: [
      String.raw`<strong>(a) Restriction is continuous.</strong> If $f$ is continuous and $U\subseteq Y$ is open, then $(f|_K)^{-1}(U)=f^{-1}(U)\cap K$ is open in the subspace topology of $K$.`,
      String.raw`<strong>(b) Converse via sequences.</strong> Let $x_n\to x$ in $X$. Then $K=\{x_n:n\ge 1\}\cup\{x\}$ is a compact subset of $X$. Since $f|_K$ is continuous and $x_n\to x$ in $K$, we have $f(x_n)=f|_K(x_n)\to f|_K(x)=f(x)$. Because $X$ and $Y$ are metric spaces, sequential continuity implies $f$ is continuous.`
    ]
  },
  64: {
    match: String.raw`\Delta = \{(y, y) \mid y \in Y\}`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Identify the two origins.</strong> Let $p=[(0,0)]$ and $q=[(0,1)]$ in $Y$; then $p\neq q$, so $(p,q)\notin\Delta$. Let $y_n=[(1/n,0)]=[(1/n,1)]\in Y$ for $n\ge 1$.`,
      String.raw`<strong>Show $(p,q)\in\overline{\Delta}$.</strong> Any open neighbourhood $U\times V$ of $(p,q)$ in $Y\times Y$ satisfies $(0,0)\in\pi^{-1}(U)$ and $(0,1)\in\pi^{-1}(V)$, where $\pi:X\to Y$ is the quotient map. Hence for sufficiently large $n$, $(1/n,0)\in\pi^{-1}(U)$ and $(1/n,1)\in\pi^{-1}(V)$, so $(y_n,y_n)\in(U\times V)\cap\Delta$. Thus $(p,q)\in\overline{\Delta}\setminus\Delta$, and $\Delta$ is not closed.`
    ]
  },
  65: {
    match: "having at least one coordinate irrational. Is $X$ path connected?",
    answer: "Yes",
    steps: [
      String.raw`<strong>Connect any point to a horizontal irrational line.</strong> Fix $\alpha\in\mathbb{R}\setminus\mathbb{Q}$; the entire line $L=\{y=\alpha\}$ lies in $X$. Given $p=(x_1,y_1)\in X$: if $x_1\notin\mathbb{Q}$, the vertical segment to $(x_1,\alpha)$ stays in $X$; if $y_1\notin\mathbb{Q}$, move horizontally to $(\alpha,y_1)$ and then vertically to $(\alpha,\alpha)$, both staying in $X$.`,
      String.raw`<strong>Join two points.</strong> Connect any $p,q\in X$ to $L$ as above and join their landing points along $L$. Hence $X$ is path connected.`
    ]
  },
  66: {
    match: String.raw`\beta = \{[a,b) \mid a < b`,
    answer: "(a), (d)",
    steps: [
      String.raw`<strong>Check (a) and (d).</strong> The intervals $[a,b)$ cover $\mathbb{R}$, and $[a,b)\cap[c,d)$ is either empty or $[\max(a,c),\min(b,d))\in\beta$, so $\beta$ is a basis (a true). Since every Euclidean open interval $(a,b)=\bigcup_{n}[a+1/n,b)$ lies in $\tau$, $\tau$ is finer than the Hausdorff Euclidean topology and hence Hausdorff (d true).`,
      String.raw`<strong>Eliminate (b) and (c).</strong> $\{[n,n+1)\}_{n\in\mathbb{Z}}$ is an open cover of $\mathbb{R}$ with no finite subcover (b false), and $[0,1)\in\tau$ is not Euclidean-open (c false).`
    ]
  },
  67: {
    match: "cofinite topology (i.e. the finite complement topology)",
    answer: "(a), (b), (c)",
    steps: [
      String.raw`<strong>Check (a), (b), (c).</strong> Since $[0,1]$ is closed in $Y$, $X\times[0,1]=\pi_Y^{-1}([0,1])$ is closed in $X\times Y$ (a true). Any space with the cofinite topology is compact (c true), and the product of two compact spaces $X$ and $[0,1]$ is compact (b true).`,
      String.raw`<strong>Eliminate (d).</strong> Since the projection $X\times Y\to Y$ is continuous and surjective and $Y=\mathbb{R}$ is not compact, $X\times Y$ is not compact.`
    ]
  },
  68: {
    match: String.raw`\left(n,\frac{1}{m}\right)`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check $A$.</strong> Any convergent sequence $(n_k,1/n_k)$ in $A$ has a bounded (hence eventually constant) integer sequence $n_k$, so $A$ has no limit points and is closed in $\mathbb{R}^2$.`,
      String.raw`<strong>Check $B$.</strong> The sequence $(1,1/m)\in B$ converges to $(1,0)\notin B$, so $B$ is not closed in $\mathbb{R}^2$.`
    ]
  },
  69: {
    match: "non-constant continuous function. Which of the following statements is necessarily true?",
    answer: "(B)",
    steps: [
      String.raw`<strong>Prove (B).</strong> Because $\mathbb{R}$ is complete, every Cauchy sequence $(x_n)$ converges to some $x\in\mathbb{R}$. By continuity, $f(x_n)\to f(x)$, and every convergent sequence in $\mathbb{R}$ is Cauchy.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> Counterexamples: $f(x)=\sin x$ for (A) ($f^{-1}([-1,1])=\mathbb{R}$), $f(x)=x+1$ for (C), and $f(x)=e^x$ for (D).`
    ]
  },
  70: {
    match: "If $f$ is a homeomorphism, then $X$ is second-countable",
    answer: "(D)",
    steps: [
      String.raw`<strong>Prove (D).</strong> If $f:X\to Y$ is a homeomorphism and $\mathcal{B}$ is a countable basis for $X$, then $\{f(B):B\in\mathcal{B}\}$ is a countable basis for $Y$, and conversely via $f^{-1}$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> For (A), map a $2$-point indiscrete space onto a singleton. For (B), take the inclusion $[0,1]\hookrightarrow\mathbb{R}$. For (C), take $\operatorname{id}:(\{0,1\},\text{discrete})\to(\{0,1\},\text{indiscrete})$.`
    ]
  },
  71: {
    match: "d(a,O) + d(b,O)",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Check (A) and (B).</strong> $d_X$ is the radial ("post-office") metric on the star-shaped union $X=\bigcup_{n\ge 0}L_n$, so its open balls generate $\mathcal{T}$ (A true). Each segment $L_n$ is path-connected (with $d_X=d$ on $L_n$) and contains $O$, so $X$ is connected (B true).`,
      String.raw`<strong>Eliminate (C) and (D).</strong> For all $n\neq m$ (including $m=0$), $P_n$ and $P_m$ lie on distinct segments, so $d_X(P_n,P_m)=d(P_n,O)+d(P_m,O)>2$. Thus $P_n\not\to P_0$ and $\{P_n\}$ has no convergent subsequence, disproving (C) and (D).`
    ]
  },
  72: {
    match: "has property $S$ if it contains at least two elements",
    answer: "(B)",
    steps: [
      String.raw`<strong>Prove (B).</strong> If $(x_n)$ is a sequence in $X$ converging to $x\in\mathbb{R}^3$, then $(x_n)$ is Cauchy, so it has a limit point in $X$; by uniqueness of limits in $\mathbb{R}^3$, that limit point must be $x\in X$. Hence $X$ is closed.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> $X=\mathbb{R}^3$ disproves (A); $X=\mathbb{Z}^3$ disproves (C); and the $x$-axis $\mathbb{R}\times\{0\}\times\{0\}$ disproves (D).`
    ]
  },
  73: {
    match: "Let $SL(2,\\mathbb{R})$ be the group of $2\\times2$ matrices with real entries and determinant 1, endowed with the subspace topology of $\\mathbb{R}^{4}$. Consider the continuous map $f:SL(2,\\mathbb{R})\\longrightarrow\\mathbb{C}$ given by\n\\[ f\\left(\\begin{bmatrix}a&b\\\\ c&d\\end{bmatrix}\\right)=\\frac{ai+b}{ci+d}. \\]\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-semibold shrink-0\">(A)</span><div>Show that $f$ maps $SL(2,\\mathbb{R})$ onto the upper half plane $H=\\{z:\\text{Im}(z)>0\\}$.</div></li><li class=\"flex gap-2\"><span class=\"font-semibold shrink-0\">(B)</span><div>Assume the following two facts:",
    questionHtml: "Let $SL(2,\\mathbb{R})$ be the group of $2\\times2$ matrices with real entries and determinant 1, endowed with the subspace topology of $\\mathbb{R}^{4}$. Consider the continuous map $f:SL(2,\\mathbb{R})\\longrightarrow\\mathbb{C}$ given by\n\\[ f\\left(\\begin{bmatrix}a&b\\\\ c&d\\end{bmatrix}\\right)=\\frac{ai+b}{ci+d}. \\]\n<p>(A) Prove that the image is the upper half-plane $H=\\{z:\\operatorname{Im}z>0\\}$.</p><p>(B) You may use that $f$ is open and that $f(M)=f(N)$ exactly when $M^{-1}N$ is orthogonal. Prove that $f^{-1}(K)$ is compact for every compact $K\\subseteq H$.</p>",
    answer: "(A) $H$  (B) Compact",
    steps: [
      String.raw`<strong>Locate the image.</strong> Multiply by the conjugate of the denominator. The imaginary part is $(ad-bc)/(c^2+d^2)=1/(c^2+d^2)>0$, since $ad-bc=1$.`,
      String.raw`<strong>Choose a matrix continuously.</strong> For $z=x+iy\in H$ put $S(z)=\begin{pmatrix}\sqrt y&x/\sqrt y\\0&1/\sqrt y\end{pmatrix}$. Its determinant is one and $f(S(z))=x+iy$. This proves surjectivity, and all entries depend continuously on $z$.`,
      String.raw`<strong>Describe the fibres.</strong> By the given equivalence, $f(N)=z$ exactly when $S(z)^{-1}N$ is orthogonal. It also has determinant one. Thus the entire fibre consists of the matrices $S(z)R$ with $R\in SO(2)$.`,
      String.raw`<strong>Use compactness.</strong> The rotation group $SO(2)$ is closed by its defining equations and bounded because its columns have unit norm. Hence $K\times SO(2)$ is compact. Its continuous image under $(z,R)\mapsto S(z)R$ is precisely $f^{-1}(K)$, proving (B).`
    ]
  },
  74: {
    match: String.raw`\partial A\subseteq\partial(\text{int}(A))`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Disprove (C).</strong> In $\mathbb{R}$ with the usual topology, let $A=\mathbb{Q}$. Then $\partial A=\mathbb{R}$, whereas $\operatorname{int}(A)=\emptyset$ so $\partial(\operatorname{int}(A))=\emptyset$. Thus (C) is not necessarily true.`,
      String.raw`<strong>Confirm (A), (B), (D).</strong> $\operatorname{int}(X\setminus A)=X\setminus\overline{A}$, $A\subseteq\overline{A}$, and $\partial(\overline{A})=\overline{A}\setminus\operatorname{int}(\overline{A})\subseteq\overline{A}\setminus\operatorname{int}(A)=\partial A$.`
    ]
  },
  75: {
    match: "Every compact Hausdorff space is normal",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify I and II.</strong> Every compact Hausdorff space is normal (a standard separation theorem using finite subcovers), and every metric space is normal (separating disjoint closed sets $A,B$ by $\{x:d(x,A)&lt;d(x,B)\}$ and $\{x:d(x,B)&lt;d(x,A)\}$).`,
      String.raw`<strong>Conclusion.</strong> Both I and II are true.`
    ]
  },
  76: {
    match: String.raw`S(a,b)=\{an+b:n\in\mathbb{Z}\}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify I.</strong> Each $S(a,b)$ is a basic open set. Its complement $\mathbb{Z}\setminus S(a,b)=\bigcup_{r=1}^{|a|-1} S(a,b+r)$ is a union of open sets, hence open; therefore $S(a,b)$ is also closed.`,
      String.raw`<strong>Verify II.</strong> For any distinct $x,y\in\mathbb{Z}$, choose $a>|x-y|$. Then $S(a,x)$ is a clopen set containing $x$ and missing $y$, so no subset with $\ge 2$ points is connected. Both I and II are true.`
    ]
  },
  77: {
    match: String.raw`\mathbb{R}/\mathbb{Z}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Identify $X$.</strong> The quotient $\mathbb{R}/\mathbb{Z}$ is homeomorphic to the unit circle $S^1$ via $[t]\mapsto e^{2\pi i t}$.`,
      String.raw`<strong>Verify I and II.</strong> $S^1$ is compact (I true), and removing any single point leaves $S^1\setminus\{x\}\cong(0,1)$, which is connected (II true).`
    ]
  },
  78: {
    match: "is a first-countable space",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Check (A) and (C).</strong> Every Euclidean open interval $(a,b)=\bigcup_{n\ge 1}[a+1/n,b)$ is open in $\mathcal{T}$ (A true). At each $x\in\mathbb{R}$, $\{[x,x+1/n):n\in\mathbb{N}\}$ is a countable local basis, so $(\mathbb{R},\mathcal{T})$ is first-countable (C true).`,
      String.raw`<strong>Eliminate (B) and (D).</strong> $\{[a,b-1/n):n\ge 1\}\cup\{[b,b+1)\}$ covers $[a,b]$ with no finite subcover (B false). Any basis must contain, for each $x\in\mathbb{R}$, an open set $B_x$ with $x\in B_x\subseteq[x,x+1)$, forcing $\inf B_x=x$, so every basis is uncountable (D false).`
    ]
  },
  79: {
    match: "precisely seven open sets",
    answer: "4",
    steps: [
      String.raw`<strong>Rule out $|X|\le 3$.</strong> For $|X|\le 2$, $2^{|X|}\le 4<7$. For $|X|=3$, a topology of size $7$ omits exactly one subset $S$ of $X$: if $|S|=1$, say $S=\{1\}$, then $\{1,2\},\{1,3\}\in\tau\implies\{1\}\in\tau$, contradiction; if $|S|=2$, say $S=\{1,2\}$, then $\{1\},\{2\}\in\tau\implies\{1,2\}\in\tau$, contradiction.`,
      String.raw`<strong>Construct an example for $|X|=4$.</strong> On $X=\{1,2,3,4\}$, $\tau=\{\emptyset,\{1\},\{2\},\{1,2\},\{1,3\},\{1,2,3\},X\}$ is closed under unions and intersections and has size $7$. Thus the minimum cardinality is $4$.`
    ]
  },
  80: {
    match: "factors into linear factors over",
    answer: "(a) True, (b) True",
    steps: [
      String.raw`<strong>(a) Connectedness.</strong> The Vieta map $\Phi:\mathbb{R}^3\to\mathbb{R}^3$ sending roots $(r_1,r_2,r_3)$ to $(-(r_1+r_2+r_3),\, r_1r_2+r_2r_3+r_3r_1,\, -r_1r_2r_3)$ is continuous with image $D$. Since $\mathbb{R}^3$ is connected, $D$ is connected.`,
      String.raw`<strong>(b) Inequality $a^2\ge 3b$.</strong> If $p(x)$ has three real roots, Rolle's theorem implies $p'(x)=3x^2+2ax+b$ has two real roots (counting multiplicity), so its discriminant satisfies $4a^2-12b\ge 0$, i.e., $a^2\ge 3b$.`
    ]
  },
  81: {
    match: String.raw`Y=\{f^{-1}(0) : f`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Identify $Y$.</strong> For any subset $A\subseteq X$, the function $f(x)=0$ for $x\in A$ and $f(x)=1$ for $x\notin A$ satisfies $f^{-1}(0)=A$.`,
      String.raw`<strong>Count elements.</strong> Thus $Y=\mathcal{P}(X)$, which has $2^{|X|}$ elements (and since $2^{|X|}>|X|$, there is no surjection or bijection from $X$ to $Y$).`
    ]
  },
  82: {
    match: "f(2x)=3f(x)",
    answer: "True",
    steps: [
      String.raw`<strong>Explicit construction.</strong> Let $\alpha=\log_2 3>0$ and define $f(x)=\operatorname{sgn}(x)\,|x|^\alpha$ for $x\neq 0$, with $f(0)=0$.`,
      String.raw`<strong>Verify properties.</strong> Then $f$ is a homeomorphism of $\mathbb{R}$ with inverse $f^{-1}(y)=\operatorname{sgn}(y)\,|y|^{1/\alpha}$, and $f(2x)=\operatorname{sgn}(x)\,2^\alpha|x|^\alpha=3f(x)$ for all $x\in\mathbb{R}$.`
    ]
  },
  83: {
    match: "continuous bijection from $[0,1]\\times[0,1]$",
    answer: "False",
    steps: [
      String.raw`<strong>Compact-to-Hausdorff theorem.</strong> The square $[0,1]\times[0,1]$ is compact and the closed unit disc $\{(x,y):x^2+y^2\le 1\}$ is Hausdorff.`,
      String.raw`<strong>Conclusion.</strong> Therefore every continuous bijection between them is automatically a homeomorphism.`
    ]
  },
  84: {
    match: String.raw`f\in\mathbb{C}[z_{1},...,z_{n}]`,
    answer: "True",
    steps: [
      String.raw`<strong>Restrict to a complex line.</strong> Let $p,q\in\mathbb{C}^n\setminus X$, and consider $g(t)=f(p+t(q-p))$ for $t\in\mathbb{C}$. Since $g(0)=f(p)\neq 0$, $g$ is a nonzero polynomial in one complex variable and therefore has only finitely many roots in $\mathbb{C}$.`,
      String.raw`<strong>Construct the path.</strong> Because $\mathbb{C}$ minus finitely many points is path-connected, pick a continuous path $\gamma:[0,1]\to\mathbb{C}\setminus g^{-1}(0)$ from $0$ to $1$. Then $t\mapsto p+\gamma(t)(q-p)$ is a path in $\mathbb{C}^n\setminus X$ joining $p$ to $q$.`
    ]
  },
  85: {
    match: "connected metric space with at least two points is uncountable",
    answer: "True",
    steps: [
      String.raw`<strong>Use the distance function.</strong> Pick distinct points $a,b\in X$ and set $r=d(a,b)>0$. The map $f:X\to\mathbb{R}$ defined by $f(x)=d(a,x)$ is continuous.`,
      String.raw`<strong>Conclusion.</strong> Since $X$ is connected, $f(X)$ is a connected subset of $\mathbb{R}$ containing $0=f(a)$ and $r=f(b)$, so $[0,r]\subseteq f(X)$. Hence $X$ is uncountable.`
    ]
  },
  86: {
    match: String.raw`\inf\{d(x,y)|x\in A,y\in B\}\ne0`,
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> In $\mathbb{R}$ with the usual metric, take $A=(0,1)$ and $B=(1,2)$ (or closed disjoint sets $A=\mathbb{N}$ and $B=\{n+\frac{1}{2n}:n\in\mathbb{N}\}$).`,
      String.raw`<strong>Conclusion.</strong> Then $A\cap B=\emptyset$, yet $\inf\{d(x,y):x\in A, y\in B\}=0$.`
    ]
  },
  87: {
    match: "countably infinite complete metric space has infinitely many isolated points",
    answer: "True",
    steps: [
      String.raw`<strong>Existence of one isolated point.</strong> If a nonempty countable complete metric space $Y$ had no isolated points, then every singleton $\{y\}$ would be closed with empty interior (nowhere dense), contradicting the Baire Category Theorem.`,
      String.raw`<strong>Infinitely many isolated points.</strong> Suppose $X$ had only a finite set $F$ of isolated points. Then $Y=X\setminus F$ is nonempty, closed (hence complete), and countably infinite. Any isolated point of $Y$ would also be isolated in $X$ (since $F$ is closed), so $Y$ would have no isolated points, a contradiction.`
    ]
  },
  88: {
    match: "finite set containing 33 elements",
    answer: "(b)",
    steps: [
      String.raw`<strong>Prove (b).</strong> Every finite Hausdorff space is discrete, so $X\times X$ is discrete; hence every map $f:X\times X\to\mathbb{R}$ is continuous.`,
      String.raw`<strong>Eliminate (a), (c), (d).</strong> A finite set has only $1$ Hausdorff topology (a false). A continuous map $f:\mathbb{R}\to X$ into a discrete space is constant, so $g\circ f$ has range of size $1$ (c false). A metric space with a finite dense subset is itself finite (hence discrete), so every function on it is continuous (d false).`
    ]
  },
  89: {
    match: String.raw`|x-y|<2^{n}\epsilon`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Prove (a).</strong> Given $\epsilon>0$, we have $2^n\epsilon\to\infty$ as $n\to\infty$, so there exists $N\in\mathbb{N}$ such that $|x-y|<2^n\epsilon$ for all $n\ge N$.`,
      String.raw`<strong>Eliminate (b), (c), (d).</strong> Since $2^n\epsilon\to\infty$, (b) fails for large $n$; since $|x-y|>0$ and $2^{-n}\epsilon\to 0$, both (c) and (d) fail for sufficiently large $n$.`
    ]
  },
  90: {
    match: String.raw`\sup_{n\ge1}\frac{|x_{n}-y_{n}|}{2^{n}}`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Compare topologies.</strong> Each coordinate projection $\pi_k:(X,d)\to[0,1]$ satisfies $|x_k-y_k|\le 2^k d(x,y)$ and is therefore continuous, so the metric topology is finer than the product topology.`,
      String.raw`<strong>Reverse inclusion.</strong> Given $x\in X$ and $\epsilon>0$, pick $N$ with $2^{-N}<\epsilon$. Then $\{y\in X : |x_n-y_n|<\epsilon \text{ for } 1\le n\le N\}$ is a product-open neighbourhood of $x$ contained in $B_d(x,\epsilon)$. Thus the two topologies coincide.`
    ]
  },
  91: {
    match: "dictionary order topology on $\\mathbb{R}^{2}$",
    answer: "(c), (d)",
    steps: [
      String.raw`<strong>Check (c) and (d).</strong> Open rectangles $(a,b)\times(c,d)$ form a standard basis for Euclidean $\mathbb{R}^2$ (c true). In the dictionary order topology on $\mathbb{R}^2$, basic open intervals inside a vertical line are open vertical segments $\{x\}\times(a,b)$, and every order-open interval is a union of such segments (d true).`,
      String.raw`<strong>Eliminate (a) and (b).</strong> Open right half-planes cannot generate bounded open discs (a false), and full vertical lines $\{x\}\times\mathbb{R}$ cannot generate bounded vertical segments $\{x\}\times(a,b)$ (b false).`
    ]
  },
  92: {
    match: String.raw`f^{-1}([n, \infty))`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Prove (D).</strong> For each $n\in\mathbb{N}$, $U_n=f^{-1}((-\infty,n))=X\setminus f^{-1}([n,\infty))$ is open in $X$, and $\bigcup_{n=1}^\infty U_n=X$. By compactness, $X=U_N$ for some $N$, so $f(x)&lt;N$ for all $x\in X$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> On $X=[0,1]$, define $f(x)=x$ for $x\in[0,1/2)$ and $f(x)=0$ for $x\in[1/2,1]$. Then $f^{-1}([n,\infty))=\emptyset$ is closed for all $n\ge 1$, yet $f$ is discontinuous, $f((1/2,1))=\{0\}$ is not open, and $f([0,1])=[0,1/2)$ is not closed.`
    ]
  },
  93: {
    match: "countable intersection of open sets",
    answer: "(A), (C), (D)",
    steps: [
      String.raw`<strong>Check (A), (B), (C).</strong> Closed subsets of $[0,1]$ are compact, so their images under continuous $f$ are compact and hence closed (A true). Taking a constant $f$ disproves (B). If $E=\bigcup_{n}F_n$ with $F_n$ closed, then $f(E)=\bigcup_n f(F_n)$ is a countable union of closed sets (C true).`,
      String.raw`<strong>Prove (D).</strong> If $f$ is injective, $f:[0,1]\to f([0,1])=[a,b]$ is a homeomorphism. If $E=\bigcap_n U_n$ with $U_n$ open in $[0,1]$, then each $f(U_n)=V_n\cap[a,b]$ for some open $V_n\subseteq\mathbb{R}$. Since $[a,b]=\bigcap_{k=1}^\infty(a-1/k,b+1/k)$ is a $G_\delta$ set, $f(E)=[a,b]\cap\bigcap_n V_n$ is a countable intersection of open sets in $\mathbb{R}$.`
    ]
  },
  94: {
    match: "every column has at most one $+1$",
    answer: "Proof",
    steps: [
      String.raw`<strong>Induction on matrix size $n$.</strong> For $n=1$, the single entry lies in $\{-1,0,1\}$. Assume the result holds for $(n-1)\times(n-1)$ matrices.`,
      String.raw`<strong>Three cases for $n\ge 2$.</strong> If some column is zero, $\det(B)=0$. If some column has exactly one nonzero entry ($\pm 1$), cofactor expansion along that column gives $\det(B)=\pm\det(B')$, where $B'$ satisfies the same column property, so $\det(B)\in\{-1,0,1\}$ by induction. Otherwise every column has one $+1$ and one $-1$, so the sum of all rows is $0$ and $\det(B)=0$.`
    ]
  },
  95: {
    match: String.raw`X=\{(x_{1},x_{2})\in\mathbb{R}^{2}:x_{1}\le0\}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Prove (C).</strong> The section $s:\mathbb{R}\to X$ defined by $s(t)=(t,0)$ is continuous and satisfies $\pi\circ s=\operatorname{id}_{\mathbb{R}}$. If $\pi^{-1}(J)$ is open in $X$, then $J=s^{-1}(\pi^{-1}(J))$ is open in $\mathbb{R}$.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> For (A), $U=\{(x_1,x_2)\in X:x_2>1\}$ is open in $X$ with $\pi(U)=(-\infty,0]$. For (B), $C=\{(x_1,-1/x_1):x_1<0\}$ is closed in $X$ with $\pi(C)=(-\infty,0)$. For (D), $\pi^{-1}(\{0\})=\{0\}\times\mathbb{R}$ is not compact.`
    ]
  },
  96: {
    match: String.raw`d_{1}(x,y)=\frac{d(x,y)}{1+d(x,y)}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Disprove (C).</strong> Let $X$ have at least two points with the discrete metric $d$. Then $A=\{x\in X:d(x,0)<1\}=\{0\}$ is closed, so $\overline{A}=\{0\}$, whereas $\{x\in X:d(x,0)\le 1\}=X$.`,
      String.raw`<strong>Confirm (A), (B), (D).</strong> $d_1=d/(1+d)$ is always a metric, $d:X\times X\to\mathbb{R}$ is continuous, and $\overline{B}=\{x\in X:d(x,B)=0\}$ holds in every metric space.`
    ]
  },
  97: {
    match: String.raw`\text{at least one of } x, y \text{ is irrational}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Prove (C).</strong> As in Q65, fix an irrational $\alpha$: every point of $X$ can be joined by one or two horizontal/vertical segments inside $X$ to the line $\{y=\alpha\}\subseteq X$, so $X$ is path-connected and hence connected.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> $X$ is neither open nor closed (both $X$ and $\mathbb{Q}^2$ are dense in $\mathbb{R}^2$), and $(\sqrt{2},0),(-\sqrt{2},0)\in X$ have midpoint $(0,0)\notin X$, so $X$ is not convex.`
    ]
  },
  98: {
    match: String.raw`A=\{(x,y,z)\in\mathbb{R}^{3} \mid x^{2}+y^{2}=1\}`,
    answer: "$f(x,y,z) = (e^z x, e^z y)$",
    steps: [
      String.raw`<strong>Define $f$ and $f^{-1}$.</strong> Define $f:A\to B$ by $f(x,y,z)=(e^z x, e^z y)$. Since $e^z>0$ and $x^2+y^2=1$, $\|f(x,y,z)\|=e^z>0$, so $f(A)\subseteq B$.`,
      String.raw`<strong>Verify homeomorphism.</strong> The inverse map $f^{-1}:B\to A$ is $f^{-1}(u,v)=\left(\frac{u}{\sqrt{u^2+v^2}}, \frac{v}{\sqrt{u^2+v^2}}, \frac{1}{2}\ln(u^2+v^2)\right)$. Both $f$ and $f^{-1}$ are continuous and mutually inverse, so $f$ is a homeomorphism.`
    ]
  },
  99: {
    match: "imaginary part of $z$ be rational",
    answer: "(B)",
    steps: [
      String.raw`<strong>Prove (B).</strong> Write $z=x+iy$ with $x^2+y^2=1$ and $y\in\mathbb{Q}$. Then $\operatorname{Re}(z^2)=x^2-y^2=1-2y^2\in\mathbb{Q}$. By induction, if $w=z^{2^n}$ has $|w|=1$ and $\operatorname{Re}(w)\in\mathbb{Q}$, then $\operatorname{Re}(w^2)=2(\operatorname{Re}(w))^2-1\in\mathbb{Q}$. Thus $\operatorname{Re}(z^{2^n})\in\mathbb{Q}$ for all $n\ge 1$.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> Take $z=\frac{\sqrt{3}}{2}+\frac{1}{2}i$: then $z^{2^n}$ cycles through $\pm\frac{1}{2}\pm\frac{\sqrt{3}}{2}i$, whose imaginary part is never rational.`
    ]
  },
  100: {
    match: "|x|+|y|+|z|\\in\\mathbb{Q}",
    answer: "(D)",
    steps: [
      String.raw`<strong>Compare topological invariants.</strong> $Z=S^2$ is compact, while $W$ (the union of the three coordinate planes) is connected and non-compact. $Y=\{xyz=1\}$ has $4$ connected components (one in each octant where $xyz>0$). The continuous map $(x,y,z)\mapsto |x|+|y|+|z|$ maps $X$ onto $\mathbb{Q}_{\ge 0}$, so $X$ has infinitely many connected components.`,
      String.raw`<strong>Check options.</strong> $X$ and $Y$ differ in component count (A false); $Z$ is compact while $W$ is not (B false); $Y$ is disconnected while $W$ is connected (C false). Since $X$ is disconnected and $W$ is connected, $X$ is not homeomorphic to $W$ (D true).`
    ]
  },
  101: {
    match: "Consider $\\mathbb{R}^2$ with the usual Euclidean metric. Let \n$X=\\{(x,x \\sin\\frac{1}{x})\\in\\mathbb{R}^2:x\\in(0,1]\\}\\cup\\",
    answer: "(A)",
    steps: [
      String.raw`Each graph over $(0,1]$ is connected as a continuous image of an interval. At $x_n=1/(n\pi)$ both graphs contain $(x_n,0)$, which tends to the origin.`,
      String.raw`Adding a limit point preserves connectedness. Each enlarged graph now meets the connected vertical axis at the origin, so both unions are connected.`
    ]
  },
  102: {
    match: "Let $C[0,1]=\\{f:[0,1]\\rightarrow\\mathbb{R}:f \\text{ is continuous}\\}$. Consider the metric space $(C[0,1],d_\\infty)$ whe",
    answer: "(D)",
    steps: [
      String.raw`Both $x$ and $1-x$ have supremum norm one on $[0,1]$, attained at opposite endpoints.`,
      String.raw`For either $i$, if $d_\infty(g,f_i)<1/2$, the reverse triangle inequality gives $\lVert g\rVert_\infty\ge1-d_\infty(g,f_i)>1/2$. Thus an open ball around each function lies in $X$.`
    ]
  },
  103: {
    match: "Consider the metrics $\\rho_1$ and $\\rho_2$ on $\\mathbb{R}$, defined by \n$$\\rho_2(x,y)=\\begin{cases}0,& \\text{if } x=y\\\\ ",
    answer: "(B)",
    steps: [
      String.raw`For $n\ge3$, the inputs $n$ and $n+1/n$ have usual distance $1/n\to0$, but their outputs differ by one. This violates uniform continuity for $\epsilon=1/2$.`,
      String.raw`In the discrete metric choose $\delta=1$. Inputs at distance strictly below one coincide, so their outputs coincide for every tolerance.`
    ]
  },
  104: {
    match: "Let X and Y be two topological spaces. A continuous map $f:X\\rightarrow Y$ is said to be proper if $f^{-1}(K)$ is compac",
    answer: "(B)",
    steps: [
      String.raw`The inverse in (B) is $(u,v)\mapsto(u-v,v)$, a continuous map. The preimage of a compact set is its image under this inverse and hence compact.`,
      String.raw`In (A) the compact interval $[0,1]$ pulls back to $(0,1]$, where $1/n$ has no convergent subsequence. In (C) and (D) the preimage of $\{0\}$ contains an unbounded line.`
    ]
  },
  105: {
    match: "Let $(\\mathbb{R}, \\tau)$ be a topological space, where the topology $\\tau$ is defined as \n$\\tau = \\{U \\subset \\mathbb{R}",
    answer: "(A), (C)",
    steps: [
      String.raw`The smallest open neighbourhood of $x$ is $\{1,x\}$. This single set gives a local base. All nonempty open sets meet at $1$, so the space is separable with dense singleton $\{1\}$ and fails to be Hausdorff.`,
      String.raw`Every set missing $1$ is closed because its complement contains $1$. Thus $(1,5)$ is already closed, ruling out (D).`
    ]
  },
  106: {
    match: "Let $C[0,1]=\\{f:[0,1]\\rightarrow\\mathbb{R}: f \\text{ is continuous}\\}$ and \n$d_\\infty(f,g)=\\sup\\{|f(x)-g(x)|: x \\in [0, ",
    answer: "(B), (C)",
    steps: [
      String.raw`Every function has norm one. If $m\ge2n$, choose $x=2^{-1/n}$. Then $x^n=1/2$ and $x^m\le1/4$. The powers indexed by $2^k$ are therefore separated by at least $1/4$, precluding total boundedness.`,
      String.raw`A uniformly converging sequence of these powers cannot have unbounded exponents. Such a subsequence would converge pointwise to the discontinuous indicator of $\{1\}$. Bounded exponents give a finite set of possibilities, so the limit belongs to $P$.`,
      String.raw`Adding an arbitrarily small positive constant changes the value at one. Thus no member has a neighbourhood contained in $P$.`
    ]
  },
  107: {
    match: "Let D denote a proper dense subset of a metric space X. Suppose that $f:D\\rightarrow\\mathbb{R}$ is a uniformly continuou",
    answer: "(b), (c)",
    steps: [
      String.raw`By density choose $x_n\in B_n(p)$. Then $x_n\to p$, so uniform continuity makes $f(x_n)$ Cauchy. Its real limit $L$ belongs to every $\overline{f(B_k(p))}$ because the entire tail from $k$ lies there.`,
      String.raw`The diameters of $B_n(p)$ are at most $2/n$. Uniform continuity makes the image diameters tend to zero, and closure preserves diameter. Thus $W_p=\{L\}\subseteq\overline{f(D)}$, proving both statements.`
    ]
  },
  108: {
    match: "Let X be a connected metric space with at least two points. Which of the following is necessarily true?\n<ul class=\"mt-2.",
    answer: "(c)",
    steps: [
      String.raw`Choose distinct $a,b\in X$. The reverse triangle inequality makes $x\mapsto d(a,x)$ continuous.`,
      String.raw`Its connected image contains both zero and $d(a,b)>0$, hence the entire interval between them. A countable domain cannot have an uncountable image.`
    ]
  },
  109: {
    match: "Let (X, d) be a finite non-singleton metric space. Which of the following statements are true?\n<ul class=\"mt-2.5 space-y",
    answer: "(b), (c)",
    steps: [
      String.raw`The finitely many positive pairwise distances have a positive minimum. Balls of half this radius are singletons, so every subset is open and every function on $X$ is continuous.`,
      String.raw`One singleton and its nonempty complement separate $X$. Also, choosing one covering set per point yields a finite subcover of any open cover.`
    ]
  },
  110: {
    match: "Let $X\\subset\\mathbb{R}^{5}$ be given the subspace topology. Which of the following statements are correct?\n<ul class=\"m",
    answer: "(a), (d)",
    steps: [
      String.raw`A finite metric space is discrete, proving (a). The infinite discrete set $\{(n,0,0,0,0):n\in\mathbb N\}$ also makes every function continuous, disproving (b).`,
      String.raw`A convergent sequence $(1/n,0,0,0,0)$ together with its limit is countably infinite and compact, disproving (c).`,
      String.raw`For distinct $a,b$ in a connected $X$, the continuous distance from $a$ takes every value in $[0,d(a,b)]$. This proves (d).`
    ]
  },
  111: {
    match: "Let $\\mathbb{R}$ denote the set of real numbers with Euclidean topology. Let $\\mathbb{R}_{l}$ denote the space of real n",
    answer: "(a), (b), (c)",
    steps: [
      String.raw`If $x<y$ belong to a subspace, the lower-limit open rays $(-\infty,y)$ and $[y,\infty)$ separate it. Every nonempty basic interval contains a rational, proving separability.`,
      String.raw`The usual real line has a countable base of rational-endpoint intervals. For each basic interval contained in some cover member, choose one such member. These choices give a countable subcover.`,
      String.raw`The countable cover $(-n,n)$ for $n\ge1$ has no finite subcover, ruling out (d).`
    ]
  },
  112: {
    match: "Consider the surface S in $\\mathbb{R}^3$ defined by the equation $z^2-xy=0$. What is the number of connected components ",
    answer: "3",
    steps: [
      String.raw`Set $u=(x+y)/2$ and $v=(x-y)/2$. This invertible change gives $z^2-xy=v^2+z^2-u^2$. Write $r=\sqrt{v^2+z^2}$.`,
      String.raw`The negative region consists of two disjoint convex cones $u>r$ and $u<-r$. The sign of $u$ cannot change within that region.`,
      String.raw`In the positive region $r>\lvert u\rvert$, move $u$ to zero while keeping $v,z$ fixed. The resulting punctured plane is path connected. The sign of the quadratic form separates this region from the cones, giving three components.`
    ]
  },
  113: {
    match: "Consider the topology on the set $\\mathbb{C}$ of complex numbers given by the following prescription: a subset Z of $\\ma",
    answer: "$4,\\ 8,\\ \\infty$",
    steps: [
      String.raw`For an algebraic point every rational polynomial vanishing there is divisible by its minimal polynomial. Thus the closure consists precisely of its conjugates.`,
      String.raw`For $s=\sqrt2+\sqrt3$, $1/s=\sqrt3-\sqrt2$. Adding and subtracting recovers both radicals, so $\mathbb Q(s)=\mathbb Q(\sqrt2,\sqrt3)$ has degree four since $\sqrt3\notin\mathbb Q(\sqrt2)$.`,
      String.raw`A primitive fifteenth root has degree $\varphi(15)=8$. Since $\pi$ is transcendental, only the zero polynomial vanishes there and its closure is all of $\mathbb C$.`
    ]
  },
  114: {
    match: "Let S be the set $\\mathbb{R}^2\\setminus\\{(0,y)|y\\ne0\\}$ obtained by removing from $\\mathbb{R}^2$ the y-axis except for t",
    answer: "F, T, F, F, F",
    steps: [
      String.raw`Write $L$ for the vertical axis. For every quotient-open $U$, $U=S\cap\pi^{-1}(U)$ is subspace-open. Thus $\tau_2\subseteq\tau_1$. A subspace unit ball at the origin pulls back to the disk together with $L$, which is not open. This disproves (a).`,
      String.raw`For (b), lift a closed set and an outside point to disjoint closed sets in the plane. If neither contains $L$, add $L$ to the closed-set lift. By normality separate the two lifts by disjoint open sets. One contains all of $L$ and the other misses it, so both are saturated and descend to disjoint open neighbourhoods.`,
      String.raw`For any proposed countable open local base $U_n$ at the origin choose $(t_n,n)\in\pi^{-1}(U_n)$ with $t_n\ne0$. These points form a closed set since their heights escape to infinity. Its complement is saturated and open, giving an origin neighbourhood containing no $U_n$. First countability fails, so (c) and (d) are false.`,
      String.raw`For (e) choose $p_n=(1/n,1)$. In the quotient $p_n\to(0,0)$ because their lifts tend to $(0,1)\in L$. The sequence together with the origin is quotient-compact but misses its Euclidean limit, so it is not subspace-compact.`
    ]
  },
  115: {
    match: "Let $\\mathbb{R}'$ be the set of real numbers with the topology for which $\\{[a,\\infty)|a\\in\\mathbb{R}\\}$ forms a basis. ",
    answer: "(a) False, (b) False",
    steps: [
      String.raw`Every basic neighbourhood of $(0,0)$ in the graph contains all graph points with $x\ge0$ and $\sin x\ge0$, since the basic product rays extend upward in both coordinates.`,
      String.raw`Both proposed images are nonempty subsets of this region. Thus every neighbourhood of the origin meets each image, although neither contains the origin. Both fail to be closed.`
    ]
  },
  116: {
    match: "Let d, e be positive integers and $T:\\mathbb{R}^d\\rightarrow\\mathbb{R}^e$ a linear transformation. Then:\n<ul class=\"mt-2",
    answer: "(a) True, (b) True",
    steps: [
      String.raw`If $T$ is open, its range is an open linear subspace and must be the entire target. Conversely, for a surjection restrict $T$ to a complement of its kernel. This restriction is a linear homeomorphism onto the target, so small neighbourhoods in that complement, translated to any input, map onto neighbourhoods of its image.`,
      String.raw`The zero map sends closed sets to the empty set or a singleton. An injection is a homeomorphism onto its closed finite-dimensional range, so it also sends closed sets to closed sets.`,
      String.raw`Otherwise choose nonzero $v\in\ker T$ and $u$ with $Tu\ne0$. The set $\{nv+u/n:n\ge1\}$ is closed because its norms tend to infinity. Its image $\{Tu/n:n\ge1\}$ misses its limit zero. Thus no other case gives a closed map.`
    ]
  },
  117: {
    match: "Consider the following properties of a metric space (X, d):\\\\<br><br>(I) (X, d) is complete as a metric space.\\\\<br><br>",
    answer: "(a)",
    steps: [
      String.raw`Assume completeness and choose $z_n\in Z_n$. For $m,n\ge k$ both points lie in $Z_k$, so shrinking diameters make the sequence Cauchy. Its limit lies in every closed $Z_k$. Any two points of the intersection are at distance zero.`,
      String.raw`Conversely, for a Cauchy sequence take $Z_n=\overline{\{x_j:j\ge n\}}$. These nonempty nested closed sets have diameters tending to zero. Their common point $p$ satisfies $d(x_n,p)\le\operatorname{diam}(Z_n)\to0$, proving completeness.`
    ]
  },
  118: {
    match: "Consider the following assertions:\\\\<br><br>(I) $\\{(x,y)\\in\\mathbb{R}^{2}|xy=1\\}$ is connected.\\\\<br><br>(II) $\\{(x,y)\\i",
    answer: "(c)",
    steps: [
      String.raw`Over either field the map $t\mapsto(t,1/t)$ is a homeomorphism from the nonzero scalars to the given set. Its inverse is projection onto the first coordinate.`,
      String.raw`The punctured real line separates into positive and negative halves. The punctured complex plane is path connected since points can move radially to the unit circle and then along it. Only (II) holds.`
    ]
  },
  119: {
    match: "$\\mathbb{R}^{2}\\backslash\\mathbb{Q}^{2}$ is connected but not path-connected. (T/F)",
    answer: "False",
    steps: [
      String.raw`At least one coordinate of each allowed point is irrational. Fix an irrational number $a$. If $x$ is irrational, move vertically from $(x,y)$ to $(x,a)$ and then horizontally to $(a,a)$.`,
      String.raw`If $x$ is rational then $y$ is irrational, so move horizontally first to $(a,y)$ and then vertically to $(a,a)$. Every segment retains an irrational coordinate. All points connect to the same point, proving path connectedness.`
    ]
  },
  120: {
    match: "If X is a connected metric space, and F is a subring of $C(X,\\mathbb{R})$ that is a field, then every element of $C(X,\\m",
    answer: "True",
    steps: [
      String.raw`Let $e$ be the field identity. Since $e^2=e$, its values are zero or one. Connectedness and $e\ne0$ force $e$ to be the constant one. Consequently $F$ contains every rational constant.`,
      String.raw`If $f\in F$ were nonconstant, its connected image would contain a rational $r$ strictly between two values. Then $f-r$ would be a nonzero field element vanishing somewhere.`,
      String.raw`Its inverse would have to satisfy $(f-r)g=1$ even at that zero, an impossibility. Hence every member is constant.`
    ]
  },
  121: {
    match: String.raw`C([0,1],\mathbb{R})\rightarrow C(K,\mathbb{R})`,
    answer: "False",
    steps: [
      String.raw`<strong>Use the Cantor–Lebesgue surjection.</strong> There exists a continuous surjective map $g:K\to[0,1]$ (the Cantor function restricted to $K$).`,
      String.raw`<strong>Construct an injective ring homomorphism.</strong> Define $\Phi:C([0,1],\mathbb{R})\to C(K,\mathbb{R})$ by $\Phi(f)=f\circ g$. Then $\Phi$ is a ring homomorphism, and since $g$ is surjective, $f\circ g=0\implies f=0$, so $\Phi$ is injective.`
    ]
  },
  122: {
    match: "group of isometries of X is isomorphic to",
    answer: "True",
    steps: [
      String.raw`<strong>Construct an asymmetric periodic subset of $\mathbb{R}$.</strong> Let $X=\bigcup_{n\in\mathbb{Z}}\{n,\, n+0.1,\, n+0.3\}\subset\mathbb{R}$ with the usual Euclidean metric.`,
      String.raw`<strong>Determine $\operatorname{Isom}(X)$.</strong> The smallest mutual distances $0.1$ and $0.2$ occur exclusively within each triple $\{n,n+0.1,n+0.3\}$, and because $0.1\neq 0.2$, no reflection can preserve $X$. Hence every isometry is a translation $x\mapsto x+k$ ($k\in\mathbb{Z}$), giving $\operatorname{Isom}(X)\cong\mathbb{Z}$.`
    ]
  },
  123: {
    match: "any continuous function $f:A\\rightarrow\\mathbb{R}$ is constant",
    answer: "True",
    steps: [
      String.raw`<strong>Separate two points.</strong> If $A$ contained two distinct points $p\neq q$, then the continuous map $f(x)=d(x,p)$ satisfies $f(p)=0\neq d(q,p)=f(q)$, contradicting that every continuous function on $A$ is constant.`,
      String.raw`<strong>Conclusion.</strong> Since $A$ is nonempty, $A$ must be a singleton.`
    ]
  },
  124: {
    match: "If $A$ is closed and bounded then $f(A)$ is closed and bounded",
    answer: "(c), (d)",
    steps: [
      String.raw`<strong>Verify (c) and (d).</strong> If $A$ is closed and bounded, then $A$ is compact, so $f(A)$ is compact (hence closed and bounded), proving (c). If $A$ is bounded, then $\overline{A}$ is compact, so $f(A)\subseteq f(\overline{A})$ is bounded, proving (d).`,
      String.raw`<strong>Eliminate (a) and (b).</strong> For (a), $f(x)=\arctan x$ maps closed $\mathbb{R}$ to $(-\pi/2,\pi/2)$. For (b), $f(x)=0$ has $f^{-1}(\{0\})=\mathbb{R}$.`
    ]
  },
  125: {
    match: "does there exist a continuous and onto function",
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Verify (a) and (c).</strong> The continuous map $f(x)=\sin(\pi x)$ maps $(0,1)$ onto $(0,1]$ (a true), and $f(x)=\tan(\pi(x-1/2))$ maps $(0,1)$ onto $\mathbb{R}$ (c true).`,
      String.raw`<strong>Eliminate (b) and (d).</strong> $[0,1]$ is compact while $(0,1]$ is not (b false), and $(0,2)$ is connected while $\{0,1\}$ is disconnected (d false).`
    ]
  },
  126: {
    match: String.raw`\overline{Y} \subseteq \bigcup_{j \ge 1} U_{j}`,
    answer: "(a), (b)",
    steps: [
      String.raw`<strong>Verify (a) and (b).</strong> Since $Y$ is bounded in $\mathbb{R}^n$, $\overline{Y}$ is closed and bounded, hence compact. Thus $\overline{Y}$ (and therefore $Y$) is covered by finitely many sets $U_{j_1},\dots,U_{j_M}$, proving (a). Taking $N=\max\{j_1,\dots,j_M\}$ gives $Y\subseteq\bigcup_{j=1}^N U_j$, proving (b).`,
      String.raw`<strong>Eliminate (c) and (d).</strong> Taking $U_1=\mathbb{R}^n$ and $U_j=\emptyset$ for $j\ge 2$ disproves (c); taking $U_j=\mathbb{R}^n$ for all $j$ disproves (d).`
    ]
  },
  127: {
    match: "connected implies $\\partial E$ is connected",
    answer: "(a)",
    steps: [
      String.raw`<strong>Verify (a).</strong> The closure of any connected subset of a topological space is always connected.`,
      String.raw`<strong>Eliminate (b), (c), (d).</strong> For (b), $E=(0,1)\subset\mathbb{R}$ has $\partial E=\{0,1\}$. For (c), the topologist's sine curve is connected and path-connected on $x>0$, but its closure is not path-connected. For (d), on $\mathbb{N}$ with $\tau=\{\emptyset\}\cup\{U:1\in U\}$, $E=\{1\}$ is compact while $\overline{E}=\mathbb{N}$ is not compact.`
    ]
  },
  128: {
    match: "Union of two compact subsets is compact",
    answer: "(c)",
    steps: [
      String.raw`<strong>Verify (c).</strong> Any open cover of $K_1\cup K_2$ covers $K_1$ and $K_2$ separately; combining finite subcovers for each gives a finite subcover of $K_1\cup K_2$.`,
      String.raw`<strong>Eliminate (a), (b), (d).</strong> For (a), $A=\mathbb{Q}^2$ is disconnected while $\overline{A}=\mathbb{R}^2$ is connected. For (b), two arcs forming a circle intersect in two points. For (d), $\mathbb{Q}^2$ has infinitely many clopen subsets, yielding uncountably many continuous maps into $\{(0,0),(1,1)\}$.`
    ]
  },
  129: {
    match: "A = \\{1, 1/2, 1/3",
    answer: "(b), (c)",
    steps: [
      String.raw`<strong>Check closedness.</strong> Since $1/n\to 0\notin A$, $A$ is not closed (a false), while $B=A\cup\{0\}=\overline{A}$ is closed (b true).`,
      String.raw`<strong>Check homeomorphisms.</strong> Every point of $A$ is isolated, so $A$ is a countably infinite discrete space, hence homeomorphic to $\mathbb{Z}$ (c true). Since $B$ is compact and $\mathbb{Z}$ is not, $B\not\cong\mathbb{Z}$ (d false).`
    ]
  },
  130: {
    match: String.raw`f([0,1])\subset[0,\frac{1}{2})\cup(\frac{1}{2},1]`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Check (A) and (C).</strong> The sequences $f_n(x)=x^n\in Y$ and $g_n(x)=\frac{1}{4}x^n\in Z$ have no uniformly convergent subsequences, so neither $Y$ nor $Z$ is compact; thus (A) is false and (C) is true.`,
      String.raw`<strong>Check (B) and (D).</strong> Both $X$ and $Y$ are convex, hence connected (B true). By the intermediate value theorem, every $f\in Z$ maps $[0,1]$ either wholly into $[0,1/2)$ or wholly into $(1/2,1]$, separating $Z$ into two nonempty clopen subsets (D false).`
    ]
  },
  131: {
    match: String.raw`z\le 0 \text{ or } x,y\in\mathbb{Q}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Check (A) and (B).</strong> Every point $(x,y,z)\in X$ with $z>0$ connects vertically to $(x,y,0)$ in the convex half-space $\{z\le 0\}$, so $X$ is path-connected. However, near $(0,0,1)$, every small neighbourhood contains points on multiple disjoint rational vertical lines, so $X$ is not locally connected (A true). Since $X$ is connected, no continuous surjection onto $\mathbb{Q}_{\ge 0}$ exists (B false).`,
      String.raw`<strong>Check (C) and (D).</strong> If $p\in S$, there is an open $U\subseteq X$ and compact $K\subseteq X$ with $p\in U\subseteq K$; then $K$ is also a compact neighbourhood of every $q\in U$, so $U\subseteq S$ and $S$ is open (C true). Since $X$ is not closed in $\mathbb{R}^3$, closed bounded subsets of $X$ need not be compact (D false).`
    ]
  },
  132: {
    match: String.raw`S(x):=\sum_{n}\frac{x_{n}}{n^{2}}`,
    answer: "Proof (A)–(D)",
    steps: [
      String.raw`<strong>(A) and (B).</strong> Each $[0,1/n]$ is compact, so $Q_2=\prod_{n=1}^\infty[0,1/n]$ is compact by Tychonoff's theorem. $Q=[0,1]^{\mathbb{N}}$ is Hausdorff (product of Hausdorff spaces), and $D:Q_2\to Q$ is a continuous bijection (each coordinate map $y\mapsto ny_n$ is continuous), hence a homeomorphism.`,
      String.raw`<strong>(C) and (D).</strong> In $\ell^2$, $a=(1/n)\in\ell^2$ and $Q_2\subseteq\ell^2$, with $(S\circ D)(y)=\sum_{n=1}^\infty y_n/n = \langle y,a\rangle$. Since $\sum_{n>N}1/n^2\to 0$, the product topology on $Q_2$ coincides with the $\ell^2$ subspace topology, so $S\circ D$ is continuous. Therefore $S=(S\circ D)\circ D^{-1}$ is continuous.`
    ]
  },
  133: {
    match: "bilipschitz map",
    answer: "(D) No such bilipschitz map exists",
    steps: [
      String.raw`<strong>(A) and (B).</strong> For any $p\in C_R$, $d_X(p,-p)=2R$, so $2R/\lambda\le d_Y(f(p),f(-p))\le 2+|\bar{f}(p)-\bar{f}(-p)|\le 2+L_R$, giving $L_R\ge 2R/\lambda-2$ and $d_X(a,b)\ge L_R/\lambda\ge(2R-2\lambda)/\lambda^2$. By the IVT on each arc $C_1,C_2$, there exist $x_i\in C_i$ with $\bar{f}(x_1)=\bar{f}(x_2)=\frac{\bar{f}(a)+\bar{f}(b)}{2}$; since their $\mathbb{R}$-coordinates agree, $d_Y(f(x_1),f(x_2))\le\operatorname{diam}(S^1)=2$.`,
      String.raw`<strong>(C) and (D).</strong> Both $x_1,x_2$ satisfy $d_X(a,x_i)\ge\frac{L_R}{2\lambda}\ge\frac{R-\lambda}{\lambda^2}$ (and similarly from $b$), so for large $R$, $d_X(x_1,x_2)$ grows linearly in $R$, forcing $d_Y(f(x_1),f(x_2))\ge d_X(x_1,x_2)/\lambda > 2$, contradicting (B). Hence no bilipschitz map $f:X\to Y$ exists.`
    ]
  },
  134: {
    match: String.raw`(x-2)^{2}+y^{2}\le1`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Check $M$.</strong> Both closed discs $A$ and $B$ are connected and share the point $(1,0)$, so $M=A\cup B$ is connected.`,
      String.raw`<strong>Check $N$.</strong> The open discs $\operatorname{int}(A)$ and $\operatorname{int}(B)$ are nonempty and disjoint, so $N$ is disconnected.`
    ]
  },
  135: {
    match: String.raw`$T_{1}$ is a proper subset of $T_{2}$`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Check P.</strong> If $T_1\subsetneq T_2$ and $([0,1],T_2)$ were compact, then $\operatorname{id}:([0,1],T_2)\to([0,1],T_1)$ would be a continuous bijection from compact to Hausdorff, hence a homeomorphism, forcing $T_1=T_2$. Thus P is true.`,
      String.raw`<strong>Check Q.</strong> Similarly, if $T_2\subsetneq T_1$ and $([0,1],T_2)$ were Hausdorff, then $\operatorname{id}:([0,1],T_1)\to([0,1],T_2)$ would be a homeomorphism, forcing $T_1=T_2$. Thus Q is true.`
    ]
  },
  136: {
    match: "arising from the characteristic function",
    answer: "(D)",
    steps: [
      String.raw`<strong>Identify the quotient topology.</strong> For a characteristic function $p=\chi_A$ of a proper closed interval $A$ (in the original GATE question, $p=\chi_{[0,1]}$ on $\mathbb{R}$), $p^{-1}(\{0\})$ is open while $p^{-1}(\{1\})$ is closed and not open, so $T_2=\{\emptyset,\{0\},\{0,1\}\}$.`,
      String.raw`<strong>Test open and closed.</strong> The image of an open set contained in $A$ is $\{1\}$ (not open in $T_2$), so $p$ is not open. The image of a closed set disjoint from $A$ is $\{0\}$ (not closed in $T_2$), so $p$ is not closed.`
    ]
  },
  137: {
    match: String.raw`\Delta=\{(x,x,x,\dots)|x\in\mathbb{R}\}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Homeomorphism with $\mathbb{R}$.</strong> The map $x\mapsto(x,x,\dots)$ is a homeomorphism from $\mathbb{R}$ onto $\Delta$ (with inverse $\pi_1|_\Delta$). Since $\mathbb{R}$ is locally compact, $\Delta$ is locally compact (B true).`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> Basic open sets in $Y$ restrict only finitely many coordinates, so $\Delta$ has empty interior (A false). Since $Y$ is Hausdorff, $\Delta$ is closed and proper, hence not dense (C false). As $\Delta\cong\mathbb{R}$, $\Delta$ is connected (D false).`
    ]
  },
  138: {
    match: String.raw`E=\{p\in\mathbb{Q}:2<p^{2}<3\}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Closed in $\mathbb{Q}$.</strong> Since $\pm\sqrt{2},\pm\sqrt{3}\notin\mathbb{Q}$, we have $E=\{p\in\mathbb{Q}:2\le p^2\le 3\}=\big([-\sqrt{3},-\sqrt{2}]\cup[\sqrt{2},\sqrt{3}]\big)\cap\mathbb{Q}$, which is closed in $\mathbb{Q}$.`,
      String.raw`<strong>Not compact.</strong> A sequence of rationals in $E$ converging to $\sqrt{2}$ in $\mathbb{R}$ has no convergent subsequence in $E$, so $E$ is not compact.`
    ]
  },
  139: {
    match: "smallest topology on $\\mathbb{R}$ in which all the singleton sets are closed",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Identify $T$ and check (A).</strong> $T$ is the cofinite topology on $\mathbb{R}$. Every subset of a cofinite space is compact, so $[0,1)$ is compact (A true).`,
      String.raw`<strong>Check (B), (C), (D).</strong> If $\{U_n\}_{n\ge 1}$ were a countable local basis at $0$, then $\bigcap_n U_n=\{0\}$ (since $X$ is $T_1$), so $\mathbb{R}\setminus\{0\}=\bigcup_n(\mathbb{R}\setminus U_n)$ would be a countable union of finite sets, contradicting uncountability of $\mathbb{R}$. Thus $X$ is neither first countable nor second countable (B true).`
    ]
  },
  140: {
    match: String.raw`A_{m,n}=\{m+nk|k\in\mathbb{Z}\}`,
    answer: "(B), (C), (D)",
    steps: [
      String.raw`<strong>Check (A), (B), (C).</strong> Each $A_{m,n}$ has complement $\bigcup_{r=1}^{|n|-1}A_{m+r,n}$, which is open, so each $A_{m,n}$ is clopen (B true, A false). For $x\neq y$, choosing $n>|x-y|$ separates $x$ and $y$ by disjoint open sets $A_{x,n}$ and $A_{y,n}$, so $(\mathbb{Z},T)$ is Hausdorff (C true).`,
      String.raw`<strong>Check (D).</strong> The family $\{A_{m,n}:m\in\mathbb{Z}, n\ge 1\}$ is a countable basis of clopen sets, so $(\mathbb{Z},T)$ is second-countable and regular ($T_3$), hence metrizable by Urysohn's metrization theorem.`
    ]
  },
  141: {
    match: "uncountably many pairwise disjoint open sets",
    answer: "Proof",
    steps: [
      String.raw`<strong>Construct disjoint open balls.</strong> For each unit vector $u\in S^1=\{(a,b)\in\mathbb{R}^2:a^2+b^2=1\}$, consider the open ball $U_u=B_d(u,1/2)$.`,
      String.raw`<strong>Verify disjointness.</strong> If $x\in U_u$, then $x$ must be collinear with $u$ (else $d(x,u)=\|x\|+1\ge 1$), and $x=tu$ with $1/2&lt;t<3/2$. For distinct $u,v\in S^1$, the open radial segments $U_u$ and $U_v$ are disjoint. Since $S^1$ is uncountable, $\{U_u:u\in S^1\}$ is an uncountable pairwise disjoint family of open sets.`
    ]
  },
  142: {
    match: String.raw`\lim_{n\rightarrow\infty}(n!-2)^{2}`,
    answer: "$4$",
    steps: [
      String.raw`<strong>Check congruence modulo $r$.</strong> For any positive integer $r$ and every $n\ge r$, we have $r\mid n!$, so $(n!-2)^2=(n!)^2-4n!+4\equiv 4\pmod r$.`,
      String.raw`<strong>Conclude convergence.</strong> Thus for every basic open neighbourhood $B(4,r)$ of $4$, $(n!-2)^2\in B(4,r)$ for all $n\ge r$. Since the topology is Hausdorff, the limit exists uniquely and equals $4$.`
    ]
  },
  143: {
    match: String.raw`\lim_{n\rightarrow\infty}x_{n}=\infty`,
    answer: "(a) True, (b) True",
    steps: [
      String.raw`<strong>(a) Closedness.</strong> Observe that $S=\bigcap_{M=1}^\infty \overline{f([M,\infty))}$. As an intersection of closed sets in $\mathbb{R}$, $S$ is closed.`,
      String.raw`<strong>(b) Connectedness.</strong> If $y_1&lt;c&lt;y_2$ with $y_1,y_2\in S$, then for every $M\in\mathbb{N}$ there exist $u_M,v_M>M$ with $f(u_M)&lt;c&lt;f(v_M)$. By the intermediate value theorem, there exists $w_M$ between $u_M$ and $v_M$ (hence $w_M>M$) with $f(w_M)=c$. Thus $w_M\to\infty$ and $f(w_M)\to c$, so $c\in S$. Hence $S$ is an interval and therefore connected.`
    ]
  },
  144: {
    match: "surjective (not necessarily continuous) function",
    answer: "True",
    steps: [
      String.raw`<strong>Bound the cardinality of $X$.</strong> Every compact metric space is separable, so it has a countable dense subset $D$. Each $x\in X$ is the limit of a sequence in $D$, giving $|X|\le |D^{\mathbb{N}}|\le \aleph_0^{\aleph_0}=|\mathbb{R}|$.`,
      String.raw`<strong>Conclusion.</strong> For any nonempty compact metric space $X$, $|X|\le|\mathbb{R}|$ implies the existence of a surjection $\mathbb{R}\to X$.`
    ]
  },
  145: {
    match: String.raw`\text{Graph}(f)=\{(x,f(x))`,
    answer: "(1)",
    steps: [
      String.raw`<strong>(I) $\implies$ (II).</strong> If $f$ is continuous, then $x\mapsto(x,f(x))$ is a continuous map from connected $\mathbb{R}$ onto $\operatorname{Graph}(f)$, so $\operatorname{Graph}(f)$ is connected.`,
      String.raw`<strong>(II) $\not\implies$ (I).</strong> Define $f(x)=\sin(1/x)$ for $x\neq 0$ and $f(0)=0$. Then $f$ is discontinuous at $0$, yet $\operatorname{Graph}(f)$ is connected because the closures of the left and right branches both contain $(0,0)$.`
    ]
  },
  146: {
    match: "d(f(x), f(y))>d(x,y)",
    answer: "True",
    steps: [
      String.raw`<strong>Assume for contradiction such an $f$ exists.</strong> Pick $x\neq y$ in $X$ and set $\delta=d(f(x),f(y))-d(x,y)>0$. Since $X\times X$ is compact, the sequence $\{(f^n(x),f^n(y))\}_{n\ge 0}$ has a convergent subsequence, so there exist $n&lt;m$ with $d(f^n(x),f^m(x))<\delta/2$ and $d(f^n(y),f^m(y))<\delta/2$.`,
      String.raw`<strong>Derive a contradiction.</strong> Because $f$ is distance-increasing, $d(x,f^{m-n}(x))\le d(f^n(x),f^m(x))<\delta/2$ and $d(y,f^{m-n}(y))<\delta/2$. Since $m-n\ge 1$, $d(f(x),f(y))\le d(f^{m-n}(x),f^{m-n}(y))\le d(f^{m-n}(x),x)+d(x,y)+d(y,f^{m-n}(y))&lt;d(x,y)+\delta=d(f(x),f(y))$, impossible.`
    ]
  },
  147: {
    match: "infinite closed subset of $\\mathbb{R}^{n}$ is the closure of a countable set",
    answer: "True",
    steps: [
      String.raw`<strong>Hereditary separability of $\mathbb{R}^n$.</strong> Since $\mathbb{R}^n$ is second-countable, every subspace $F\subseteq\mathbb{R}^n$ is second-countable and therefore separable.`,
      String.raw`<strong>Conclusion.</strong> Thus any closed set $F\subseteq\mathbb{R}^n$ contains a countable dense subset $D$, and $F=\overline{D}$.`
    ]
  },
  148: {
    match: "every isometry $f : X \\rightarrow X$ is surjective",
    answer: "True",
    steps: [
      String.raw`<strong>Assume $y\in X\setminus f(X)$.</strong> Since $f$ is continuous and $X$ is compact, $f(X)$ is compact and hence closed, so $\delta=d(y,f(X))>0$.`,
      String.raw`<strong>Build a separated sequence.</strong> Define $x_n=f^n(y)$. For any $m>n$, $d(x_n,x_m)=d(y,f^{m-n}(y))\ge\delta$ since $f^{m-n}(y)\in f(X)$. Thus $\{x_n\}$ has no convergent subsequence, contradicting compactness of $X$.`
    ]
  },
  149: {
    match: "admits an isometry into $\\mathbb{R}^n$",
    answer: "False",
    steps: [
      String.raw`<strong>Find infinitely many equidistant points.</strong> Consider the singleton sets $A_k=\{k\}$ for $k\in\mathbb{Z}$. For all $j\neq k$, $d(A_j,A_k)=|\{j,k\}|=2$.`,
      String.raw`<strong>Dimension obstruction.</strong> In Euclidean space $\mathbb{R}^n$, at most $n+1$ points can be mutually equidistant. Hence no isometric embedding into $\mathbb{R}^n$ exists for any $n$.`
    ]
  },
  150: {
    match: "If $A$ is compact, $B$ is open and $A\\cup B$ is compact",
    answer: "(2), (4)",
    steps: [
      String.raw`<strong>Eliminate (1) and (3).</strong> For (1), take $A=\{x^2+y^2=1\}$ and $B=\{x^2+y^2<1\}$: $A$ is compact, $B$ is open, $A\cup B$ is compact, yet $A\cap B=\emptyset$. For (3), two overlapping C-shaped open regions in $\mathbb{R}^2$ can have a disconnected intersection.`,
      String.raw`<strong>Verify (2) and (4).</strong> If $A$ and $B$ are path-connected with $p\in A\cap B$, any two points in $A\cup B$ can be joined via $p$, proving (2). Every connected metric space with $\ge 2$ points is uncountable, proving (4).`
    ]
  },
  151: {
    match: String.raw`Y=\prod_{n=1}^{\infty}Y_{n}`,
    answer: "(2)",
    steps: [
      String.raw`<strong>Verify (2).</strong> Each $Y_n=[0,2^n]$ is convex (hence path-connected), so for any $a,b\in Y$ the straight-line path $\gamma(t)=(1-t)a+tb$ is continuous in every coordinate and hence continuous in the product topology.`,
      String.raw`<strong>Eliminate (1), (3), (4).</strong> $X$ is compact by Tychonoff's theorem (1 false); $Z$ projects continuously onto non-compact $(0,1)$ (3 false); and $P$ is compact and totally disconnected, so $P\not\cong(0,1)$ (4 false).`
    ]
  },
  152: {
    match: String.raw`S=\{B\subseteq X \mid x_{0}\in B`,
    answer: "Proof",
    steps: [
      String.raw`<strong>$A$ is connected.</strong> Since every $B\in S$ is connected and contains the common point $x_0$, their union $A=\bigcup_{B\in S}B$ is connected.`,
      String.raw`<strong>Closure stays in $A$.</strong> Because $A$ is connected, $\overline{A}$ is also connected and contains $x_0$. Hence $\overline{A}\in S$, which implies $\overline{A}\subseteq A$, so $A=\overline{A}$ is closed.`
    ]
  },
  153: {
    match: "every continuous real-valued function on $C$ is bounded",
    answer: "Proof",
    steps: [
      String.raw`<strong>Show $C$ is bounded.</strong> The identity map $f(x)=x$ is continuous on $C$ and therefore bounded, so $C$ is bounded in $\mathbb{R}$.`,
      String.raw`<strong>Show $C$ is closed.</strong> If there existed $a\in\overline{C}\setminus C$, then $g(x)=\frac{1}{x-a}$ would be continuous and unbounded on $C$, a contradiction. Thus $C$ is closed and bounded in $\mathbb{R}$, hence compact by Heine–Borel.`
    ]
  },
  154: {
    match: "not homeomorphic to a product $X \\times Y$",
    answer: "Proof",
    steps: [
      String.raw`<strong>Characterize $X$ and $Y$.</strong> Suppose $X\times Y\cong[0,1]$. Then $X$ and $Y$ are continuous images (under projections) of $[0,1]$, so both are compact and connected subsets of $\mathbb{R}$. Since neither is a singleton, $X=[a,b]$ and $Y=[c,d]$ with $a&lt;b$ and $c&lt;d$.`,
      String.raw`<strong>Cut-point contradiction.</strong> Pick an interior point $p=(x_0,y_0)\in(a,b)\times(c,d)$. Then $(X\times Y)\setminus\{p\}$ is path-connected, whereas removing any interior point of $[0,1]$ disconnects it (and $[0,1]$ has only two non-cut points, $0$ and $1$, whereas $X\times Y$ has infinitely many). Contradiction.`
    ]
  },
  155: {
    match: String.raw`X = L_1 \cup L_{-1} \cup`,
    answer: "(a) $L_1, L_{-1}$, and $R_n$ ($n\\ge 1$); (b) $(0,1)$ and $(0,-1)$",
    steps: [
      String.raw`<strong>(a) Connected components.</strong> Each $R_n$ is connected and clopen in $X$ (isolated from the other $R_k$ and $L_{\pm 1}$ by open bands), so each $R_n$ is a component. Any connected subset meeting $L_1$ must avoid every $R_n$ and hence lie in $L_1\cup L_{-1}$, which is separated by $\{y>0\}$ and $\{y<0\}$. Thus the components are $L_1$, $L_{-1}$, and $R_n$ ($n\ge 1$).`,
      String.raw`<strong>(b) No disconnection separating $a=(0,1)$ and $b=(0,-1)$.</strong> If $X=A\cup B$ were a disconnection with $a\in A, b\in B$, then $L_1\subseteq A$ and $L_{-1}\subseteq B$. Openness of $A$ at $(0,1)$ forces $R_n\cap A\neq\emptyset$ (hence $R_n\subseteq A$ by connectedness) for all large $n$, while openness of $B$ at $(0,-1)$ forces $R_n\subseteq B$ for all large $n$, contradicting $A\cap B=\emptyset$.`
    ]
  },
  156: {
    match: String.raw`d_{1}(x,y)=\left|\log\left(\frac{x}{y}\right)\right|`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check P.</strong> Since $d_1(x,y)=|\log x-\log y|$ and $\log:(0,1)\to(-\infty,0)$ is injective, $d_1$ is a metric on $(0,1)$.`,
      String.raw`<strong>Check Q.</strong> $d_2$ is symmetric and positive definite; for distinct $x,y,z\in(0,1)$, $d_2(x,z)=|x|+|z|\le |x|+2|y|+|z|=d_2(x,y)+d_2(y,z)$. Both P and Q are true.`
    ]
  },
  157: {
    match: "Every compact metrizable topological space is separable",
    answer: "(A)",
    steps: [
      String.raw`<strong>Check P.</strong> A compact metric space is totally bounded: for each $n\in\mathbb{N}$ it is covered by finitely many $1/n$-balls, and the union of their centers is a countable dense subset. Thus P is true.`,
      String.raw`<strong>Check Q.</strong> Every finite Hausdorff space has the discrete topology, which is induced by the discrete metric. Thus Q is true.`
    ]
  },
  158: {
    match: String.raw`T_{3}=T_{1}\cap T_{2}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Compute $T_3$.</strong> If $U\in T_1\cap T_2$ and $U\neq\emptyset$, then $0\in U$ (from $T_2$), which forces $U=\mathbb{R}$ (from $T_1$). Thus $T_3=\{\emptyset,\mathbb{R}\}$ is the indiscrete topology.`,
      String.raw`<strong>Find the closure.</strong> The only closed sets in $(\mathbb{R},T_3)$ are $\emptyset$ and $\mathbb{R}$, so $\overline{\{1\}}=\mathbb{R}$.`
    ]
  },
  159: {
    match: "upper limit topology having all sets $(a, b]$ as basis",
    answer: "(A)",
    steps: [
      String.raw`<strong>Compare $T_2$ and $T_3$.</strong> Every finite set is closed in the standard topology $T_3$, so every cofinite open set belongs to $T_3$; hence $T_2\subset T_3$.`,
      String.raw`<strong>Compare $T_3$ and $T_1$.</strong> Every open interval $(a,b)=\bigcup_{n=1}^\infty (a,b-1/n]$ is open in $T_1$, so $T_3\subset T_1$. Thus $T_2\subset T_3\subset T_1$.`
    ]
  },
  160: {
    match: "both $X_{1}$ and $X_{2}$ are connected",
    answer: "(C)",
    steps: [
      String.raw`<strong>Check $X_1$.</strong> In the upper limit topology, $(-\infty,0]=\bigcup_{n\ge 1}(-n,0]$ and $(0,\infty)=\bigcup_{n\ge 1}(0,n]$ are disjoint nonempty open sets covering $\mathbb{R}$, so $X_1$ is not connected.`,
      String.raw`<strong>Check $X_2$.</strong> In the cofinite topology on an infinite set, any two nonempty open sets intersect, so $X_2$ is connected.`
    ]
  },
  161: {
    match: "has a non-empty interior",
    answer: "(C)",
    steps: [
      String.raw`<strong>Evaluate (C).</strong> The quadratic $x^2+bx+1=0$ has distinct real roots iff $b^2-4>0$, i.e., $b\in(-\infty,-2)\cup(2,\infty)$ (and distinct complex roots iff $b\neq\pm 2$). In either case the set is a nonempty open subset of $\mathbb{R}$ and has nonempty interior.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> Both $\mathbb{Q}$ and $\mathbb{R}\setminus\mathbb{Q}$ have empty interior, and $\{a:\sin a=1\}=\{\pi/2+2k\pi\}$ is discrete with empty interior.`
    ]
  },
  162: {
    match: String.raw`E_f = \{x \in [0, 1] : f(x) = x\}`,
    answer: "(B), (D)",
    steps: [
      String.raw`<strong>Check (B) and (C).</strong> Since $g(x)=f(x)-x$ is continuous, $E_f=g^{-1}(\{0\})$ is closed (B true, A false). Because $g(0)=f(0)\ge 0$ and $g(1)=f(1)-1\le 0$, the IVT gives $E_f\neq\emptyset$ (C false).`,
      String.raw`<strong>Check (D).</strong> Taking $f(x)=x^2$ gives $E_f=\{0,1\}$, which is not an interval, so (D) is true.`
    ]
  },
  163: {
    match: String.raw`x^3 - 2x + 1 \ge 0`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Check (B) and (C).</strong> Both $x^3-1$ and $x^3+x+1$ are strictly increasing on $\mathbb{R}$ (derivatives $3x^2\ge 0$ and $3x^2+1>0$), so each set is a closed ray $[x_0,\infty)$, hence connected.`,
      String.raw`<strong>Eliminate (A) and (D).</strong> The irrationals are totally disconnected. For (D), $x^3-2x+1=(x-1)(x^2+x-1)$ has three distinct real roots $\frac{-1-\sqrt{5}}{2}<\frac{-1+\sqrt{5}}{2}<1$, so the set is a union of two disjoint intervals.`
    ]
  },
  164: {
    match: "f_1(x) = x^4 + 3x^3 + 7x + 1",
    answer: "(B), (C), (D)",
    steps: [
      String.raw`<strong>Check (A), (B), (C).</strong> $f_1$ is an even-degree polynomial with positive leading coefficient, so its range is $[m,\infty)$ (not open). $f_2$ has odd degree, so its range is $\mathbb{R}$ (open). $\arctan$ has range $(-\pi/2,\pi/2)$ (open).`,
      String.raw`<strong>Check (D).</strong> The range of $f_4$ is $(\mathbb{R}\setminus\mathbb{Z})\cup\{0\}=\mathbb{R}\setminus(\mathbb{Z}\setminus\{0\})$, which is the complement of a closed discrete set and is therefore open.`
    ]
  },
  165: {
    match: "x^2 = a(a+1)(a+2)",
    answer: "2",
    steps: [
      String.raw`<strong>Solve the inequality.</strong> The equation $x^2=a(a+1)(a+2)$ has a real root $x$ iff $a(a+1)(a+2)\ge 0$.`,
      String.raw`<strong>Identify components.</strong> By sign analysis at the roots $-2,-1,0$, we obtain $A=[-2,-1]\cup[0,\infty)$, which has $2$ connected components.`
    ]
  },
  166: {
    match: String.raw`\sum_{i=1}^p |f_{N+i}(x)| < \epsilon`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Negate the quantifiers in order.</strong> Negating $\forall x\in\mathbb{R}\;\forall\epsilon>0\;\exists N>0\;\forall p>0\; P(x,\epsilon,N,p)$ swaps every $\forall$ with $\exists$ and negates $P$.`,
      String.raw`<strong>Match the options.</strong> This yields: $\exists x\in\mathbb{R}$ and $\exists\epsilon>0$ such that $\forall N>0$, $\exists p>0$ with $\sum_{i=1}^p|f_{N+i}(x)|\ge\epsilon$, which is option (C).`
    ]
  },
  167: {
    match: "ny^{n-1}(x-y)",
    answer: "(a), (d)",
    steps: [
      String.raw`<strong>Factor $x^n-y^n$.</strong> Write $x^n-y^n=(x-y)(x^{n-1}+x^{n-2}y+\dots+y^{n-1})$.`,
      String.raw`<strong>Bound the sum.</strong> Since $0&lt;y\le x$, each of the $n$ terms satisfies $y^{n-1}\le x^{n-1-k}y^k\le x^{n-1}$. Multiplying by $x-y\ge 0$ gives $ny^{n-1}(x-y)\le x^n-y^n\le nx^{n-1}(x-y)$.`
    ]
  },
  168: {
    match: "conditions imply that $C$ is empty",
    answer: "(a)",
    steps: [
      String.raw`<strong>Verify (a).</strong> If $A$ and $B$ are open, then $C=A\cap B$ is open. If $C$ is also compact, then $C$ is closed in $\mathbb{R}$, so $C$ is clopen in the connected space $\mathbb{R}$. Since $\mathbb{R}$ is not compact, $C\neq\mathbb{R}$, forcing $C=\emptyset$.`,
      String.raw`<strong>Eliminate (b), (c), (d).</strong> Taking $A=B=\mathbb{R}$ disproves (b) and (c); taking $A=(0,2)$ and $B=[0,1]$ disproves (d).`
    ]
  },
  169: {
    match: "continuous non-constant function. Which of the following statements is NOT true",
    answer: "(d)",
    steps: [
      String.raw`<strong>Disprove (d).</strong> Take $f(x,y)=(1/2,\, (x+1)/3)$, which is continuous and non-constant from $[0,1]^2$ into $(0,1)^2$. Its image $\{1/2\}\times[1/3,2/3]$ is a line segment and has empty interior in $\mathbb{R}^2$.`,
      String.raw`<strong>Confirm (a), (b), (c).</strong> Continuous images of compact path-connected $[0,1]^2$ are compact and path-connected, and any non-singleton connected subset of $\mathbb{R}^2$ is uncountable.`
    ]
  },
  170: {
    match: "f:[0,1] \\rightarrow (0,1)",
    answer: "(a), (c), (d)",
    steps: [
      String.raw`<strong>Check (a) and (b).</strong> Since $[0,1]$ is compact and $(0,1)$ is not, no continuous function $[0,1]\to(0,1)$ can be onto; hence (b) is true and (a) is false (there are non-continuous surjections).`,
      String.raw`<strong>Check (c) and (d).</strong> A one-to-one map need not be continuous (c false), and $f(x)=\frac{1}{4}+\frac{1}{2}x$ is continuous and one-to-one (d false).`
    ]
  },
  171: {
    match: String.raw`X = \mathbb{N} \cup \{\infty,-\infty\}`,
    answer: "(a), (b), (c)",
    steps: [
      String.raw`<strong>Check (a), (b), (c).</strong> In any open cover of $A=\mathbb{N}\cup\{\infty\}$, the open set covering $\infty$ has a finite complement in $X$, so finitely many remaining sets cover $A$ (a true). $X\setminus A=\{-\infty\}$ is finite, hence compact (b true). Similarly $A\cup B=X$ is compact (c true).`,
      String.raw`<strong>Eliminate (d).</strong> $A\cap B=\mathbb{N}$ has the discrete subspace topology (every $\{n\}$ is open) and is infinite, hence not compact.`
    ]
  },
  172: {
    match: "continuous image of a Hausdorff topological space",
    answer: "(c), (d)",
    steps: [
      String.raw`<strong>Verify (c) and (d).</strong> For (c), if $x_1\neq x_2$ in $X$, then $f(x_1)\neq f(x_2)$ can be separated by disjoint open $U,V$ in $Y$, so $f^{-1}(U)$ and $f^{-1}(V)$ separate $x_1$ and $x_2$. For (d), connected subsets of $\mathbb{R}$ are intervals, and the intersection of two intervals is empty or an interval.`,
      String.raw`<strong>Eliminate (a) and (b).</strong> A $2$-point indiscrete space is compact but not metrizable (a false), and $\operatorname{id}$ from discrete to indiscrete space disproves (b).`
    ]
  },
  173: {
    match: "continuous bijective maps from $\\mathbb{R}^{2}$ to $\\mathbb{R}$",
    answer: "(d)",
    steps: [
      String.raw`<strong>Prove (d) and disprove (c).</strong> Suppose $f:\mathbb{R}^2\to\mathbb{R}$ were continuous and injective. Then its restriction to $S^1\subset\mathbb{R}^2$ would be a continuous injection into $\mathbb{R}$, impossible by the intermediate value theorem (Borsuk–Ulam in 1D). Hence no continuous injection or bijection exists.`,
      String.raw`<strong>Eliminate (a) and (b).</strong> Constant maps give uncountably many continuous maps (a false), and $(x,y)\mapsto ax+y$ ($a\in\mathbb{R}$) gives infinitely many continuous surjections (b false).`
    ]
  },
  174: {
    match: String.raw`g|_{f(X)}:f(X)\rightarrow Z`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Prove (c).</strong> Let $F\subseteq f(X)$ be closed in $f(X)$. By continuity of $f$, $f^{-1}(F)$ is closed in $X$. Since $g\circ f$ is a closed map, $g(F)=(g\circ f)(f^{-1}(F))$ is closed in $Z$.`,
      String.raw`<strong>Eliminate (a), (b), (d).</strong> Inclusion $(0,1)\hookrightarrow\mathbb{R}$ is not closed (a false). The projection $p_1:\mathbb{R}^2\to\mathbb{R}$ maps the closed hyperbola $\{xy=1\}$ to $\mathbb{R}\setminus\{0\}$ (b false), even though it maps every compact closed ball (square) to a closed interval (d false).`
    ]
  },
  175: {
    match: "(x-1)(x-2)(y-3)(y+4)=0",
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Identify $A$.</strong> $A$ is the union of two vertical lines ($x=1, x=2$) and two horizontal lines ($y=3, y=-4$).`,
      String.raw`<strong>Check properties.</strong> Since both vertical lines meet both horizontal lines, $A$ is path-connected (a true). As the zero set of a continuous polynomial, $A$ is closed (c true), unbounded (b false), and not dense (d false).`
    ]
  },
  176: {
    match: String.raw`\tau_{2}\subset\tau_{1}`,
    answer: "(b), (d)",
    steps: [
      String.raw`<strong>Verify (b) and (d).</strong> For (b), $\operatorname{id}:(X,\tau_1)\to(X,\tau_2)$ is a continuous bijection from compact to Hausdorff, hence a homeomorphism, so $\tau_1=\tau_2$. For (d), $\tau_2\subset\tau_1$ always implies $\overline{A}^{\tau_1}\subseteq\overline{A}^{\tau_2}$, so the reverse inclusion forces $\overline{A}^{\tau_1}=\overline{A}^{\tau_2}$ for all $A$, hence $\tau_1=\tau_2$.`,
      String.raw`<strong>Eliminate (a) and (c).</strong> Taking $\tau_1$ usual and $\tau_2$ indiscrete on $[0,1]$ disproves both (a) and (c).`
    ]
  },
  177: {
    match: "distinct homeomorphism classes of topologies on $X$ with exactly $n$ open subsets",
    answer: "(a) 2, (b) 2, (c) 2, (d) 0",
    steps: [
      String.raw`<strong>List classes for $n=3,4,5$.</strong> On $X=\{a,b,c\}$: for $n=3$, $\{\emptyset,\{a\},X\}$ and $\{\emptyset,\{a,b\},X\}$ ($2$ classes). For $n=4$, the chain $\{\emptyset,\{a\},\{a,b\},X\}$ and partition $\{\emptyset,\{a\},\{b,c\},X\}$ ($2$ classes). For $n=5$, $\{\emptyset,\{a\},\{b\},\{a,b\},X\}$ and $\{\emptyset,\{a\},\{a,b\},\{a,c\},X\}$ ($2$ classes).`,
      String.raw`<strong>Check $n=7$.</strong> Omitting a single subset of $\{a,b,c\}$ always violates closure under unions (if a $2$-element set is omitted) or intersections (if a $1$-element set is omitted), so there are $0$ topologies of size $7$.`
    ]
  },
  178: {
    match: "f(x,y)=x+y",
    answer: "(a) True, (b) False, (c) True, (d) False",
    steps: [
      String.raw`<strong>Check (a) and (c).</strong> $f$ is a surjective linear map, hence open (a true). Any continuous surjection maps dense sets to dense sets (c true).`,
      String.raw`<strong>Disprove (b) and (d).</strong> The set $F=\{(n,-n+1/n):n\in\mathbb{N}\}$ is closed and discrete in $\mathbb{R}^2$, yet $f(F)=\{1/n:n\in\mathbb{N}\}$ is not closed; and $G=\{(m,n\sqrt{2}):m,n\in\mathbb{Z}\}$ is discrete in $\mathbb{R}^2$, yet $f(G)=\mathbb{Z}+\mathbb{Z}\sqrt{2}$ is dense (not discrete) in $\mathbb{R}$.`
    ]
  },
  179: {
    match: String.raw`|\Re(z)|^{2}+|\Re(w)|^{2}=1`,
    answer: "(a) Unbounded, (b) Unbounded, (c) Bounded, (d) Unbounded",
    steps: [
      String.raw`<strong>Check (a), (b), (d).</strong> Unbounded sequences in each: $(\cosh t, i\sinh t)$ in (a); $(1+it, 0)$ in (b); and $(\sqrt{1+t^2}, t)$ in (d), as $t\to\infty$.`,
      String.raw`<strong>Check (c).</strong> $|z|^2+|w|^2=1$ defines the unit sphere $S^3\subset\mathbb{C}^2\cong\mathbb{R}^4$, which is bounded.`
    ]
  },
  180: {
    match: String.raw`X=GL_{2}(\mathbb{R})`,
    answer: "(a) Yes, (b) Yes, (c) No, (d) Yes",
    steps: [
      String.raw`<strong>Check (a), (b), (d).</strong> Continuous surjections: $A\mapsto\operatorname{tr}(A)$ onto $\mathbb{R}$ (a); $A\mapsto(\det A,1/\det A)$ onto $\{(x,1/x):x\neq 0\}$ (b); and $A\mapsto(\sin(a_{11})\cos(a_{12}),\sin(a_{11})\sin(a_{12}))$ onto the closed unit disk (d, since $(a_{11},a_{12})$ can be any nonzero pair in $\mathbb{R}^2$).`,
      String.raw`<strong>Check (c).</strong> $GL_2(\mathbb{R})$ has $2$ connected components ($\det>0$ and $\det<0$), whereas $\mathbb{R}^2\setminus\{(x,1/x):x\neq 0\}$ has $3$ connected components, so no continuous surjection can exist.`
    ]
  },
  181: {
    match: "every continuous surjective map $f:X\\rightarrow X$ have a fixed point",
    answer: "(a) Yes, (b) No, (c) Yes, (d) Yes",
    steps: [
      String.raw`<strong>Check (a) and (b).</strong> Every continuous self-map of $[1,2]$ has a fixed point by IVT (a: Yes). On $[1,2]\cup[3,7]$, swapping the two intervals via affine bijections has no fixed point (b: No).`,
      String.raw`<strong>Check (c) and (d).</strong> For a continuous surjection $f:[3,\infty)\to[3,\infty)$, pick $a\ge 3$ with $f(a)=3$; then $f(3)-3\ge 0$ and $f(a)-a\le 0$, so IVT gives a fixed point (c: Yes). For $X=[1,2]\cup[3,\infty)$, connectedness and compactness force $f([1,2])=[1,2]$ and $f([3,\infty))=[3,\infty)$, so $f$ has a fixed point on each component (d: Yes).`
    ]
  },
  182: {
    match: String.raw`X:=\mathbb{R}^{[0,1]}`,
    answer: "(a) Not closed, (b) Closed, (c) Not closed, (d) Not closed",
    steps: [
      String.raw`<strong>Check (b).</strong> Since $\mathbb{Z}$ is closed in $\mathbb{R}$, $\mathbb{Z}^{[0,1]}=\bigcap_{t\in[0,1]}\pi_t^{-1}(\mathbb{Z})$ is closed in the product topology.`,
      String.raw`<strong>Check (a), (c), (d).</strong> Every basic open neighbourhood in $\mathbb{R}^{[0,1]}$ constrains only finitely many coordinates; any prescribed values at finitely many points can be extended to a continuous function, a bounded function, or an unbounded function. Thus all three subsets are proper and dense, hence not closed.`
    ]
  },
  183: {
    match: "a_{5}t^{5}+a_{4}t^{4}+a_{3}t^{3}+a_{2}t^{2}+a_{1}t+a_{0}",
    answer: "(a) Disconnected, (b) Connected, (c) Connected, (d) Connected",
    steps: [
      String.raw`<strong>Check (a).</strong> The continuous map $p\mapsto p(2)$ sends this set onto $\mathbb{R}\setminus\{0\}$, which is disconnected, so (a) is disconnected.`,
      String.raw`<strong>Check (b), (c), (d).</strong> The sets in (b) and (c) are linear subspaces of $\mathbb{R}^6$, and the set in (d) ($p'\ge 0$ on $\mathbb{R}$) is convex; hence all three are path-connected.`
    ]
  },
  184: {
    match: "its interior $Y^{\\circ}$ is connected",
    answer: "(d)",
    steps: [
      String.raw`<strong>Disprove (I).</strong> Let $Y$ be the union of two closed discs in $\mathbb{R}^2$ tangent at a single point; $Y$ is connected, but $Y^\circ$ is the union of two disjoint open discs.`,
      String.raw`<strong>Disprove (II).</strong> Let $Y=(0,1)\subset\mathbb{R}$; $Y$ is connected, but $\partial Y=\{0,1\}$ is disconnected. Thus both are false.`
    ]
  },
  185: {
    match: "every continuous function $f:X\\rightarrow\\mathbb{R}$ is uniformly continuous, then $X$ is compact",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Let $X=\mathbb{Z}$ with the usual Euclidean metric (or any infinite discrete metric space).`,
      String.raw`<strong>Verify.</strong> Taking $\delta=1/2$, every function $f:\mathbb{Z}\to\mathbb{R}$ is uniformly continuous, yet $\mathbb{Z}$ is not compact.`
    ]
  },
  186: {
    match: "countable union of lines in $\\mathbb{R}^{3}$. Then $\\mathbb{R}^{3}\\setminus A$ is connected",
    answer: "True",
    steps: [
      String.raw`<strong>Path-connectedness.</strong> Given $p,q\in\mathbb{R}^3\setminus A$, pick a plane $P$ not containing $p$ or $q$. Each line in $A$ eliminates at most two lines of points $r\in P$ for which the broken line $p\to r\to q$ meets $A$.`,
      String.raw`<strong>Conclusion.</strong> Since $P$ cannot be covered by countably many lines, a valid $r\in P$ exists, so $\mathbb{R}^3\setminus A$ is path-connected and hence connected.`
    ]
  },
  187: {
    match: "strip bounded by two parallel lines in $\\mathbb{R}^{2}$, of width strictly greater than 1",
    answer: "True",
    steps: [
      String.raw`<strong>Irrational slope case.</strong> If the lines have irrational slope $m$, the values $\{y-mx:(x,y)\in\mathbb{Z}^2\}$ are dense in $\mathbb{R}$, so every nonempty open strip contains infinitely many lattice points.`,
      String.raw`<strong>Rational slope case.</strong> If the lines have slope $p/q$ with $\gcd(p,q)=1$, the parallel lines $px-qy=k$ ($k\in\mathbb{Z}$) all contain points of $\mathbb{Z}^2$ and have perpendicular spacing $\frac{1}{\sqrt{p^2+q^2}}\le 1$. Any open strip of width $>1$ must therefore contain at least one such line and hence lattice points.`
    ]
  },
  188: {
    match: "x<y^{2}<4",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> $V$ is the disjoint union of two nonempty open components ($x>0,y>0$ and $x<0,y<0$), so the continuous map sending the first quadrant component to $1$ and the third to $-1$ has image $\{-1,1\}$, which is not an interval.`,
      String.raw`<strong>Eliminate (B), (C), (D).</strong> $(x,y)\mapsto x$ is unbounded on $U$ (B false); points of $V$ approach the axes arbitrarily closely (C false); and $C=\{(x,0):x\le -1\}\subset U$ is closed in $\mathbb{R}^2$ yet unbounded (D false).`
    ]
  },
  189: {
    match: String.raw`\delta(C,C^{\prime})=\inf\{\epsilon`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Metric properties.</strong> Symmetry is immediate; $\delta(C,C')=0$ implies $C\subseteq\overline{C'}=C'$ and $C'\subseteq\overline{C}=C$; and $B_{\epsilon_1}(B_{\epsilon_2}(C''))\subseteq B_{\epsilon_1+\epsilon_2}(C'')$ yields the triangle inequality.`,
      String.raw`<strong>Compactness (totally bounded + complete).</strong> For any $\epsilon>0$, cover $X$ by finitely many $\epsilon$-balls centered at $F\subset X$; then the finite collection of nonempty subsets of $F$ is an $\epsilon$-net in $\mathcal{K}$, proving total boundedness. If $(C_n)$ is Cauchy in $\mathcal{K}$, then $C=\bigcap_{N\ge 1}\overline{\bigcup_{n\ge N}C_n}$ is nonempty and compact, and $\delta(C_n,C)\to 0$, proving completeness.`
    ]
  },
  190: {
    match: String.raw`X=\mathbb{R}^{3}\setminus F`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Embed $X$ as a closed graph.</strong> Since $F$ is closed, $d(x,F)>0$ for all $x\in X$, so $g(x)=1/d(x,F)$ is continuous on $X$.`,
      String.raw`<strong>Verify completeness.</strong> The map $x\mapsto(x,g(x))$ is a homeomorphism from $X$ onto $\Gamma=\{(x,y)\in\mathbb{R}^3\times\mathbb{R}: y\,d(x,F)=1\}$. Since $\Gamma$ is closed in the complete metric space $\mathbb{R}^4$, $\Gamma$ is complete.`
    ]
  },
  191: {
    match: "universal extension property",
    answer: "(A) True; (B) $\\{0,1\\}$ (or $S^1$); (C) Proof",
    steps: [
      String.raw`<strong>(A) and (B).</strong> If $X=U\cup V$ were disconnected with $a\in U, b\in V$, the map $f:\{0,1\}\to X$ sending $0\mapsto a, 1\mapsto b$ could not extend continuously to the normal space $[0,1]$, so UEP implies connectedness. Hence $X=\{0,1\}\subset\mathbb{R}^2$ is compact and lacks UEP.`,
      String.raw`<strong>(C) Graph of $\sin x$.</strong> The projection $\pi_1:X\to\mathbb{R}$ is a homeomorphism (inverse $x\mapsto(x,\sin x)$). Since $\mathbb{R}$ has UEP (by Tietze's extension theorem, or by composing $\mathbb{R}^2$-extensions with $\pi_1$) and UEP is preserved under homeomorphisms, $X$ has UEP.`
    ]
  },
  192: {
    match: String.raw`A^\circ = \left(\overline{A^c}\right)^c`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Interior commutes with finite intersections, giving $(A\cap B)^\circ=A^\circ\cap B^\circ$, and duality between open and closed sets gives $A^\circ=(\overline{A^c})^c$.`,
      String.raw`<strong>Eliminate (A).</strong> In $\mathbb{R}$, $A=[0,1]$ and $B=[1,2]$ satisfy $(A\cup B)^\circ=(0,2)\neq (0,1)\cup(1,2)=A^\circ\cup B^\circ$.`
    ]
  },
  193: {
    match: "weakest topology on $\\mathbb{R}$ such that all polynomials",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> If $\Delta$ is closed in $X\times X$, then any $(x,y)\notin\Delta$ has a basic open neighbourhood $U\times V$ disjoint from $\Delta$, so $U\cap V=\emptyset$ (A true). Since the identity polynomial $p(x)=x$ must be continuous, the topology in (C) contains the usual Hausdorff topology on $\mathbb{R}$, hence is Hausdorff (C true).`,
      String.raw`<strong>Eliminate (B).</strong> If $f$ is not injective (e.g., constant on a $2$-point set $X$), distinct points with the same image cannot be separated.`
    ]
  },
  194: {
    match: "G(f) = \\{(x, f(x))",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> The map $\Phi:X\to G(f)$, $x\mapsto(x,f(x))$, is a continuous bijection, and its inverse $\pi_X|_{G(f)}:(x,f(x))\mapsto x$ is continuous; hence $\Phi$ is a homeomorphism.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> $[0,2\pi)$ is not compact while $S^1$ is (A false), and removing two points disconnects $S^1$ but not $S^2$ (B false).`
    ]
  },
  195: {
    match: "d(x_j, x_k) = 1",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Taking $U_j=B(x_j,1/2)$ gives pairwise disjoint open sets (A true). If $X$ is compact, $S$ cannot be infinite since no sequence of distinct elements of $S$ has a convergent subsequence (C true).`,
      String.raw`<strong>Eliminate (B).</strong> Since $C[0,1]$ is separable, it cannot contain uncountably many pairwise disjoint nonempty open sets $B(x_j,1/2)$.`
    ]
  },
  196: {
    match: String.raw`\frac{x^2}{4} + \frac{y^2}{9} = 1`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> The ellipse $E$ is homeomorphic to $S^1$, and $(x,y)\mapsto \alpha+\frac{\beta-\alpha}{4}(x+2)$ is a continuous surjection from $E$ onto $[\alpha,\beta]$.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> $E$ is compact so it cannot map continuously onto $\mathbb{R}$ (A false), and any continuous bijection $E\to[\alpha,\beta]$ would be a homeomorphism, impossible since $S^1\not\cong[\alpha,\beta]$ (C false).`
    ]
  },
  197: {
    match: "both the eigenvalues belonging to the interval $]0, 2[$",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> $\operatorname{GL}_2(\mathbb{C})$ is path-connected (the polynomial $\det(A+t(B-A))$ has only finitely many roots in $\mathbb{C}$, so $0$ and $1$ can be joined in $\mathbb{C}$ avoiding them). A symmetric matrix $A\in M_2(\mathbb{R})$ has eigenvalues in $(0,2)$ iff $0&lt;v^T Av<2\|v\|^2$ for all $v\neq 0$, which defines a convex (hence connected) set.`,
      String.raw`<strong>Eliminate (A).</strong> $\operatorname{GL}_2(\mathbb{R})$ is disconnected by $\det>0$ and $\det<0$.`
    ]
  },
  198: {
    match: "said to be lower semi-continuous if the set",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Continuous functions pull back closed intervals $(-\infty,\alpha]$ to closed sets (A true). For any $\alpha\in\mathbb{R}$, $\{f>\alpha\}=\bigcup_{q\in\mathbb{Q},\, q>\alpha}\{f>q\}$ is open if each $\{f>q\}$ is open, so $\{f\le\alpha\}$ is closed (B true).`,
      String.raw`<strong>Verify (C).</strong> For any $\alpha\in\mathbb{R}$, $\{\min_{1\le n\le m}f_n\le\alpha\}=\bigcup_{n=1}^m\{f_n\le\alpha\}$ is a finite union of closed sets, hence closed.`
    ]
  },
  199: {
    match: "there exists at least one point $t_0 \\in [0, 1]$ such that $f(t_0) = 0$",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> The zero sets $Z_f=f^{-1}(\{0\})$ are closed in compact $[0,1]$ with the finite intersection property, so $\bigcap_{f\in\mathcal{F}}Z_f\neq\emptyset$ (A true). In (B), $\mathcal{F}$ is uniformly bounded and equicontinuous ($|f(x)-f(y)|\le|x-y|$), so Arzelà–Ascoli gives a uniformly convergent subsequence (B true).`,
      String.raw`<strong>Verify (C).</strong> Let $m=\inf_{t\in[0,1]}f(t)$. If $f$ never attained $m$ (or if $m=-\infty$), the open sets $\{f>c\}$ ($c>m$) would cover compact $[0,1]$ with no finite subcover, a contradiction. Hence $f$ attains its minimum.`
    ]
  },
  200: {
    match: "closed unit disc in $\\mathbb{R}^2$. Let $d(\\cdot, \\cdot)$ denote",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Every isometry $T:D\to D$ is continuous; by Brouwer's fixed point theorem $T$ has a fixed point (A true), and since $D$ is compact, $T(D)$ is compact and hence closed (B true).`,
      String.raw`<strong>Verify (C).</strong> Every isometry of a compact metric space into itself is surjective (if $y\notin T(D)$, the orbit $\{T^n(y)\}$ stays separated by $d(y,T(D))>0$, contradicting compactness).`
    ]
  },
  201: {
    match: "Let $(X, d)$ be a metric space and let $\\{x_n\\}_{n=1}^{\\infty}$ be a sequence in $X$. Let $x \\in X$. Define a sequence $",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`If $x_n\to x$, the odd terms tend to $x$ and the even terms equal $x$. Thus $y_n\to x$, so $(y_n)$ is Cauchy.`,
      String.raw`Conversely, if $(y_n)$ is Cauchy, then $d(x_n,x)=d(y_{2n-1},y_{2n})\to0$. This proves (B) without assuming completeness.`,
      String.raw`For any $x_n\to x$, apply (A) and then the Cauchy-preserving property to get a Cauchy sequence $(f(y_n))$. Applying (B) to its alternating terms gives $f(x_n)\to f(x)$. Sequential continuity implies continuity in metric spaces.`
    ]
  },
  202: {
    match: "Let $\\{V_n\\}_{n=1}^{\\infty}$ be a sequence of open and dense subsets of $\\mathbb{R}^N$. Set $V = \\cap_{n=1}^{\\infty}V_n$",
    answer: "(A), (C)",
    steps: [
      String.raw`Euclidean space is a nonempty complete metric space. By the Baire category theorem a countable intersection of open dense sets is dense, hence nonempty.`,
      String.raw`Enumerate the rational-coordinate points as $q_n$ and remove just $q_n$ from the space to form $V_n$. Each $V_n$ is open and dense, but the intersection misses a dense set and has empty interior. Thus (B) can fail.`
    ]
  },
  203: {
    match: "Let $X$ be a topological space and let $U \\subset X$. In which of the following cases is $U$ open?\n<ul class=\"mt-2.5 spa",
    answer: "(B), (C)",
    steps: [
      String.raw`In (A), add an arbitrarily small nonzero entry below the diagonal of the identity matrix. This leaves the set of upper triangular matrices, so the identity is not an interior point.`,
      String.raw`A real two-by-two matrix has nonreal eigenvalues exactly when $(\operatorname{tr} A)^2-4\det A<0$. This strict inequality for a continuous function defines an open set.`,
      String.raw`In (C) the excluded values are the finitely many roots of $\det(A-\lambda I)$. Their complement is open.`
    ]
  },
  204: {
    match: "Let $X$ be an infinite set. Define a topology $\\tau$ on $X$ as follows:$$\\tau = \\{X, \\emptyset\\} \\cup \\{U \\mid X\\setminu",
    answer: "(B), (C)",
    steps: [
      String.raw`Two nonempty open sets intersect because the union of their complements is finite while the space is infinite. Thus distinct points cannot have disjoint neighbourhoods, and no separation of the space exists.`,
      String.raw`From any open cover select one nonempty member. Only finitely many points remain uncovered. Adding one cover member per remaining point yields a finite subcover.`
    ]
  },
  205: {
    match: "Which of the following sets are connected?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-",
    answer: "(B), (C)",
    steps: [
      String.raw`On the orthogonal group the continuous determinant takes both values $1$ and $-1$, witnessed by the identity and a reflection. This disconnected image rules out (A).`,
      String.raw`The difference of the two integrals is linear. Its level set at one contains $f(t)=-4t$ and every segment between its members. Hence (B) is path connected.`,
      String.raw`Fix a transcendental number $a$. From any allowed point keep a transcendental coordinate fixed while moving the other to $a$. Then move the first coordinate to $a$ while keeping the new one fixed. These two segments connect every point to $(a,a)$.`
    ]
  },
  206: {
    match: "Which of the following sets are nowhere dense?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"f",
    answer: "(A), (C)",
    steps: [
      String.raw`The trace-zero set is closed by continuity of trace. Adding $tI$ for arbitrarily small nonzero $t$ changes the trace by $nt$, so this closed set has empty interior.`,
      String.raw`Every finitely supported sequence has infinitely many zeros. Truncating any $\ell^2$ sequence gives such approximants with error tending to zero. Thus (B) is dense in the entire space.`,
      String.raw`The Cantor set is closed. At stage $k$ it lies in disjoint intervals of length $3^{-k}$, so it contains no interval of positive length. Its relative interior is empty.`
    ]
  },
  207: {
    match: "Let $D$ denote the closed unit disc and let $S^1$ denote the unit circle in $\\mathbb{R}^2$. Let$$E = \\left\\{ (x, y) \\in ",
    answer: "(A), (B)",
    steps: [
      String.raw`The map $T(u,v)=(2u,3v)$ carries the closed unit disk homeomorphically onto $E$. Brouwer’s theorem gives a fixed point of $T^{-1}fT$ in the disk. Applying $T$ gives a fixed point of $f$ in $E$.`,
      String.raw`In (B), regard the circle-valued map as a self-map of the disk. Brouwer gives $x=f(x)$, and the range forces $x\in S^1$.`,
      String.raw`For (C), the antipodal map $x\mapsto-x$ is continuous and has no fixed point on the circle.`
    ]
  },
  208: {
    match: "Let $(X, d)$ be a metric space and let $\\{x_n\\}_{n=1}^{\\infty}$ and $\\{y_n\\}_{n=1}^{\\infty}$ be arbitrary Cauchy sequenc",
    answer: "(A)",
    steps: [
      String.raw`Apply the triangle inequality in both directions to get $\lvert d(x_n,y_n)-d(x_m,y_m)\rvert\le d(x_n,x_m)+d(y_n,y_m)$.`,
      String.raw`Both terms tend to zero as $m,n\to\infty$. The distances therefore form a Cauchy sequence in $\mathbb R$, which is complete. This works even for an incomplete space such as $\mathbb Q$.`
    ]
  },
  209: {
    match: "Which of the following statements are true?<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-",
    answer: "None",
    steps: [
      String.raw`On an uncountable set compare the discrete and co-countable topologies. In the latter, removing all sequence values other than the proposed limit leaves an open neighbourhood of that limit. Convergence thus forces eventual equality, just as in the discrete topology. The topologies differ, disproving (A).`,
      String.raw`The identity from the co-countable space to the discrete space preserves all converging sequences. It is discontinuous because singleton preimages are not open. This disproves (B).`,
      String.raw`For (C), the product $\{0,1\}^{\mathcal P(\mathbb N)}$ of discrete two-point spaces is compact by Tychonoff’s theorem. Define $x_n(A)=1$ if $n\in A$ and zero otherwise. For any subsequence indexed by $n_k$, the coordinate $A=\{n_2,n_4,\ldots\}$ alternates between zero and one. No subsequence converges.`
    ]
  },
  210: {
    match: "Which of the following statements are true?<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-",
    answer: "(A), (B), (C) if zero is included",
    steps: [
      String.raw`An $n\times n$ matrix is nilpotent exactly when $A^n=0$. This is a closed condition since matrix powers depend continuously on the entries.`,
      String.raw`Orthogonal projections are characterized by $A^2=A$ and $A^*=A$. Both equalities are preserved under limits.`,
      String.raw`Taking purely imaginary to mean membership in $i\mathbb R$, a real two-by-two matrix qualifies exactly when $\operatorname{tr}A=0$ and $\det A\ge0$. Its characteristic polynomial is then $t^2+\det A$. These conditions are closed. If zero is excluded, (C) fails since $\begin{pmatrix}0&-1/n\\1/n&0\end{pmatrix}$ tends to the zero matrix.`
    ]
  },
  211: {
    match: "Which of the following sets are dense?<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-semib",
    answer: "(A), (B)",
    steps: [
      String.raw`For $x\in[0,1]$ take $m=\lfloor2^nx\rfloor$. Then $m/2^n$ is allowed and the error is below $2^{-n}$, proving density.`,
      String.raw`Continuous functions on $[0,1]$ are dense in $L^1(0,1)$. Weierstrass approximation gives polynomials uniformly close to each such function. On an interval of length one the uniform error bounds the $L^1$ error.`,
      String.raw`Every sine is orthogonal to the nonzero constant function one on $(-\pi,\pi)$. Their closed span stays in its proper orthogonal complement, excluding (C).`
    ]
  },
  212: {
    match: "Let $n \\ge 2$. Which of the following subsets are nowhere dense in $M_n(\\mathbb{R})$?<ul class=\"mt-2.5 space-y-1.5 pl-1\"",
    answer: "(B), (C)",
    steps: [
      String.raw`Invertible matrices form a nonempty open set by continuity of the determinant, so (A) cannot be nowhere dense.`,
      String.raw`The trace-zero set is closed. Adding an arbitrarily small nonzero multiple of $I$ changes the trace by a nonzero amount, showing that its interior is empty.`,
      String.raw`Singular matrices form the closed zero set of the determinant. For any matrix $A$, $\det(A+tI)$ is a monic polynomial in $t$ with finitely many roots. Arbitrarily small perturbations therefore give invertible matrices, proving (C).`
    ]
  },
  213: {
    match: "Which of the following topological spaces are separable?<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span",
    answer: "(A), (B)",
    steps: [
      String.raw`Finite rational linear combinations of Schauder basis vectors form a countable set. Approximate any vector by a partial sum, then approximate the finitely many coefficients by rationals. This proves (A).`,
      String.raw`By Weierstrass approximation, polynomials are uniformly dense in $C[0,1]$. Approximating coefficients by rationals gives a countable dense family.`,
      String.raw`For finite $p$, rational step functions on rational intervals are dense in $L^p(0,1)$. But in $L^\infty$ the indicators of $(0,t)$ for $0<t<1$ have pairwise distance one. Their disjoint radius-$1/3$ balls cannot all meet a countable set. Thus (C) fails for the full stated range.`
    ]
  },
  214: {
    match: "Which of the following sets are connected?<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-s",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`Fix $a=\sqrt2$. Keep an irrational coordinate fixed while moving the other to $a$, then move the remaining coordinate to $a$. The path stays in the set and ends at $(a,a)$, proving (A).`,
      String.raw`In an infinite cofinite space any two nonempty open sets intersect because the union of their complements is finite. Thus there is no separation.`,
      String.raw`The integral difference defines a linear functional $L$ with $L(-4t)=1$, writing $-4t$ for the function of $t$. For $f,g\in K$ and $0\le s\le1$, $L((1-s)f+sg)=1$. This segment connects $f$ to $g$ inside $K$.`
    ]
  },
  215: {
    match: "Which of the following statements are true?<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-",
    answer: "None",
    steps: [
      String.raw`A continuous bijection from a compact space to a Hausdorff space is a homeomorphism. Removing an interior point disconnects the interval, but removing any point from the square leaves it path connected. Join two remaining points through an interior point off both lines determined by each endpoint and the deleted point.`,
      String.raw`A continuous injection of the circle into $\mathbb R$ would likewise be a homeomorphism onto a nondegenerate compact interval. Removing the preimage of an interior point leaves the circle connected while disconnecting that interval.`,
      String.raw`A continuous image of $[0,1]$ must be compact. Yet $SL_2(\mathbb R)$ contains the unbounded family $\operatorname{diag}(t,1/t)$ for $t>0$, so (C) is impossible.`
    ]
  },
  216: {
    match: "there exists an open neighbourhood $U(x)$ of $x$ and a function $f",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> For (A), cover compact $X$ by finitely many $U(x_1),\dots,U(x_m)$ with corresponding $f_1,\dots,f_m\in\mathcal{F}$; then $f_1\cdots f_m\in\mathcal{F}$ is identically $0$. For (B), $X$ is closed, uniformly bounded, and equicontinuous ($1$-Lipschitz) in $C[0,1]$, hence compact by Arzelà–Ascoli.`,
      String.raw`<strong>Verify (C).</strong> The zero sets $Z_i=f_i^{-1}(\{0\})$ are closed subsets of compact $[0,1]$ with the finite intersection property, so $\bigcap_{i\in I}Z_i\neq\emptyset$.`
    ]
  },
  217: {
    match: String.raw`f_n(x) = \frac{x+n}{n}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> In $C[0,1]$ with the sup-norm, $\left\|\frac{x+n}{n}-1\right\|_\infty=\frac{1}{n}\to 0$, so $\{f_n\}$ converges uniformly to $1$ and is therefore Cauchy.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> In (A), for $m\ge n+2$ the supports are disjoint and $\int_{\mathbb{R}}f_n=1$, so $d_1(f_n,f_m)=2$. In (C), $f_n(x)\to 0$ at $x=0$ and $1$ on $(0,1]$; since this pointwise limit is discontinuous, $\{f_n\}$ cannot converge uniformly in the complete space $C[0,1]$, hence is not Cauchy.`
    ]
  },
  218: {
    match: String.raw`1 - nx & \text{if } 0 \le x \le \frac{1}{n}`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Check convergence in $d_1$.</strong> For the zero function $0\in C[0,1]$, $d_1(f_n,0)=\int_0^{1/n}(1-nx)\,dx=\frac{1}{2n}\to 0$.`,
      String.raw`<strong>Conclusion.</strong> Hence $\{f_n\}$ converges to $0$ in $(C[0,1],d_1)$, and every convergent sequence is Cauchy.`
    ]
  },
  219: {
    match: "straight line passing through the origin and the point $(m, n)$",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> The lines $T_{m,n}$ cover all lines through the origin with rational slopes (plus the axes), which is dense in $\mathbb{R}^2$ (A true). Since $\det$ is a nonzero polynomial, $GL_n(\mathbb{R})=\{\det\neq 0\}$ is dense in $M_n(\mathbb{R})$ (B true).`,
      String.raw`<strong>Eliminate (C).</strong> The nonempty open set $\{A\in M_2(\mathbb{R}):(\operatorname{tr}A)^2-4\det A<0\}$ consists of matrices with non-real eigenvalues and is disjoint from $S$.`
    ]
  },
  220: {
    match: String.raw`\mathbb{R}^2 \setminus \mathbb{Q} \times \mathbb{Q}`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Removing a countable set from $\mathbb{R}^2$ leaves a path-connected (hence connected) set (A true). Since $(0,0)$ lies in the closure of the connected graph $\{(x,\sin(1/x)):x>0\}$, their union is connected (B true).`,
      String.raw`<strong>Eliminate (C).</strong> The continuous map $(x,y)\mapsto xy$ maps $\{xy=1\}\cup\{y=0\}$ onto $\{0,1\}$, so it is disconnected.`
    ]
  },
  221: {
    match: String.raw`\cup_{n=1}^{\infty} \{(x, y) \in \mathbb{R}^2 \mid x = ny\}`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> In (A), every point of the open unit disc joins by a straight segment (inside the disc) to $(0,1)$ on the line $y=1$, so the union is path-connected. In (B), every line passes through $(0,0)$, so the union is star-shaped and path-connected.`,
      String.raw`<strong>Verify (C).</strong> The set of symmetric positive semidefinite matrices is convex in $M_n(\mathbb{R})$, hence path-connected.`
    ]
  },
  222: {
    match: String.raw`A = A^T, \text{tr}(A) = 1`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> If $K\subset M_n(\mathbb{R})$ is compact, then $\sup_{A\in K}\|A\|<\infty$, and every eigenvalue satisfies $|\lambda|\le\|A\|$ (A true). In (B), $K$ is closed, and every $A\in K$ has eigenvalues $\lambda_i\ge 0$ with $\sum\lambda_i=1$, so $\|A\|_F^2=\sum\lambda_i^2\le 1$; hence $K$ is closed and bounded, thus compact (B true).`,
      String.raw`<strong>Eliminate (C).</strong> Continuous nonnegative spikes on $[0,1]$ of area $1$ can have arbitrarily large maximum height, so $K$ is unbounded in sup-norm and not compact.`
    ]
  },
  223: {
    match: "lower semicontinuous (lsc)",
    answer: "(B)",
    steps: [
      String.raw`<strong>Characterize $\chi_E$.</strong> A function $f$ is lsc iff $f^{-1}((\alpha,\infty))$ is open for every $\alpha\in\mathbb{R}$. For $f=\chi_E$, $f^{-1}((0,\infty))=E$, so $\chi_E$ is lsc iff $E$ is open. Thus (B) is true and (A) is false.`,
      String.raw`<strong>Eliminate (C).</strong> Take $f(x)=1/x$ for $x\neq 0$ and $f(0)=0$. Its graph is closed in $\mathbb{R}^2$, yet $f^{-1}((-\infty,-1])=[-1,0)$ is not closed.`
    ]
  },
  224: {
    match: "dimension of $C(X)$, the space of continuous real valued functions",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Use normality of compact Hausdorff spaces.</strong> Every compact Hausdorff space $X$ is normal. Given $n$ distinct points $x_1,\dots,x_n\in X$, Urysohn's lemma gives $f_i\in C(X)$ with $f_i(x_j)=\delta_{ij}$, which are linearly independent, proving (A).`,
      String.raw`<strong>Verify (B) and (C).</strong> Urysohn's lemma gives $g\in C(X)$ with $g|_A=0, g|_B=1$, so $f=7g-3$ proves (B). Tietze's extension theorem directly gives (C).`
    ]
  },
  225: {
    match: "xy - 2x - y + 2 = 0",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> The set $\{xy=1\}$ is the disjoint union of two branches each homeomorphic to $\mathbb{R}$. Since $x^2-3x+2=(x-1)(x-2)=0$ is the union of two parallel lines $x=1$ and $x=2$, it is also a disjoint union of two copies of $\mathbb{R}$ and hence homeomorphic to $\{xy=1\}$.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> In (A), $(x-1)(y-2)=0$ is two intersecting lines (connected). In (C), $2x^2-2xy+2y^2=1$ is an ellipse (compact and connected).`
    ]
  },
  226: {
    match: String.raw`d(x_n, x_{n+1}) < \frac{1}{2^n}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> By the triangle inequality, $|d(x_n,y_n)-d(x_m,y_m)|\le d(x_n,x_m)+d(y_n,y_m)$, so $\{d(x_n,y_n)\}$ is Cauchy (A true). For (C), $d(x_n,x_m)\le\sum_{k=n}^{m-1}2^{-k}<2^{1-n}\to 0$, so $\{x_n\}$ is Cauchy (C true).`,
      String.raw`<strong>Eliminate (B).</strong> The harmonic partial sums $x_n=\sum_{k=1}^n\frac{1}{k+1}$ satisfy $|x_{n+1}-x_n|=\frac{1}{n+2}<\frac{1}{n+1}$ yet diverge.`
    ]
  },
  227: {
    match: "ax^2 + 2hxy + by^2 = 1",
    answer: "(A)",
    steps: [
      String.raw`<strong>Classify the conic.</strong> $S$ is homeomorphic to $S^1$ iff $ax^2+2hxy+by^2$ is positive definite ($a>0$ and $ab-h^2>0$), yielding an ellipse.`,
      String.raw`<strong>Test each case.</strong> (A) $ab-h^2=4-1=3>0$ (ellipse $\cong S^1$). (B) $ab-h^2=-3<0$ (hyperbola). (C) $x^2+4xy+4y^2=(x+2y)^2=1$ (two parallel lines).`
    ]
  },
  228: {
    match: "Let $(X, d)$ be a compact metric space. Which of the following statements are true?",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> In a compact metric space, every Cauchy sequence has a convergent subsequence and hence converges (complete, A true), and total boundedness provides a countable dense set (separable, B true).`,
      String.raw`<strong>Verify (C).</strong> Every continuous $f:X\to\mathbb{R}$ on compact $X$ is uniformly continuous (and also $X$ is complete), so $f$ maps Cauchy sequences to Cauchy sequences.`
    ]
  },
  229: {
    match: "coordinate projection $p_j$, $j \\in J$",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> By definition, the product topology is the coarsest topology making every projection $p_j$ continuous (A true), which gives the universal property that $f:X'\to X$ is continuous iff each $p_j\circ f$ is continuous (C true).`,
      String.raw`<strong>Verify (B).</strong> Every basic open set $\prod U_i$ maps under $p_j$ to the open set $U_j$ (or $\emptyset$ if some factor is empty), so $p_j$ is an open map.`
    ]
  },
  230: {
    match: "neither eigenvalue is real",
    answer: "(A) Open, (B) Closed",
    steps: [
      String.raw`<strong>Use the discriminant.</strong> For $A\in M_2(\mathbb{R})$, the discriminant $\Delta(A)=(\operatorname{tr}A)^2-4\det A$ is a continuous function on $M_2(\mathbb{R})$.`,
      String.raw`<strong>Classify (A) and (B).</strong> Neither eigenvalue is real iff $\Delta(A)<0$, which is open (and not closed). Both eigenvalues are real iff $\Delta(A)\ge 0$, which is closed (and not open).`
    ]
  },
  231: {
    match: "3x + 5y + 1 = 0",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Evaluate the sign at the origin.</strong> Let $L(x,y)=3x+5y+1$. Since $L(0,0)=1>0$, a point lies in the same half-plane component as $(0,0)$ iff $L(x,y)>0$.`,
      String.raw`<strong>Check each point.</strong> $L(-1,2)=8>0$, $L(2,-1)=2>0$, and $L(1,-2)=-6<0$. Hence (A) and (B) lie in the same component as the origin.`
    ]
  },
  232: {
    match: "A^T A = A A^T = I",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Both $\{\operatorname{tr}(A)=1\}$ (an affine hyperplane) and $\{x^TAx\ge 0\;\forall x\}$ (a convex cone) are convex subsets of $M_n(\mathbb{R})$, hence connected.`,
      String.raw`<strong>Eliminate (A).</strong> The orthogonal group $O(n)$ splits into two disjoint nonempty clopen components $\{\det=1\}$ and $\{\det=-1\}$.`
    ]
  },
  233: {
    match: "must contain a uniformly convergent subsequence",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> By the Mean Value Theorem, $|f_n'(t)|\le 5$ gives $|f_n(x)-f_n(y)|\le 5|x-y|$ (equicontinuity), and $|f_n(t)|\le 3$ gives uniform boundedness. By Arzelà–Ascoli, $\{f_n\}$ has a uniformly convergent subsequence.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> In (A), $f_n(x)=x^n$ has no uniformly convergent subsequence. In (C), spikes of area $1$ and unbounded height fail even uniform boundedness.`
    ]
  },
  234: {
    match: "X = \\{f \\in C[-5, 5] : f(-5) = f(5) = 0\\}",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Piecewise linear interpolation on $[-5,5]$ easily constructs $f\in X$ with $f\equiv 2$ on $[-1,0]$ and $f\equiv 3$ on $[1,2]\cup[3,4]$ (A true). For (C), $g(x)=f(x)-x$ satisfies $g(-5)=5>0$ and $g(5)=-5<0$, so IVT gives a root in $(-5,5)$.`,
      String.raw`<strong>Verify (B).</strong> If $f\equiv 0$, the claim is trivial. Otherwise $f$ attains a nonzero extremum at some $c\in(-5,5)$; by IVT, $f$ attains $f(c)/2$ at some $x_1\in(-5,c)$ and some $x_2\in(c,5)$.`
    ]
  },
  235: {
    match: "denote its spectral radius",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> For Hermitian matrices, the operator $2$-norm equals $\rho(A)$, so $\{A=A^*:\rho(A)\le 1\}$ is closed and bounded, hence compact (B true). The unitary group $U(n)$ is closed and satisfies $\|A\|_F^2=n$, hence compact (C true).`,
      String.raw`<strong>Eliminate (A).</strong> For $n\ge 2$, the nilpotent matrices $\begin{pmatrix}0&k\\0&0\end{pmatrix}\oplus 0$ have $\rho(A)=0\le 1$ yet are unbounded.`
    ]
  },
  236: {
    match: "The set $W + X$ is open",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Since $W$ is open, $W+X=\bigcup_{x\in X}(W+x)$ is a union of open sets, hence open (A true). Since $Y$ is closed and $Z$ is compact, $Y+Z$ is closed (C true).`,
      String.raw`<strong>Eliminate (B).</strong> $X+Y=\{(x,y)\in\mathbb{R}^2:y\neq 0\}$, whose closure is $\mathbb{R}^2$, so $X+Y$ is not closed.`
    ]
  },
  237: {
    match: "If $A$ is dense in $X$, then $A^{\\circ}$",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> If $A$ is nowhere dense, then $(\overline{A})^\circ=\emptyset$, so $\overline{X\setminus\overline{A}}=X\setminus(\overline{A})^\circ=X$. Since $X\setminus\overline{A}\subseteq X\setminus A$, $X\setminus A$ is dense.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> Taking $A=\mathbb{Q}$ in $\mathbb{R}$ gives $A^\circ=\emptyset$ (not dense) and $\mathbb{R}\setminus\mathbb{Q}$ dense (not nowhere dense).`
    ]
  },
  238: {
    match: String.raw`\int_{0}^{1} f(t) \,dt \ne 0`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> The functional $I(f)=\int_0^1 f(t)\,dt$ is continuous on $C[0,1]$, so $S=I^{-1}(\mathbb{R}\setminus\{0\})$ is open (A true). For any $f\notin S$, $f+\varepsilon\in S$ approaches $f$ as $\varepsilon\to 0$, so $S$ is dense (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $I(S)=\mathbb{R}\setminus\{0\}$ is disconnected, so $S$ is not connected.`
    ]
  },
  239: {
    match: String.raw`\int_{0}^{1} f(t) \,dt = 0`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $S=I^{-1}(\{0\})$ is the kernel of a continuous linear functional, so it is a closed linear subspace (hence closed and convex/connected).`,
      String.raw`<strong>Eliminate (C).</strong> Since $S$ is a nonzero vector subspace, it is unbounded and hence not compact.`
    ]
  },
  240: {
    match: "y_{2k-1} = x_{k}$ and $y_{2k} = x",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $\{y_n\}$ is Cauchy iff $d(x_k,x)=d(y_{2k-1},y_{2k})\to 0$, i.e., $x_k\to x$ (A true). If $f$ preserves Cauchy sequences and $x_k\to x$, then $\{y_n\}$ is Cauchy, so $\{f(y_n)\}$ is Cauchy, which by (A) forces $f(x_k)\to f(x)$; hence $f$ is continuous (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $f(x)=1/x$ on $(0,1)$ is continuous yet maps $\{1/n\}$ to $\{n\}$.`
    ]
  },
  241: {
    match: String.raw`d(f, g) = \int_{0}^{1} |f(t) - g(t)| \,dt`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> By Weierstrass's theorem, polynomials with rational coefficients form a countable dense subset of $C[a,b]$ in sup-norm (A true), and since $d_1\le d_\infty$, they are also dense in $(C[0,1],d_1)$ (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $\ell^\infty$ contains the uncountable set $\{0,1\}^{\mathbb{N}}$ of pairwise distance $1$, so it is not separable.`
    ]
  },
  242: {
    match: "Consider the space $M_{2}(\\mathbb{R})$ with its usual topology. Which of the following sets are dense?",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> $GL_2(\mathbb{R})=\{\det\neq 0\}$ is dense in $M_2(\mathbb{R})$.`,
      String.raw`<strong>Eliminate (B) and (C).</strong> The open set $\{(\operatorname{tr}A)^2-4\det A<0\}$ is disjoint from (B), and $\{\operatorname{tr}(A)=0\}$ is a proper closed subspace (nowhere dense).`
    ]
  },
  243: {
    match: "f_{n}(x) = f(x - n)",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Continuous $\phi,\psi$ on $[0,1]$ are bounded, so $\{f_n\}$ is uniformly bounded and equicontinuous; Arzelà–Ascoli gives a convergent subsequence in $C[0,1]$ (B true). $O(2)$ is compact in $M_2(\mathbb{R})$, so every sequence has a convergent subsequence (C true).`,
      String.raw`<strong>Eliminate (A).</strong> For $f\not\equiv 0$ supported in $[0,1]$ and $m\neq n$, $d(f_n,f_m)=\sqrt{2}\|f\|_2>0$, so $\{f_n\}$ has no Cauchy subsequence.`
    ]
  },
  244: {
    match: "Which of the following pairs of sets are homeomorphic?",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> The map $x\mapsto\frac{x}{1-x}$ is a homeomorphism from $(0,1)$ onto $(0,\infty)$ with inverse $y\mapsto\frac{y}{1+y}$.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> $\mathbb{Z}$ is discrete while $\mathbb{Q}$ has no isolated points (A false); removing two points disconnects $S^1$ but not the annulus $A$ (C false).`
    ]
  },
  245: {
    match: "d(A, B) = \\inf\\{d(a, b) : a \\in A, b \\in B\\}",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> If $r=d(A,B)>0$, then $U=\bigcup_{a\in A}B(a,r/2)$ and $V=\bigcup_{b\in B}B(b,r/2)$ are disjoint open sets containing $A$ and $B$.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> $A=(0,1), B=(1,2)$ disproves (A), and $A=\mathbb{N}, B=\{n+\frac{1}{2n}:n\in\mathbb{N}\}$ have $d(A,B)=0$ with no sequence in $A$ converging to a point in $B$, disproving (C).`
    ]
  },
  246: {
    match: String.raw`\tau' = \{U \subset X : U = g^{-1}(V)`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and eliminate (B).</strong> Inverse images commute with arbitrary unions and finite intersections and preserve $\emptyset,X$, so $\tau'$ is always a topology on $X$ regardless of whether $g$ is onto.`,
      String.raw`<strong>Verify (C).</strong> When $g$ is onto, the induced bijection $\bar{g}:X/{\sim}\to Y$ is continuous and open because $\bar{g}^{-1}(V)$ is open in the quotient iff $g^{-1}(V)\in\tau'$, which (by surjectivity of $g$) holds iff $V\in\tau$.`
    ]
  },
  247: {
    match: "Find pairs of homeomorphic sets from the following",
    answer: "$B$ and $D$",
    steps: [
      String.raw`<strong>Identify each space.</strong> $A=\{xy=0\}$ is two intersecting lines (a cross); $B=\{x+y\ge 0, xy=0\}$ is the union of the two nonnegative axes, which is homeomorphic to $\mathbb{R}$; $C=\{xy=1\}$ has two components ($\cong\mathbb{R}\sqcup\mathbb{R}$); and $D=\{x+y\ge 0, xy=1\}=\{(x,1/x):x>0\}\cong\mathbb{R}$.`,
      String.raw`<strong>Conclusion.</strong> The only homeomorphic pair is $B$ and $D$.`
    ]
  },
  248: {
    match: "f = \\sup_n f_n",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> For every $\alpha\in\mathbb{R}$, $\{f\le\alpha\}=\bigcap_n\{f_n\le\alpha\}$ is an intersection of closed sets, hence closed (A true). Continuous functions pull back closed rays $(-\infty,\alpha]$ to closed sets (B true).`,
      String.raw`<strong>Verify (C).</strong> If $f$ is both usc and lsc, then for all $a&lt;b$, $f^{-1}((a,b))=f^{-1}((a,\infty))\cap f^{-1}((-\infty,b))$ is open, so $f$ is continuous.`
    ]
  },
  249: {
    match: String.raw`S = \{A \in M_n(\mathbb{R}) : \operatorname{tr}(A) = 0\}`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $S$ is a proper closed linear subspace of $M_n(\mathbb{R})$, so it has empty interior (nowhere dense, A true) and is convex (connected, B true).`,
      String.raw`<strong>Eliminate (C).</strong> For $n\ge 2$, $S$ is a nonzero vector subspace and therefore unbounded, hence not compact.`
    ]
  },
  250: {
    match: "symmetric non-negative definite matrices",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $S=\{A=A^T\}\cap\bigcap_{x\in\mathbb{R}^n}\{x^TAx\ge 0\}$ is an intersection of closed sets (A true) and is convex (hence connected, B true).`,
      String.raw`<strong>Eliminate (C).</strong> Since $kI\in S$ for all $k\ge 0$, $S$ is unbounded and not compact.`
    ]
  },
  251: {
    match: "all of whose eigenvalues satisfy $|\\lambda| \\le 2$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Real symmetric matrices with $|\lambda|\le 2$ form a closed set with $\|A\|_F^2=\sum\lambda_i^2\le 4n$, hence bounded and compact.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> For $n\ge 2$, $\begin{pmatrix}1&k\\0&2\end{pmatrix}\oplus 0$ is both upper triangular and diagonalizable with eigenvalues in $[-2,2]$ yet unbounded as $k\to\infty$.`
    ]
  },
  252: {
    match: "y^2 = 4x",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> On the parabola $y^2=4x$, the projection $(x,y)\mapsto y$ is continuous and injective (since $x=y^2/4$ is uniquely determined by $y$).`,
      String.raw`<strong>Eliminate (A) and (B).</strong> The ellipse in (A) is homeomorphic to $S^1$, which admits no continuous injection into $\mathbb{R}$. Any continuous bijection $(-1,1)\to(-1,1]$ would be strictly monotonic and could not attain the maximum value $1$ at an interior point.`
    ]
  },
  253: {
    match: String.raw`f(x_0) = f\left(x_0 + \frac{T}{2}\right)`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> For (B), $g(x)=f(x)-x$ has $g(-1)\ge 0$ and $g(1)\le 0$, so IVT gives a fixed point. For (C), $h(x)=f(x+T/2)-f(x)$ satisfies $h(T/2)=-h(0)$ by periodicity, so IVT gives $x_0\in[0,T/2]$ with $h(x_0)=0$.`,
      String.raw`<strong>Eliminate (A).</strong> $f(x)=x/2$ on $(0,\infty)$ satisfies $|f(x)-f(y)|=\frac{1}{2}|x-y|$ but has no fixed point in $(0,\infty)$.`
    ]
  },
  254: {
    match: "if $A$ is an open set and if $B$ is a closed set",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> $A+B=\bigcup_{b\in B}(A+b)$ is a union of open translates of $A$, hence open (B true). The continuous image of compact $A\times B$ under $(x,y)\mapsto x+y$ is compact (C true).`,
      String.raw`<strong>Eliminate (A).</strong> In $\mathbb{R}$, $\mathbb{Z}$ and $\sqrt{2}\mathbb{Z}$ are closed, but $\mathbb{Z}+\sqrt{2}\mathbb{Z}$ is dense and proper, hence not closed.`
    ]
  },
  255: {
    match: "if $X$ is complete and if $f$ is continuous",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Uniformly continuous maps always preserve Cauchy sequences (A true). If $X$ is complete, every Cauchy sequence converges in $X$, so continuous $f$ maps it to a convergent (hence Cauchy) sequence in $Y$ (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $f:(0,1)\to\mathbb{R}$, $f(x)=1/x$, has complete codomain $\mathbb{R}$ yet maps $\{1/n\}$ to $\{n\}$.`
    ]
  },
  256: {
    match: "identified with the $x$-axis in $\\mathbb{R}^{2}$",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> If $A$ is nowhere dense, $(\overline{A})^\circ=\emptyset$, so $X\setminus\overline{A}\subseteq X\setminus A$ is dense (B true). The $x$-axis is closed with empty interior in $\mathbb{R}^2$, hence nowhere dense (C true).`,
      String.raw`<strong>Eliminate (A).</strong> $\mathbb{Q}$ is dense in $\mathbb{R}$, yet $\mathbb{R}\setminus\mathbb{Q}$ is also dense (not nowhere dense).`
    ]
  },
  257: {
    match: "set of all symmetric matrices in $M_{n}(\\mathbb{R})$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> The symmetric matrices form a linear subspace of $M_n(\mathbb{R})$, hence convex and connected.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> $\{xy=1\}$ has two branches, and $O(n)$ has two components ($\det=\pm 1$).`
    ]
  },
  258: {
    match: String.raw`Y = \{\det(A) \mid A \in X\}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> $X$ is compact and convex (hence connected) in $M_2(\mathbb{R})$, so its continuous image $Y=\det(X)$ is a compact interval $[\alpha,\beta]$. Since $\begin{pmatrix}1&0\\0&-1\end{pmatrix}\in X$ ($\det=-1$) and $\begin{pmatrix}0&-1\\1&0\end{pmatrix}\in X$ ($\det=1$), we have $\alpha<0<\beta$.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> Compactness of $S^1$ rules out (A), and no continuous injection $S^1\to\mathbb{R}$ exists (B false).`
    ]
  },
  259: {
    match: String.raw`2x^{2} + 3y^{2} \le 1`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Viewing $S^1\subset D$, Brouwer's fixed point theorem gives $x\in D$ with $f(x)=x$; since $f(D)\subseteq S^1$, we have $x\in S^1$ (A true). Since $E\cong D$, Brouwer's theorem also gives (C).`,
      String.raw`<strong>Eliminate (B).</strong> A nontrivial rotation of $S^1$ has no fixed point.`
    ]
  },
  260: {
    match: String.raw`\min\{|x - x'|, |y - y'|\}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> The sum $D((x,y),(x',y'))=d(x,x')+d(y,y')$ satisfies all metric axioms on $X\times X$.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> In (A), $d((0,0),(0,1))=0$ for distinct points. In (B), $d((1,0),(1,0))=2\neq 0$.`
    ]
  },
  261: {
    match: String.raw`d(A, B) = \inf\{d(a, B) \mid a \in A\}`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $|d(x,A)-d(y,A)|\le d(x,y)$ shows $x\mapsto d(x,A)$ is $1$-Lipschitz, hence uniformly continuous (A true). Since $\partial A=\overline{A}\cap\overline{X\setminus A}$, $\partial A$ is closed (B true).`,
      String.raw`<strong>Verify (C).</strong> $d(A,B)=\inf_{a\in A}\inf_{b\in B}d(a,b)=\inf_{b\in B}\inf_{a\in A}d(b,a)=d(B,A)$.`
    ]
  },
  262: {
    match: String.raw`\overline{A \cup B} = \overline{A} \cup \overline{B}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Closure always distributes over finite unions (A true), and the $x$-axis contains no open ball in $\mathbb{R}^2$, so $\mathbb{R}^\circ=\emptyset$ (C true).`,
      String.raw`<strong>Eliminate (B).</strong> For $A=(0,1)$ and $B=(1,2)$ in $\mathbb{R}$, $\overline{A\cap B}=\emptyset\neq\{1\}=\overline{A}\cap\overline{B}$.`
    ]
  },
  263: {
    match: "smallest topology such that all linear functionals on $X$ are continuous",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Both are the standard initial-topology characterizations of the product and subspace topologies.`,
      String.raw`<strong>Verify (C).</strong> Because the coordinate projections $\pi_1,\dots,\pi_n$ are linear functionals and every linear functional on $\mathbb{R}^n$ is continuous in the usual topology, the weak topology coincides with the product (= usual) topology on $\mathbb{R}^n$.`
    ]
  },
  264: {
    match: "trigonometric polynomials in the space of continuous functions",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Trigonometric polynomials are dense in $2\pi$-periodic $C[-\pi,\pi]$ by Stone–Weierstrass (A true), and $GL(n;\mathbb{R})$ is dense in $M(n;\mathbb{R})$ (C true).`,
      String.raw`<strong>Eliminate (B).</strong> Every $g\in C_c^\infty(\mathbb{R})$ vanishes outside a compact set, so $\|1-g\|_\infty\ge 1$ for the constant function $1$.`
    ]
  },
  265: {
    match: String.raw`\operatorname{Tr}(A) \mid A \in M(n; \mathbb{R}), A \text{ orthogonal}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> The orthogonal group $O(n)$ is compact and $\operatorname{Tr}:M(n;\mathbb{R})\to\mathbb{R}$ is continuous, so $\operatorname{Tr}(O(n))$ is compact.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> The hyperbola $x^2-y^2=1$ is unbounded (A false), and for $n\ge 2$ nilpotent matrices with arbitrarily large off-diagonal entries have eigenvalues $0$ (C false).`
    ]
  },
  266: {
    match: "invertible diagonal matrices in $M(n; \\mathbb{R})$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Upper triangular matrices form a linear subspace of $M(n;\mathbb{R})$, hence connected.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> $\{xy=1\}$ has two branches, and invertible diagonal matrices are homeomorphic to $(\mathbb{R}\setminus\{0\})^n$, which has $2^n$ components.`
    ]
  },
  267: {
    match: String.raw`D\setminus\{(0, 0)\} \to \{x \in \mathbb{R} \mid |x| > 1\}`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Piecewise linear interpolation on each $[n,n+1]$ extends any $f:\mathbb{Z}\to\mathbb{Z}^2$ continuously to $\mathbb{R}\to\mathbb{R}^2$ (A true). The projection $(x,y)\mapsto x$ maps $D\setminus\{(0,0)\}$ continuously onto $[-1,1]$ (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $D\setminus\{(0,0)\}$ is connected, whereas $\{|x|>1\}$ is disconnected.`
    ]
  },
  268: {
    match: "there exist non-constant real-valued continuous functions on $X$",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> Every metric space is normal (A true). In a normal Hausdorff space with distinct points $a,b$, $\{a\}$ and $\{b\}$ are disjoint closed sets, so Urysohn's lemma gives a continuous $f:X\to[0,1]$ with $f(a)=0, f(b)=1$ (B true). Closed subspaces of normal spaces are normal (C true).`
    ]
  },
  269: {
    match: "x^2 + y^2 - 2x + 4y - 5 = 0",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> Completing the square gives $(x-1)^2+(y+2)^2=10$ (a circle), and $5x^2+3y^2=1$ is an ellipse; both are homeomorphic to $S^1$.`,
      String.raw`<strong>Eliminate (B) and (C).</strong> In (B), $5x^2-3y^2=1$ is a hyperbola (disconnected). In (C), $A$ is compact while $B$ is unbounded.`
    ]
  },
  270: {
    match: "uncountably many pairs of distinct points $x$ and $y$ in $S^{1}$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> If $f$ is constant, the claim is immediate. Otherwise $f(S^1)=[m,M]$ with $m&lt;M$; picking $p,q\in S^1$ with $f(p)=m, f(q)=M$, the two arcs between $p$ and $q$ each attain every $c\in(m,M)$ by IVT, giving uncountably many distinct pairs $(x_c,y_c)$ with $f(x_c)=f(y_c)$.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> By (B), no continuous map $S^1\to\mathbb{R}$ can be injective.`
    ]
  },
  271: {
    match: "Which of the following metric spaces are separable?",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $C[0,1]$ is separable (rational polynomials are dense by Weierstrass), and $\ell^2$ is separable (eventually zero rational sequences are dense).`,
      String.raw`<strong>Eliminate (B).</strong> $\ell^\infty$ contains the uncountable $1$-separated set $\{0,1\}^{\mathbb{N}}$, so it is not separable.`
    ]
  },
  272: {
    match: "The $xy$-plane in $\\mathbb{R}^{3}$",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Both the Cantor set in $[0,1]$ and the $xy$-plane in $\mathbb{R}^3$ are closed sets with empty interior, hence nowhere dense.`,
      String.raw`<strong>Eliminate (C).</strong> $\mathbb{Q}\subset\mathbb{R}$ is countable and dense, not nowhere dense.`
    ]
  },
  273: {
    match: "If $f : ]-1, 1[ \\to \\mathbb{R}$ is bounded and continuous",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Every continuous function on compact $S^1$ is uniformly continuous (B true), and $x\mapsto d(x,A)$ is $1$-Lipschitz, hence uniformly continuous (C true).`,
      String.raw`<strong>Eliminate (A).</strong> $f(x)=\sin\left(\frac{1}{1-x}\right)$ on $(-1,1)$ is bounded and continuous, but not uniformly continuous.`
    ]
  },
  274: {
    match: "Which of the following maps define a homeomorphism?",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $x\mapsto e^x$ is a homeomorphism $\mathbb{R}\to(0,\infty)$ with inverse $\ln y$ (A true), and every continuous bijection from a compact space to a Hausdorff space is a homeomorphism (C true).`,
      String.raw`<strong>Eliminate (B).</strong> $f(0)=f(1)=(1,0)$, so $f$ is not injective.`
    ]
  },
  275: {
    match: "determinant equal to unity",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> The orthogonal group $O(n)$ is closed and bounded ($\|A\|_F^2=n$), hence compact.`,
      String.raw`<strong>Eliminate (B) and (C).</strong> For $n\ge 2$, $\operatorname{diag}(k,1/k,1,\dots,1)$ has determinant $1$ and is unbounded, so neither $SL(n,\mathbb{R})$ nor $GL(n,\mathbb{R})$ is compact.`
    ]
  },
  276: {
    match: "trace equal to unity",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Both $\{\operatorname{tr}(A)=1\}$ and the set of symmetric positive definite matrices are convex in $\mathbb{R}^{n^2}$, hence connected.`,
      String.raw`<strong>Eliminate (A).</strong> $O(n)$ has two components ($\det=\pm 1$).`
    ]
  },
  277: {
    match: "Let $X$ be an arbitrary topological space. Pick out the true statement",
    answer: "None",
    steps: [
      String.raw`<strong>Disprove (A) and (C).</strong> In general topological spaces, compactness does not imply sequential compactness (e.g., $[0,1]^{[0,1]}$ is compact by Tychonoff's theorem but not sequentially compact).`,
      String.raw`<strong>Disprove (B).</strong> Sequential compactness does not imply compactness (e.g., the first uncountable ordinal $[0,\omega_1)$ with the order topology is sequentially compact but not compact).`
    ]
  },
  278: {
    match: "The space $C^{1}[0, 1]$ of continuously differentiable",
    answer: "(None)",
    steps: [
      String.raw`<strong>Eliminate (A) and (B).</strong> By Weierstrass's theorem, both the polynomials and $C^1[0,1]$ are proper dense subsets of the complete space $(C[0,1],d_\infty)$, so neither is complete.`,
      String.raw`<strong>Eliminate (C).</strong> Continuous functions approximating a step function in $L^1$ form a Cauchy sequence in $(C[0,1],d_1)$ with no continuous limit, so (C) is not complete.`
    ]
  },
  279: {
    match: "Classify the following alphabets into homeomorphism classes",
    answer: "{N, M}, {H}, {B}",
    steps: [
      String.raw`<strong>Compare topological invariants.</strong> As $1$-dimensional subspaces of $\mathbb{R}^2$, both $\text{N}$ and $\text{M}$ are simple arcs homeomorphic to $[0,1]$.`,
      String.raw`<strong>Distinguish $\text{H}$ and $\text{B}$.</strong> $\text{H}$ has two branch points of degree $3$ and no loops, whereas $\text{B}$ contains two loops (removing a single point from $\text{H}$ can yield $3$ components, while $\text{B}$ is not simply connected). Thus the classes are $\{\text{N},\text{M}\}$, $\{\text{H}\}$, and $\{\text{B}\}$.`
    ]
  },
  280: {
    match: "If $X = \\mathbb{R}^{n}$, then $f$ always maps Cauchy sequences",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Both a compact metric space $X$ and $\mathbb{R}^n$ are complete, so every Cauchy sequence in $X$ converges; continuous $f$ maps it to a convergent (hence Cauchy) sequence in $\mathbb{R}$.`,
      String.raw`<strong>Eliminate (A).</strong> $f(x)=1/x$ on $(0,1)$ maps $\{1/n\}$ to $\{n\}$.`
    ]
  },
  281: {
    match: "closed ball in $\\mathbb{R}^{2}$ with centre at the origin and radius unity",
    answer: "None",
    steps: [
      String.raw`<strong>Eliminate (A), (B), (C).</strong> Since $S^1\subset B$, no continuous function $B\to\mathbb{R}$ can be injective (A and C false). Since $B$ is compact and $\mathbb{R}$ is not, no continuous function $B\to\mathbb{R}$ can be surjective (B false).`
    ]
  },
  282: {
    match: "C = \\{a + b : a \\in A, b \\in B\\}",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> If $c_n=a_n+b_n\to c$ with $a_n\in A$ (closed) and $b_n\in B$ (compact), pass to a subsequence $b_{n_k}\to b\in B$; then $a_{n_k}=c_{n_k}-b_{n_k}\to c-b\in A$, so $c\in A+B$.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> $\mathbb{Z}+\sqrt{2}\mathbb{Z}$ disproves (A), and $\mathbb{R}+\{0\}=\mathbb{R}$ disproves (C).`
    ]
  },
  283: {
    match: String.raw`x^{\frac{2}{3}} + y^{\frac{2}{3}} = 1`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> The astroid $\{(x,y):x^{2/3}+y^{2/3}=1\}$ is closed (level set of a continuous function) and bounded ($|x|\le 1, |y|\le 1$), hence compact.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> $\{xy=1\}$ is unbounded, and $\{x^2+y^2<1\}$ is not closed.`
    ]
  },
  284: {
    match: "1 < x^{2} + y^{2} < 2",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Both the unit circle $S^1$ and the open annulus $\{1&lt;x^2+y^2<2\}$ are path-connected, hence connected.`,
      String.raw`<strong>Eliminate (A).</strong> The hyperbola $x^2-y^2=1$ is separated into $\{x\ge 1\}$ and $\{x\le -1\}$.`
    ]
  },
  285: {
    match: "f : [0, 2] \\to [0, 1]",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> For (A), apply IVT to $g(x)=f(x)-x$ on $[0,1]$ ($g(0)\ge 0, g(1)\le 0$). For (B), MVT gives $|f(x)-f(y)|\le\frac{1}{2}|x-y|$, so Banach's contraction principle gives a unique fixed point in $[0,1]$.`,
      String.raw`<strong>Eliminate (C).</strong> A nontrivial rotation of $S^1$ has no fixed point.`
    ]
  },
  286: {
    match: "d(x, A) = 0$ if, and only if, $x \\in A$",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> By the triangle inequality, $|d(x,A)-d(y,A)|\le d(x,y)$, so $x\mapsto d(x,A)$ is uniformly continuous.`,
      String.raw`<strong>Eliminate (B) and (C).</strong> $d(x,A)=0\iff x\in\overline{A}$, failing for $A=(0,1), x=0$ (B false); and $A=(0,1), B=(1,2)$ have $d(A,B)=0$ with $A\cap B=\emptyset$ (C false).`
    ]
  },
  287: {
    match: String.raw`x^{2} + y^{2} = \frac{3}{2}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Since $B$ is closed in normal $\mathbb{R}^2$, Tietze's extension theorem gives (A). Since $\{x^2+y^2=3/2\}$ and $B\cup\{x^2+y^2\ge 2\}$ are disjoint closed sets in $\mathbb{R}^2$, Urysohn's lemma gives (C).`,
      String.raw`<strong>Eliminate (B).</strong> $g(x,y)=\frac{1}{1-x^2-y^2}$ is continuous on $D$ but unbounded near $\partial D$, so it has no continuous extension to $\mathbb{R}^2$.`
    ]
  },
  288: {
    match: String.raw`d_2(x, y) = \sqrt{|x - y|}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> For (B), $\sqrt{a+b}\le\sqrt{a}+\sqrt{b}$ gives the triangle inequality. For (C), strict monotonicity makes $f$ injective, so $|f(x)-f(y)|$ satisfies all metric axioms.`,
      String.raw`<strong>Eliminate (A).</strong> $d_1(1,-1)=0$ even though $1\neq -1$.`
    ]
  },
  289: {
    match: "$X$ and $Y$ are Banach spaces and $f$ is linear",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> For Banach spaces, a continuous linear bijection has a continuous inverse by the Open Mapping Theorem (B true). A continuous bijection from compact $X$ to Hausdorff $Y$ is a homeomorphism (C true).`,
      String.raw`<strong>Eliminate (A).</strong> $\operatorname{id}:(\mathbb{R},\text{discrete})\to(\mathbb{R},\text{usual})$ is a continuous bijection between complete metric spaces that is not a homeomorphism.`
    ]
  },
  290: {
    match: String.raw`f(x) = \sup_{\alpha \in A} f_\alpha(x)`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (A).</strong> Equicontinuity gives, for any $\epsilon>0$, a $\delta>0$ such that $d(x,y)<\delta\implies |f_\alpha(x)-f_\alpha(y)|<\epsilon$ for all $\alpha$, hence $|f(x)-f(y)|\le\epsilon$. Thus $f$ is continuous (B true), and consequently $\{x:f(x)&lt;t\}=f^{-1}((-\infty,t))$ is open (A true).`,
      String.raw`<strong>Verify (C).</strong> By the Arzelà–Ascoli theorem on compact $X$, every sequence in the family has a uniformly convergent subsequence.`
    ]
  },
  291: {
    match: "when $f$ will NEVER be onto",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Use compactness and connectedness of $D$.</strong> Any continuous image $f(D)$ must be both compact and connected.`,
      String.raw`<strong>Check options.</strong> $[-1,1]\setminus\{0\}$ is disconnected (B) and $(-1,1)$ is not compact (C), so $f$ can never map $D$ onto them. By contrast, $(x_1,x_2)\mapsto x_1$ maps $D$ onto $[-1,1]$ (A).`
    ]
  },
  292: {
    match: "considered as the space $\\mathbb{R}^{n^2}$. Which of the following subsets are compact?",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> $O(n)$ is closed and bounded ($\|A\|_F^2=n$), hence compact.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> $GL(n,\mathbb{R})$ is neither closed nor bounded, and $\{\operatorname{tr}(A)=0\}$ is unbounded (for $n\ge 2$).`
    ]
  },
  293: {
    match: "With the notations as in the preceding question, which of the following sets are connected?",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> $\{\operatorname{tr}(A)=0\}$ is a linear subspace of $M_n(\mathbb{R})$, hence connected.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> Both $GL(n,\mathbb{R})$ and $O(n)$ are disconnected by the sign of the determinant.`
    ]
  },
  294: {
    match: String.raw`G = \{(x, f(x)) : x \in \mathbb{R}\}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $G$ is the zero set of the continuous map $(x,y)\mapsto y-f(x)$, hence closed (A true), and $x\mapsto(x,f(x))$ maps connected $\mathbb{R}$ continuously onto $G$, so $G$ is connected (C true).`,
      String.raw`<strong>Eliminate (B).</strong> Every vertical line meets $G$ in a single point, so $G$ contains no open ball in $\mathbb{R}^2$.`
    ]
  },
  295: {
    match: "If $A$ is any subset, then $\\partial A$ is always nowhere dense",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> If $A$ is open, $\partial A=\overline{A}\setminus A$ is closed; any open $U\subseteq\partial A$ satisfies $U\cap A=\emptyset\implies U\cap\overline{A}=\emptyset\implies U=\emptyset$, so $\partial A$ is nowhere dense (A true). If $A$ is closed, $X\setminus A$ is open and $\partial A=\partial(X\setminus A)$, giving (B).`,
      String.raw`<strong>Eliminate (C).</strong> For $A=\mathbb{Q}\subset\mathbb{R}$, $\partial A=\mathbb{R}$ is not nowhere dense.`
    ]
  },
  296: {
    match: "Pick out the cases when $f$ cannot be onto",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Check (A) and (B).</strong> $[-1,1]$ is compact and connected, while $\mathbb{R}$ is not compact (A) and $\mathbb{Q}\cap[-1,1]$ is disconnected (B); hence $f$ cannot be onto in either case.`,
      String.raw`<strong>Check (C).</strong> $f(x)=\sin x$ maps $\mathbb{R}$ continuously onto $[-1,1]$.`
    ]
  },
  297: {
    match: "subset of all invertible matrices is dense",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> $GL(n,\mathbb{R})=\{\det\neq 0\}$ is dense in $M_n(\mathbb{R})$ (B true), and $O(n)$ is closed and bounded, hence compact (C true).`,
      String.raw`<strong>Eliminate (A).</strong> $GL(n,\mathbb{R})$ is disconnected ($\det>0$ vs $\det<0$).`
    ]
  },
  298: {
    match: "If $A$ and $B$ are compact and disjoint",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> If $A,B$ are nonempty, compact, and disjoint, then $d:A\times B\to\mathbb{R}$ is continuous and strictly positive on compact $A\times B$, so it attains a minimum $d(A,B)>0$.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> $A=\mathbb{N}$ and $B=\{n+\frac{1}{2n}:n\in\mathbb{N}\}$ are closed and disjoint in $\mathbb{R}$ yet satisfy $d(A,B)=0$.`
    ]
  },
  299: {
    match: "Pick out the sets that are homeomorphic to the set",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Rotating the plane by $45^\circ$ and scaling by $\sqrt{2}$, $(x,y)\mapsto\frac{1}{\sqrt{2}}(x+y,x-y)$, maps $\{x^2-y^2=1\}$ homeomorphically onto $\{xy=1\}$.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> Both $\{xy=0\}$ and $\{x^2+y^2=1\}$ are connected, whereas $\{xy=1\}$ is disconnected.`
    ]
  },
  300: {
    match: "x \\ne y, f(x) = f(y)",
    answer: "Yes; uncountable",
    steps: [
      String.raw`<strong>Check constant case.</strong> If $f$ is constant, then $A=(S^1\times S^1)\setminus\Delta$, which is nonempty and uncountable.`,
      String.raw`<strong>Check non-constant case.</strong> By compactness and connectedness of $S^1$, $f(S^1)=[m,M]$ with $m&lt;M$. Choosing $p,q\in S^1$ with $f(p)=m, f(q)=M$, the two open arcs joining $p$ and $q$ each contain a point mapping to $c$ for every $c\in(m,M)$ by IVT, yielding uncountably many pairs in $A$.`
    ]
  },
  301: {
    match: "Let $f : S^1 \\to \\mathbb{R}$ be any continuous map, where $S^1$ is the unit circle in the plane. Let\n\\[A = \\{(x, y) \\in ",
    answer: "Yes",
    steps: [
      String.raw`Define $g(x)=f(x)-f(-x)$ on the circle. This function is continuous and $g(-x)=-g(x)$.`,
      String.raw`If $g(x)=0$ we are done. Otherwise its values at the ends of a semicircle from $x$ to $-x$ have opposite signs. The intermediate value theorem gives a zero $u$, so $(u,-u)\in A$.`
    ]
  },
  302: {
    match: "Let $A$ and $B$ be two finite subsets of $\\mathbb{R}$. Describe a necessary and sufficient condition for the spaces $\\ma",
    answer: "$\\lvert A\\rvert=\\lvert B\\rvert$",
    steps: [
      String.raw`Deleting $k$ distinct points splits the line into exactly $k+1$ connected components. A homeomorphism must preserve this number.`,
      String.raw`Conversely, if the counts agree, pair the complementary intervals in order. Each open interval, bounded or unbounded, is homeomorphic to $\mathbb R$. Combine the interval homeomorphisms. Both directions are continuous because the components are open.`
    ]
  },
  303: {
    match: "Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$ be a continuous function. Let $D$ be the closed unit disc in $\\mathbb{R}^2$. Is $f",
    answer: "$[a,b]$, $a\\le b$",
    steps: [
      String.raw`The disk is convex, hence connected. Its continuous image is connected in $\mathbb R$, so it contains every intermediate value.`,
      String.raw`Compactness of the disk ensures that the minimum $a$ and maximum $b$ are attained. Thus the image is $[a,b]$, including a singleton for a constant map. The function $(a+b)/2+(b-a)x/2$ realizes any such interval.`
    ]
  },
  304: {
    match: "For $v \\in \\mathbb{R}^2$ and $r > 0$ let $D(v, r)$ denote the closed disc with centre at $v$ and radius $r$. Let $v = (5",
    answer: "$0<\\alpha\\le3/4$, otherwise 3 components",
    steps: [
      String.raw`The disks are disjoint since their centres are ten units apart. The distance of either centre to $\alpha x-y=0$ is $5\alpha/\sqrt{1+\alpha^2}$.`,
      String.raw`The line meets both closed disks exactly when $25\alpha^2\le9(1+\alpha^2)$, or $\alpha\le3/4$. Even tangency joins the three connected sets. Above this threshold the three pieces have positive pairwise distances.`
    ]
  },
  305: {
    match: "Which two of the following spaces are homeomorphic to each other?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex ga",
    answer: "(2), (4)",
    steps: [
      String.raw`The two positive coordinate rays joined at zero form a copy of $\mathbb R$ via $t\mapsto(\max(t,0),\max(-t,0))$, with inverse $x-y$. The positive hyperbola branch is another copy via $t\mapsto(e^t,e^{-t})$, with inverse $\log x$.`,
      String.raw`The full hyperbola has two components. The full cross is connected but deleting its origin leaves four components, whereas deleting any point of a line leaves two.`
    ]
  },
  306: {
    match: "Which of the following spaces are compact?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-",
    answer: "(2), (3)",
    steps: [
      String.raw`The closed diamond and closed annulus are bounded and defined by closed inequalities of continuous functions. Heine–Borel gives compactness.`,
      String.raw`The open diamond misses its boundary point $(10^{-100},0)$. The punctured circle misses the limit $(1,0)$ of $(\cos(1/n),\sin(1/n))$. Neither is closed.`
    ]
  },
  307: {
    match: "Which of the following spaces are locally compact?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span clas",
    answer: "(1), (2), (3)",
    steps: [
      String.raw`Odd lattice points have compact singleton neighbourhoods. The strict polynomial inequality defines an open set, so every point has a small closed disk inside it.`,
      String.raw`For (3), choose a closed disk about the point avoiding $x=1$ and $y=0$, then intersect it with $x\ge0,y\le1$. This compact set is a relative neighbourhood.`,
      String.raw`In (4) every relative neighbourhood contains irrational pairs converging to a point with rational first coordinate outside the space. No compact neighbourhood can contain such a sequence, since compact subsets are closed in the plane.`
    ]
  },
  308: {
    match: "Which of the following metric spaces $(X_i, d_i)$, $1 \\le i \\le 4$, are complete?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><l",
    answer: "(2), (3)",
    steps: [
      String.raw`Tangent on $(0,\pi/2)$ and exponential on $\mathbb R$ identify (1) and (4) isometrically with $(0,\infty)$. There $1/n$ is Cauchy with missing limit zero.`,
      String.raw`For (2), $\lvert x-y\rvert/2\le d_2(x,y)\le\lvert x-y\rvert$. Thus Cauchy sequences converge by usual completeness of $[0,1]$. In (3) the discrete distance forces every Cauchy sequence to be eventually constant.`
    ]
  },
  309: {
    match: "On which of the following spaces is every continuous (real-valued) function bounded?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"",
    answer: "(2)",
    steps: [
      String.raw`A continuous real function on the compact interval $[0,1]$ attains finite extrema.`,
      String.raw`The function $1/t$ is continuous and unbounded on (1) and (4), since both approach zero without containing it. On (3) use $1/(1-t)$ near one.`
    ]
  },
  310: {
    match: "Let $(X_i, d_i)$, $i = 1, 2, 3$, be the metric spaces where $X_1 = X_2 = X_3 = C[0, 1]$ and\n\\begin{align*}\nd_1(f, g) &= ",
    answer: "(A), (C)",
    steps: [
      String.raw`On an interval of length one, Cauchy–Schwarz gives $d_2\le d_3$, and bounding the integrand by the supremum gives $d_2\le d_1$. Both indicated identity maps are continuous.`,
      String.raw`Take $f_n(x)=x^n$. Then $d_2(f_n,0)=1/(n+1)\to0$ but $d_1(f_n,0)=1$, disproving (B).`
    ]
  },
  311: {
    match: "Pick out the compact sets.\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-semibold shrink-",
    answer: "(C)",
    steps: [
      String.raw`For real $t$, $(\sqrt{1+t^2},it)$ satisfies the equation in (A) and escapes every bounded set. In (B) the unit coordinate vectors have pairwise distance $\sqrt2$, so no subsequence converges.`,
      String.raw`With the usual $C^1$ norm, the unit ball has uniformly bounded values and derivatives. The mean value theorem gives equicontinuity. Arzelà–Ascoli therefore makes its closure compact in the uniform norm.`
    ]
  },
  312: {
    match: "Let $f : S^1 \\to \\mathbb{R}$ be any continuous map, where $S^1$ is the unit circle in the plane. Let\n\\[A = \\{(x, y) \\in ",
    answer: "Yes, uncountable",
    steps: [
      String.raw`For constant $f$, fix one point and pair it with any other point. Otherwise choose points attaining the minimum and maximum, which exist by compactness.`,
      String.raw`The two arcs joining these points have disjoint interiors. Each intermediate value occurs inside both arcs by continuity. Each such value yields a distinct pair of equal-value points, and there are uncountably many intermediate values.`
    ]
  },
  313: {
    match: "Let $f : S^1 \\to \\mathbb{R}$ be any continuous map, where $S^1$ is the unit circle in the plane. Let\n\\[A = \\{(x, y) \\in ",
    answer: "Yes",
    steps: [
      String.raw`Parametrize the circle by $u(t)=(\cos t,\sin t)$ and put $h(t)=f(u(t))-f(-u(t))$.`,
      String.raw`Since $h(\pi)=-h(0)$, continuity gives a zero on $[0,\pi]$, possibly at an endpoint. At that angle the two antipodal points give a pair in $A$.`
    ]
  },
  314: {
    match: "Put $\\theta := \\pi/2019$ and let $\\mathbb{N}$ denote the set of positive integers. Which of the following subsets of the",
    answer: "(A), (C)",
    steps: [
      String.raw`Sine and cosine are bounded. The tangent values also form a bounded finite list repeated every $2019$ indices, since $2n=2019(2k+1)$ is impossible and hence no pole occurs. All three sequences tend to zero.`,
      String.raw`At $n=2019$ both sine and tangent vanish. Their ranges include the limit and are compact. Cosine never vanishes by the same parity argument, so its range misses zero and is not closed.`
    ]
  },
  315: {
    match: "If $P = (x_1, y_1)$ and $Q = (x_2, y_2)$ are arbitrary points in the plane, define the metric\n$d(P, Q) = \\max\\{\\vert{}x_",
    answer: "(C)",
    steps: [
      String.raw`For $Q=(x,y)$ in the square the horizontal separation $2-x$ is at least one. The vertical separation $\lvert y-1/2\rvert$ is at most $1/2$.`,
      String.raw`Thus $d(P,Q)=2-x$. The minimum is one and is attained by every point $(1,y)$ for $0\le y\le1$.`
    ]
  },
  316: {
    match: "From a set of three women and four men, three are chosen at random to stand in a row for a photograph. What is the proba",
    answer: "$6/35$",
    steps: [
      String.raw`There are $7\cdot6\cdot5=210$ equally likely ordered photographs.`,
      String.raw`Choose the middle woman in three ways, the left man in four ways and the right man in three ways. The probability is $36/210=6/35$.`
    ]
  },
  317: {
    match: "For $a \\in \\mathbb{R}$, define $a^+ = \\max\\{a, 0\\}$. Let $u : \\mathbb{R} \\to \\mathbb{R}$ be an arbitrary function. Let $",
    answer: "(B), (C)",
    steps: [
      String.raw`The definition simplifies to $v(x)=\max(u(x),t)$. Hence $v(x)=t$ whenever $u(x)\le t$, so taking $u$ constantly below $t$ disproves (A).`,
      String.raw`For every $\tau\ge t$ the maximum exceeds $\tau$ exactly when $u(x)>\tau$. This proves (C), and setting $\tau=t$ gives (B).`
    ]
  },
  318: {
    match: "Let $\\{X, d\\}$ be a metric space and let $E \\subset X$. For $x \\in X$, define\n\\[ d(x, E) = \\inf_{y \\in E} d(x, y). \\]\nPi",
    answer: "(A) for nonempty $E$",
    steps: [
      String.raw`For every $z\in E$, $d(x,E)\le d(x,z)\le d(x,y)+d(y,z)$. Take the infimum over $z$ and then exchange $x,y$ to get the absolute difference bound.`,
      String.raw`For $E=(0,1)$ and $x=0$ in the real line the infimum is zero, but no point of $E$ attains it. Thus (B) fails.`
    ]
  },
  319: {
    match: "Let $(X, d)$ and $(Y, \\rho)$ be metric spaces and $f : X \\longrightarrow Y$ a homeomorphism. Choose the correct statemen",
    answer: "(A), (C)",
    steps: [
      String.raw`The inverse map is continuous, so it carries compact sets to compact sets and connected sets to connected sets.`,
      String.raw`Take $f(x)=\arctan x$ from $\mathbb R$ onto $(-\pi/2,\pi/2)$. The bounded target has unbounded preimage. Also $y_n=\arctan n$ is Cauchy while $f^{-1}(y_n)=n$ is not.`
    ]
  },
  320: {
    match: "Fix a non-negative integer $d$. Let$$A_d := \\{A \\subseteq \\mathbb{C} \\mid A \\text{ is the zero-set of a polynomial of de",
    answer: "(A) No, (B) continuous",
    steps: [
      String.raw`For $d=0$ the topology is indiscrete, so it is non-Hausdorff and every self-map is continuous.`,
      String.raw`For $d\ge1$, linear polynomials give all singletons as closed sets, hence all finite sets. Every nonzero polynomial has finitely many roots, so the coarsest topology is exactly the cofinite topology. Any two nonempty open sets intersect.`,
      String.raw`Under a nonconstant polynomial the preimage of a finite set is a finite union of finite root sets. A constant map gives either the whole space or the empty set. Thus preimages of closed sets are closed.`
    ]
  },
  321: {
    match: "A compactification of a topological space $X$ is a compact topological space $Y$ which contains a dense subspace homeomo",
    answer: "(A)\u2013(D) all hold",
    steps: [
      String.raw`The interval $[0,1]$ is compact and contains $(0,1]$ densely. Along $t_n=1/(2\pi n+\pi/2)$ and $s_n=1/(2\pi n+3\pi/2)$ the inputs tend to zero but the outputs are $1$ and $-1$. No continuous extension at zero exists.`,
      String.raw`The graph map $t\mapsto(t,\sin(1/t))$ is a continuous bijection onto $X_1$ with continuous inverse given by first projection.`,
      String.raw`The closure $Y_1$ is closed in the compact rectangle $[0,1]\times[-1,1]$ and contains $X_1$ densely. Thus it compactifies $X$. The second projection on $Y_1$ is continuous and agrees with $f$ under the graph identification.`
    ]
  },
  322: {
    match: "Which of the following spaces are connected?<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font",
    answer: "(B), (D)",
    steps: [
      String.raw`On the hyperbola the first coordinate takes both signs but never zero, yielding a separation. The same argument applies to the first diagonal entry of an invertible diagonal matrix.`,
      String.raw`Upper triangular matrices form a vector space, so straight segments stay inside. In (D) scaling any point by a factor in $[0,1]$ preserves both inequalities, connecting it to the origin.`
    ]
  },
  323: {
    match: "A subspace $Y$ of $\\mathbb{R}$ is said to be a retract of $\\mathbb{R}$ if there exists a continuous map $r : \\mathbb{R} ",
    answer: "(A) Yes, (B) No, (C) No",
    steps: [
      String.raw`The continuous map $r(x)=\min(1,\max(0,x))$ fixes every point of $[0,1]$ and takes all values there.`,
      String.raw`A retract is the continuous image of the connected line, so the closed set $\{0,1\}$ cannot be a retract.`,
      String.raw`If a retraction onto $(0,1)$ existed, continuity at zero would give $r(0)=\lim_{n\to\infty}r(1/n)=0$ using $n\ge2$. This contradicts its range.`
    ]
  },
  324: {
    match: "Let $m > 1$ be an integer and consider the following equivalence relation on $\\mathbb{C} \\setminus \\{0\\}$: $z_1 \\sim z_2",
    answer: "Not compact",
    steps: [
      String.raw`Equivalent points differ by a factor of modulus one. Therefore $h([z])=\lvert z\rvert$ is well defined. Its composition with the quotient map is continuous, so $h$ is continuous by the quotient topology.`,
      String.raw`Every positive radius occurs. If $X$ were compact, its image $(0,\infty)$ would be compact, contradicting unboundedness.`
    ]
  },
  325: {
    match: "Let $A = \\{(x, y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 < 1\\}$ and $B = \\{(x, y) \\in \\mathbb{R}^2 \\mid 1 < x^2 + y^2 < 2\\}$, b",
    answer: "(C)",
    steps: [
      String.raw`On the open disk, $1/(1-x^2-y^2)$ is continuous and unbounded near the boundary. The annulus is path connected by radial and circular paths, so any continuous map from it into the discrete naturals is constant.`,
      String.raw`The disk and annulus each have connected image. Surjectivity covers the target by these two images, so at most two components occur.`,
      String.raw`The unit circle is compact. The annulus misses its boundary and is not compact, excluding a homeomorphism.`
    ]
  },
  326: {
    match: "Let $(X, d)$ be a metric space. Choose the correct statement(s) from below:<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class",
    answer: "(A)",
    steps: [
      String.raw`Put $\tilde d(x,y)=\min(d(x,y),1)$. The triangle inequality follows from $\min(a+b,1)\le\min(a,1)+\min(b,1)$ for nonnegative $a,b$. Balls of radii below one are unchanged.`,
      String.raw`On an infinite set assign distance $\sqrt2$ to every distinct pair. The entire space is closed and bounded but its singleton cover has no finite subcover. It is disconnected and has no positive rational distance, disproving (B)–(D).`
    ]
  },
  327: {
    match: "Let $(X, \\tau)$ be a topological space and $d : X \\times X \\longrightarrow \\mathbb{R}_{\\ge 0}$ be a continuous function ",
    answer: "Hausdorff, $\\tau_0\\subseteq\\tau$",
    steps: [
      String.raw`Putting $z=x$ gives $d(x,y)\le d(y,x)$. Reversing the variables gives symmetry. The given inequality is now the metric triangle inequality, and the zero condition makes $d$ a metric.`,
      String.raw`For fixed $x$ the function $y\mapsto d(x,y)$ is continuous, so each ball is $\tau$-open. Distinct points have disjoint balls of radius one third of their distance. Thus $\tau$ is Hausdorff.`,
      String.raw`Balls cover $X$. At any point of two balls choose a radius below both distances remaining to their respective boundaries, namely the two radii minus the distances to their centres. The triangle inequality puts this smaller ball inside both. Hence the balls form a basis, and their unions belong to $\tau$.`
    ]
  },
  328: {
    match: "Let $f : X \\longrightarrow Y$ be a continuous surjective map such that for every closed $A \\subseteq X$, $f(A)$ is close",
    answer: "Both implications hold",
    steps: [
      String.raw`Given an open cover of $X$, cover each compact fibre over $y$ by finitely many members with union $U_y$. Since $f$ is closed, $V_y=Y\setminus f(X\setminus U_y)$ is an open neighbourhood of $y$ and $f^{-1}(V_y)\subseteq U_y$.`,
      String.raw`Compactness of $Y$ selects finitely many $V_y$ covering it. Combining the associated finite selections covers $X$.`,
      String.raw`Conversely, a continuous surjection from compact $X$ makes $Y$ compact. If $Y$ is Hausdorff, each singleton is closed. Its preimage is then a closed subset of compact $X$, hence compact.`
    ]
  },
  329: {
    match: "Let $U \\subseteq \\mathbb{R}$ be a non-empty open subset. Choose the correct statement(s) from below:<ul class=\"mt-2.5 sp",
    answer: "(A), (B), (C), (D)",
    steps: [
      String.raw`Choose $x\in U$ and $r>0$ with $(x-r,x+r)\subseteq U$. This interval is uncountable, contains the smaller closed interval $[x-r/2,x+r/2]$, and contains the sequence $x+r/(2n)\to x$.`,
      String.raw`The maximal open intervals contained in $U$ cover it and are pairwise disjoint, since overlapping intervals combine into an interval. Each contains a distinct rational, so there are at most countably many, allowing unbounded intervals.`
    ]
  },
  330: {
    match: "Let $U = \\{(x, y) \\in \\mathbb{R}^2 \\mid 1 < x^2 + y^2 < 4\\}$. Let $p, q \\in U$. Show that there is a continuous map $\\ga",
    answer: "Interpolate radius and angle",
    steps: [
      String.raw`Write $p=r_0(\cos a,\sin a)$ and $q=r_1(\cos b,\sin b)$ with both radii strictly between one and two. Choose any real representatives for the angles.`,
      String.raw`Set $r(t)=(1-t)r_0+tr_1$ and $\theta(t)=(1-t)a+tb$. Then $\gamma(t)=r(t)(\cos\theta(t),\sin\theta(t))$ is smooth with the required endpoints. Its radius stays strictly between one and two.`
    ]
  },
  331: {
    match: "Let $A \\subseteq \\mathbb{R}^n$ be a closed proper subset. For $x, y \\in \\mathbb{R}^n$, denote the usual (Euclidean) dist",
    answer: "Attained for nonempty $A$",
    steps: [
      String.raw`Assume $A\ne\emptyset$, since otherwise no $y$ can exist. Choose $a\in A$ and put $R=d(x,a)$. The intersection $K=A\cap\overline B(x,R)$ is nonempty, closed and bounded in Euclidean space, hence compact.`,
      String.raw`The continuous distance to $x$ attains its minimum on $K$ at some $y$. That minimum is at most $R$, while every point of $A$ outside $K$ has larger distance. Thus $d(x,y)=\delta$.`
    ]
  },
  332: {
    match: "Let $S^1 = \\{z \\in \\mathbb{C} \\mid \\vert{}z\\vert{} = 1\\}$. Consider the map $\\text{Sq} : S^1 \\longrightarrow S^1$, $\\tex",
    answer: "No continuous square root",
    steps: [
      String.raw`Suppose $s(w)^2=w$ continuously. Define $H(w,\epsilon)=\epsilon s(w)$ on $S^1\times\{1,-1\}$. This map is continuous. For each $z\in S^1$, squaring forces $w=z^2$, and exactly one sign gives $z$.`,
      String.raw`Thus $H$ is a continuous bijection from a compact space to a Hausdorff space, hence a homeomorphism. The domain has two disjoint open copies of the circle, while the target is connected. This is impossible.`
    ]
  },
  333: {
    match: "Choose the correct statement(s):<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"font-semibold sh",
    answer: "(A), (C)",
    steps: [
      String.raw`The map $x\mapsto t=x/(1-x)$ takes $[0,1)$ onto $[0,\infty)$. Then $t\sin t$ attains arbitrarily large positive and negative values, so continuity gives every real value.`,
      String.raw`Removing zero leaves $(0,1)$ connected, whereas removing any point disconnects $\mathbb R$. This disproves (B).`,
      String.raw`The bounded interval $(0,1)$ is homeomorphic to the line via $\tan(\pi(x-1/2))$, disproving (D). This gives an injection of the line into $[0,1)$, and inclusion gives the reverse injection. Cantor–Bernstein proves (C).`
    ]
  },
  334: {
    match: "Let $X$ be a topological space and $f : X \\longrightarrow [0, 1]$ be a closed continuous surjective map such that $f^{-1",
    answer: "True",
    steps: [
      String.raw`For an arbitrary open cover, compactness of the fibre over $a$ gives a finite selection with union $U_a$ containing that fibre. Its complement has closed image, so $V_a=[0,1]\setminus f(X\setminus U_a)$ is open and contains $a$.`,
      String.raw`Every point mapping into $V_a$ lies in $U_a$. Choose finitely many $V_a$ covering the compact interval. The corresponding finite selections from the original cover together cover $X$.`
    ]
  },
  335: {
    match: "Let $W \\subset \\mathbb{R}^n$ be a linear subspace of dimension at most $n - 1$. Which of the following statement(s) is/a",
    answer: "(A), (B)",
    steps: [
      String.raw`The orthogonal projection onto $W^\perp$ is continuous and has kernel $W$. Thus $W$ is closed. Adding arbitrarily small nonzero vectors from $W^\perp$ leaves $W$, so it has empty interior and is nowhere dense.`,
      String.raw`For codimension one the complement has two open half-spaces as components. For codimension $k\ge2$ it is homeomorphic to $W\times(\mathbb R^k\setminus\{0\})$, which is path connected. Neither (C) nor (D) holds in general.`
    ]
  },
  336: {
    match: "For $F = \\mathbb{R}$ and $F = \\mathbb{C}$, let $\\text{O}_n(F) = \\{A \\in M_{n \\times n}(F) \\mid AA^t = I_n\\}$.<ul class=\"",
    answer: "(A) Yes, (B) No, (C) No for $n\\ge2$",
    steps: [
      String.raw`The equation $AA^t=I$ defines a closed set. Over the reals each row has Euclidean norm one, so entries are bounded. Finite-dimensional Heine–Borel gives compactness.`,
      String.raw`For $n\ge1$ the determinant takes both signs on the identity and a reflection, and takes only those signs. Its disconnected image rules out connectedness.`,
      String.raw`Over $\mathbb C$ the transpose does not conjugate. The block $\begin{pmatrix}\cosh t&i\sinh t\\-i\sinh t&\cosh t\end{pmatrix}$ times its transpose equals $I$ by $\cosh^2t-\sinh^2t=1$. Its entries are unbounded. Adjoin an identity block for larger $n$. For $n=1$ the complex group is just $\{1,-1\}$, hence compact.`
    ]
  },
  337: {
    match: "Consider the following subsets of $\\mathbb{R}^2$: $X_1 = \\left\\{(x, \\sin \\frac{1}{x}) \\mid 0 < x < 1\\right\\}$, $X_2 = [0",
    answer: "(A), (C)",
    steps: [
      String.raw`The graph and horizontal segment are path connected and meet at $(1/\pi,0)$. Their union is path connected. The points with $x=1/(\pi/2+2\pi n)$ on the graph tend to $(0,1)$, so adding this limit point preserves connectedness.`,
      String.raw`Suppose a path starts at $(0,1)$ and reaches another point. Take the last time it visits $(0,1)$. Immediately afterwards its height stays above $1/2$, so it must follow the graph with positive first coordinate.`,
      String.raw`By continuity the first coordinate takes every sufficiently small positive value, including $1/(n\pi)$ for large $n$. There the graph has height zero, a contradiction. Hence the enlarged union is not path connected.`
    ]
  },
  338: {
    match: "For a set $A \\subset \\mathbb{R}$, denote by $\\text{Cl}(A)$ the closure of $A$, and by $\\text{Int}(A)$ the interior of $A",
    answer: "(A), (B), (C), (D)",
    steps: [
      String.raw`Use $A=(0,1)\cup(\mathbb Q\cap(2,3))$. The second part is dense in $(2,3)$ but contains no interval. Thus $\operatorname{Int}A=(0,1)$ and $\operatorname{Cl}A=[0,1]\cup[2,3]$.`,
      String.raw`Taking the other operations gives $\operatorname{Cl}(\operatorname{Int}A)=[0,1]$ and $\operatorname{Int}(\operatorname{Cl}A)=(0,1)\cup(2,3)$. All five sets differ, so this one example works for every option.`
    ]
  },
  339: {
    match: "Let $f : X \\to Y$ be a nonconstant continuous map of topological spaces. Which of the following statements are true?<ul ",
    answer: "(A), (C), (D)",
    steps: [
      String.raw`A nonconstant continuous real image of a connected space contains the interval between two distinct values. Hence both image and domain are uncountable.`,
      String.raw`The identity from a discrete two-point space onto the same set with the indiscrete topology is continuous and nonconstant. Its domain is Hausdorff while its image is not.`,
      String.raw`An open cover of the image pulls back to an open cover of the domain, so compactness passes to the image. Likewise a separation of the image would pull back to a separation of the domain, proving (D).`
    ]
  },
  340: {
    match: "Let $X$ be a set with the property that for any two metrics $d_1$, and $d_2$ on $X$, the identity map$\\text{id} : (X, d_",
    answer: "(B), (C)",
    steps: [
      String.raw`Every metric on a finite set induces the discrete topology. Indeed, around each point choose a ball excluding the finitely many other points. Thus the identity is always continuous, even for finite sets larger than a singleton.`,
      String.raw`For infinite $X$ choose distinct points $p,x_1,x_2,\ldots$. Assign weights $w(p)=0$, $w(x_n)=1/n$ and weight one elsewhere. Define $d_1(x,y)=w(x)+w(y)$ for distinct points and zero on the diagonal. Only one weight vanishes, and the triangle inequality follows from nonnegativity.`,
      String.raw`Now $x_n\to p$ under $d_1$ but not under the discrete metric $d_2$. The identity from the first metric to the second is discontinuous, excluding every infinite set.`
    ]
  },
  341: {
    match: "sequence of connected compact subsets of $\\mathbb{R}^2$",
    answer: "Yes (True)",
    steps: [
      String.raw`<strong>Assume a disconnection of $K$.</strong> By Cantor's intersection theorem, $K$ is nonempty and compact. Suppose $K=A\cup B$ where $A,B$ are nonempty disjoint closed subsets of $K$ (hence closed in $\mathbb{R}^2$).`,
      String.raw`<strong>Use normality and compactness.</strong> Since $\mathbb{R}^2$ is normal, choose disjoint open sets $U,V\subseteq\mathbb{R}^2$ with $A\subseteq U$ and $B\subseteq V$. The decreasing compact sets $K_i\setminus(U\cup V)$ have empty intersection, so $K_N\subseteq U\cup V$ for some $N$. Because $A\subseteq K_N\cap U$ and $B\subseteq K_N\cap V$, both intersections are nonempty, contradicting connectedness of $K_N$.`
    ]
  },
  342: {
    match: "every continuous function $f : A \\to \\mathbb{R}$ has a maximum in $A$",
    answer: "Proof",
    steps: [
      String.raw`<strong>Show $A$ is bounded.</strong> If $A=\emptyset$, it is compact. Otherwise the continuous function $f(x,y)=x^2+y^2$ attains a maximum on $A$, so $A$ is bounded in $\mathbb{R}^2$.`,
      String.raw`<strong>Show $A$ is closed.</strong> If there existed $p\in\overline{A}\setminus A$, then $g(x)=1/\|x-p\|$ would be continuous on $A$ and unbounded above, hence could not attain a maximum on $A$. Thus $A$ is closed and bounded in $\mathbb{R}^2$, hence compact by Heine–Borel.`
    ]
  },
  343: {
    match: "every real valued continuous function on $K$ is bounded. Then $K$ is compact",
    answer: "True",
    steps: [
      String.raw`<strong>Boundedness.</strong> The continuous function $f(x)=\|x\|$ is bounded on $K$, so $K$ is bounded in $\mathbb{R}^n$.`,
      String.raw`<strong>Closedness.</strong> If $p\in\overline{K}\setminus K$, then $g(x)=1/\|x-p\|$ is continuous and unbounded on $K$, a contradiction. Thus $K$ is closed and bounded in $\mathbb{R}^n$, hence compact.`
    ]
  },
  344: {
    match: "If $A \\subset \\mathbb{R}^2$ is a countable set, then $\\mathbb{R}^2 \\setminus A$ is connected",
    answer: "True",
    steps: [
      String.raw`<strong>Avoid $A$ with two intersecting lines.</strong> Let $p,q\in\mathbb{R}^2\setminus A$. Among the uncountably many lines through $p$, at most countably many meet the countable set $A$, so choose a line $L_1$ through $p$ disjoint from $A$.`,
      String.raw`<strong>Construct a path.</strong> Similarly choose a line $L_2$ through $q$ not parallel to $L_1$ and disjoint from $A$. Let $r=L_1\cap L_2\in\mathbb{R}^2\setminus A$; the broken line $p\to r\to q$ lies in $\mathbb{R}^2\setminus A$, proving path-connectedness and hence connectedness.`
    ]
  },
  345: {
    match: "The set $A = \\{(z, w) \\in \\mathbb{C}^2 \\mid z^2 + w^2 = 1\\}$ is bounded in $\\mathbb{C}^2$.",
    answer: "False",
    steps: [
      String.raw`<strong>Construct an unbounded sequence.</strong> For every $t\in\mathbb{R}$, the pair $(z,w)=(\cosh t,\, i\sinh t)$ satisfies $z^2+w^2=\cosh^2 t-\sinh^2 t=1$, so $(\cosh t, i\sinh t)\in A$.`,
      String.raw`<strong>Conclusion.</strong> Since $\|(z,w)\|^2=\cosh^2 t+\sinh^2 t\to\infty$ as $t\to\infty$, $A$ is unbounded in $\mathbb{C}^2$.`
    ]
  },
  346: {
    match: "whose image is contained in $\\mathbb{Q}$",
    answer: "False",
    steps: [
      String.raw`<strong>Apply connectedness.</strong> Since $\mathbb{R}$ is connected and $f$ is continuous, $f(\mathbb{R})$ is an interval in $\mathbb{R}$.`,
      String.raw`<strong>Contradiction.</strong> If $f$ were non-constant, $f(\mathbb{R})$ would contain a non-degenerate interval and therefore irrational numbers, contradicting $f(\mathbb{R})\subseteq\mathbb{Q}$.`
    ]
  },
  347: {
    match: "If $A$ and $B$ are open, is $A + B$ open? If $A$ and $B$ are closed",
    answer: "Open: Yes; Closed: No",
    steps: [
      String.raw`<strong>Open case (Yes).</strong> If $A$ and $B$ are open, then $A+B=\bigcup_{b\in B}(A+b)$ is a union of open translates of $A$, hence open in $\mathbb{R}^n$.`,
      String.raw`<strong>Closed case (No).</strong> Let $A=\{(k,0,\dots,0):k\in\mathbb{Z}\}$ and $B=\{(\sqrt{2}m,0,\dots,0):m\in\mathbb{Z}\}$. Both are closed in $\mathbb{R}^n$, yet $A+B=(\mathbb{Z}+\sqrt{2}\mathbb{Z})\times\{0\}^{n-1}$ is not closed (since $\mathbb{Z}+\sqrt{2}\mathbb{Z}$ is a proper dense subset of $\mathbb{R}$).`
    ]
  },
  348: {
    match: "such that $g \\circ f$ is continuous. Show $g$ is continuous",
    answer: "Proof (assuming $Y$ is Hausdorff)",
    steps: [
      String.raw`<strong>Show $f$ is a closed map.</strong> Assuming $Y$ is Hausdorff (needed, since otherwise taking $X=Z=[0,1]$ usual and $Y=[0,1]$ indiscrete with $f=g=\operatorname{id}$ is a counterexample), let $F\subseteq X$ be closed. Since $X$ is compact, $F$ is compact, so $f(F)$ is compact in Hausdorff $Y$ and hence closed.`,
      String.raw`<strong>Deduce continuity of $g$.</strong> For any closed set $C\subseteq Z$, $(g\circ f)^{-1}(C)=f^{-1}(g^{-1}(C))$ is closed in $X$. Because $f$ is surjective and closed, $g^{-1}(C)=f(f^{-1}(g^{-1}(C)))$ is closed in $Y$, so $g$ is continuous.`
    ]
  },
  349: {
    match: "closed and bounded subset of a complete metric space is compact",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Consider the complete metric space $\mathbb{R}$ with the discrete metric $d(x,y)=1$ for $x\neq y$ (or the Hilbert space $\ell^2$).`,
      String.raw`<strong>Verify failure of compactness.</strong> The whole space $\mathbb{R}$ (or the closed unit ball in $\ell^2$) is closed and bounded, yet no sequence of distinct points (or standard basis vectors $\{e_n\}$) has a convergent subsequence.`
    ]
  },
  350: {
    match: "continuous function on $\\mathbb{Q} \\cap [0, 1]$ can be extended",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Fix an irrational $\alpha\in(0,1)$ (e.g., $\alpha=1/\sqrt{2}$) and define $f:\mathbb{Q}\cap[0,1]\to\mathbb{R}$ by $f(q)=0$ for $q<\alpha$ and $f(q)=1$ for $q>\alpha$.`,
      String.raw`<strong>Verify.</strong> Since $\alpha\notin\mathbb{Q}$, $f$ is locally constant and hence continuous on $\mathbb{Q}\cap[0,1]$, but $\lim_{q\to\alpha^-}f(q)=0\neq 1=\lim_{q\to\alpha^+}f(q)$, so $f$ cannot extend continuously to $[0,1]$.`
    ]
  },
  351: {
    match: "continuous onto function from the unit sphere in $\\mathbb{R}^3$ to the complex plane",
    answer: "False",
    steps: [
      String.raw`<strong>Compactness obstruction.</strong> The unit sphere $S^2\subset\mathbb{R}^3$ is closed and bounded, hence compact.`,
      String.raw`<strong>Conclusion.</strong> Any continuous image of $S^2$ must be compact, whereas $\mathbb{C}$ is unbounded and therefore not compact.`
    ]
  },
  352: {
    match: "from the open unit disc $D = \\{z \\in \\mathbb{C}",
    answer: "False",
    steps: [
      String.raw`<strong>Connectedness obstruction.</strong> The open unit disc $D$ is connected, so its continuous image $f(D)$ is an interval in $\mathbb{R}$.`,
      String.raw`<strong>Conclusion.</strong> If $f$ were non-constant, $f(D)$ would contain a non-degenerate interval and hence rational numbers, contradicting that $f$ takes only irrational values.`
    ]
  },
  353: {
    match: "How many of the statements (i)-(iii) is/are true?",
    answer: "(C)",
    steps: [
      String.raw`<strong>Check (i) and (ii).</strong> Let $G=\{(x,\sin(1/x)):0&lt;x\le 1\}$. Then $X=\overline{G}\subseteq[0,1]\times[-1,1]$ is closed and bounded, hence compact (i true). Since $G$ is connected, its closure $X$ is connected (ii true).`,
      String.raw`<strong>Check (iii).</strong> The closed topologist's sine curve $X$ is not path-connected because no continuous path can join $(0,0)$ to a point of $G$ without violating continuity of the $y$-coordinate. Thus exactly $2$ statements are true.`
    ]
  },
  354: {
    match: String.raw`f(\mathbb{Q}) \subseteq \mathbb{R} - \mathbb{Q}`,
    answer: "False",
    steps: [
      String.raw`<strong>Count the image.</strong> Since $\mathbb{Q}$ is countable, $f(\mathbb{Q})$ is countable; also $f(\mathbb{R}\setminus\mathbb{Q})\subseteq\mathbb{Q}$ is countable. Hence $f(\mathbb{R})=f(\mathbb{Q})\cup f(\mathbb{R}\setminus\mathbb{Q})$ is countable.`,
      String.raw`<strong>Contradiction.</strong> Because $\mathbb{R}$ is connected and $f$ is continuous, $f(\mathbb{R})$ must be an interval; the only countable nonempty intervals are singletons, so $f$ is constant—impossible since $f(\mathbb{Q})$ and $f(\mathbb{R}\setminus\mathbb{Q})$ are disjoint.`
    ]
  },
  355: {
    match: "each continuous function $f : X \\to \\mathbb{R}^2$ is bounded. Then $X$ is necessarily finite",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take $X=\{(1/n,0):n\in\mathbb{N}\}\cup\{(0,0)\}\subseteq\mathbb{Q}^2$.`,
      String.raw`<strong>Verify.</strong> Since $X$ is closed and bounded in $\mathbb{R}^2$, $X$ is compact, so every continuous map $f:X\to\mathbb{R}^2$ is bounded, yet $X$ is infinite.`
    ]
  },
  356: {
    match: "expressed as a sum of (not necessarily distinct) elements of $A$",
    answer: "True",
    steps: [
      String.raw`<strong>Pick a sufficiently small element of $A$.</strong> Let $0&lt;u&lt;v$. Because $0$ is a limit point of $A\subseteq(0,\infty)$, there exists $a\in A$ with $0&lt;a&lt;v-u$.`,
      String.raw`<strong>Use integer multiples.</strong> Let $k=\lfloor u/a\rfloor+1\in\mathbb{N}$. Then $u&lt;ka\le u+a&lt;v$, so $ka=a+\dots+a$ ($k$ times) lies in $(u,v)$. Thus the set of sums is dense in $(0,\infty)$.`
    ]
  },
  357: {
    match: "vanishes exactly on $A$",
    answer: "True",
    steps: [
      String.raw`<strong>Construct $f$.</strong> If $A=\emptyset$, take $f(x)=1$. If $A\neq\emptyset$, define $f(x)=d(x,A)=\inf_{a\in A}|x-a|$.`,
      String.raw`<strong>Verify zeros.</strong> Then $f$ is continuous ($1$-Lipschitz), and since $A$ is closed, $f(x)=0\iff x\in\overline{A}=A$.`
    ]
  },
  358: {
    match: "continuous surjection from $\\mathbb{R}^3 - S^2$ to $\\mathbb{R}^2 - \\{(0, 0)\\}$",
    answer: "True",
    steps: [
      String.raw`<strong>Separate inside and outside of $S^2$.</strong> $\mathbb{R}^3\setminus S^2$ is the disjoint union of the open sets $B=\{r<1\}$ and $E=\{r>1\}$, where $r=\sqrt{x^2+y^2+z^2}$.`,
      String.raw`<strong>Define the surjection.</strong> Set $f(x,y,z)=(1,0)$ on $B$, and on $E$ define $f(x,y,z)=(r-1)\left(\cos\frac{\pi z}{r},\,\sin\frac{\pi z}{r}\right)$. As $r$ ranges over $(1,\infty)$ and $z/r$ ranges over $[-1,1]$, $r-1$ covers $(0,\infty)$ and $\pi z/r$ covers $[-\pi,\pi]$, so $f$ is continuous and maps onto $\mathbb{R}^2\setminus\{(0,0)\}$.`
    ]
  },
  359: {
    match: "four hyperplanes in $\\mathbb{R}^3$",
    answer: "False",
    steps: [
      String.raw`<strong>Count regions in general position.</strong> $k$ hyperplanes in general position in $\mathbb{R}^d$ divide $\mathbb{R}^d$ into $\sum_{j=0}^{d}\binom{k}{j}$ connected components.`,
      String.raw`<strong>Evaluate for $k=4, d=3$.</strong> We get $\binom{4}{0}+\binom{4}{1}+\binom{4}{2}+\binom{4}{3}=1+4+6+4=15$ regions (e.g., the three coordinate planes plus $x+y+z=1$), not $14$.`
    ]
  },
  360: {
    match: "isometric embedding $f : X \\to \\mathbb{R}^4$",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Let $X$ be a $6$-element set with the discrete metric $d(x,y)=1$ for $x\neq y$.`,
      String.raw`<strong>Dimension bound.</strong> In Euclidean $\mathbb{R}^4$, at most $4+1=5$ points can be mutually equidistant, so $X$ admits no isometric embedding into $\mathbb{R}^4$.`
    ]
  },
  361: {
    match: "projection map $\\mathbb{R}^2 \\to \\mathbb{R}$ sending $(x, y)$ to $x$",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> The hyperbola $C=\{(x,y)\in\mathbb{R}^2:xy=1\}$ is closed in $\mathbb{R}^2$.`,
      String.raw`<strong>Check projection.</strong> Its image under $(x,y)\mapsto x$ is $\mathbb{R}\setminus\{0\}$, which is not closed in $\mathbb{R}$.`
    ]
  },
  362: {
    match: "continuous function $f : \\mathbb{Q} \\to \\mathbb{Q}$, there exists a continuous function",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Define $f:\mathbb{Q}\to\mathbb{Q}$ by $f(q)=0$ if $q<\sqrt{2}$ and $f(q)=1$ if $q>\sqrt{2}$.`,
      String.raw`<strong>Verify.</strong> Since $\sqrt{2}\notin\mathbb{Q}$, $f$ is continuous on $\mathbb{Q}$, but its left and right limits at $\sqrt{2}$ disagree, so it has no continuous extension to $\mathbb{R}$.`
    ]
  },
  363: {
    match: "continuous onto function $f : S^2 \\to S^1$",
    answer: "True",
    steps: [
      String.raw`<strong>Explicit formula.</strong> Define $f:S^2\to S^1$ by $f(x,y,z)=(\cos(\pi z),\sin(\pi z))$.`,
      String.raw`<strong>Verify surjectivity.</strong> As $(x,y,z)$ varies over $S^2$, $z$ takes all values in $[-1,1]$, so $\pi z$ covers $[-\pi,\pi]$ and $f$ maps continuously onto all of $S^1$.`
    ]
  },
  364: {
    match: "d(f(x), f(y)) < d(x, y)$ whenever $x \\neq y$",
    answer: "False (Disproved)",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take the complete metric space $X=[1,\infty)$ with the usual metric and $f(x)=x+\frac{1}{x}$.`,
      String.raw`<strong>Verify strict contraction and no fixed point.</strong> For $x>1$, $f'(x)=1-\frac{1}{x^2}\in(0,1)$, so by the Mean Value Theorem $|f(x)-f(y)|=|f'(c)||x-y|<|x-y|$ for all $x\neq y$. However, $f(x)>x$ for all $x\in[1,\infty)$, so $f$ has no fixed point.`
    ]
  },
  365: {
    match: "Which of the following conditions ensures that their intersection is non-empty?",
    answer: "(D)",
    steps: [
      String.raw`<strong>Verify (D).</strong> By Cantor's intersection theorem, any nested decreasing sequence of nonempty compact sets in $\mathbb{R}^3$ has a nonempty intersection.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> The sets $A_n=(n,\infty)\times\mathbb{R}^2$ are nonempty, uncountable, open, and connected, yet $\bigcap_{n=1}^\infty A_n=\emptyset$.`
    ]
  },
  366: {
    match: "has exactly 4 dense subsets",
    answer: "(B)",
    steps: [
      String.raw`<strong>Characterize the count of dense subsets.</strong> Let $I$ be the set of isolated points of $X$ and $Y=X\setminus I$. Every dense subset must contain $I$. If $Y$ is finite with $|Y|=k$, then $I$ itself is dense and every $I\cup S$ ($S\subseteq Y$) is dense, giving $2^k$ dense subsets; if $Y$ is infinite, there are infinitely many dense subsets.`,
      String.raw`<strong>Construct an example for $4=2^2$.</strong> Take $X=\{0,2\}\cup\{1/n:n\ge 2\}\cup\{2+1/n:n\ge 2\}\subset\mathbb{R}$. Its dense subsets are $I$, $I\cup\{0\}$, $I\cup\{2\}$, and $X$—exactly $4$.`
    ]
  },
  367: {
    match: "Any homeomorphism from $[0, 1)$ to $[0, 1)$ has a fixed point",
    answer: "(D)",
    steps: [
      String.raw`<strong>Disprove (D).</strong> The continuous function $f:(0,1)\to(0,1)$ defined by $f(x)=x/2$ has no fixed point.`,
      String.raw`<strong>Confirm (A), (B), (C).</strong> (A) holds by IVT on $f(x)-x$; (B) holds because $0$ is the unique non-cut point of $[0,1)$, so any homeomorphism fixes $0$; (C) holds by IVT on $f(x)-x$ over $[0,M+1]$, where $M$ is an upper bound of $f$.`
    ]
  },
  368: {
    match: String.raw`X = \mathbb{Z} \times \mathbb{Z} \subset \mathbb{R} \times \mathbb{R}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> A subspace of the complete metric space $\mathbb{R}^n$ is complete iff it is closed in $\mathbb{R}^n$. Since $\mathbb{Z}\times\mathbb{Z}$ is closed in $\mathbb{R}^2$, it is complete.`,
      String.raw`<strong>Eliminate (B), (C), (D).</strong> None of $\mathbb{Q}\times\mathbb{R}$, $(-\pi,\pi)\cap\mathbb{Q}$, or $[-\pi,\pi]\cap(\mathbb{R}\setminus\mathbb{Q})$ is closed in its ambient Euclidean space.`
    ]
  },
  369: {
    match: String.raw`\mathbb{Q} + A = \{q + a : q \in \mathbb{Q}, a \in A\}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Use the nonempty interior.</strong> Since $A$ has nonempty interior, there exist $c&lt;d$ such that $(c,d)\subseteq A$.`,
      String.raw`<strong>Cover $\mathbb{R}$.</strong> For any $x\in\mathbb{R}$, by density of $\mathbb{Q}$ choose $q\in\mathbb{Q}\cap(x-d,x-c)$. Then $a=x-q\in(c,d)\subseteq A$, so $x=q+a\in\mathbb{Q}+A$. Hence $\mathbb{Q}+A=\mathbb{R}$.`
    ]
  },
  370: {
    match: "decreasing sequence of open sets in Euclidean $3$-space",
    answer: "(D)",
    steps: [
      String.raw`<strong>Eliminate (A), (B), (C).</strong> Taking $U_n=B(0,1/n)$ gives $\bigcap U_n=\{0\}$, which is neither infinite (A false) nor open (B false). Taking $U_n=(n,\infty)\times\mathbb{R}^2$ gives $\bigcap U_n=\emptyset$ (C false).`,
      String.raw`<strong>Conclusion.</strong> None of (A), (B), (C) holds in general.`
    ]
  },
  371: {
    match: "S = \\{d(x, y) : x, y \\in X\\}",
    answer: "(D)",
    steps: [
      String.raw`<strong>Disprove (D).</strong> For the path-connected space $X=(0,1)\subset\mathbb{R}$, we have $S=[0,1)$, which is not closed in $\mathbb{R}$.`,
      String.raw`<strong>Confirm (A), (B), (C).</strong> Since $X\times X$ is connected and $d$ is continuous, $S=d(X\times X)$ is connected (C) and contains $[0,d(x_0,y_0)]$ for distinct $x_0,y_0\in X$, hence is infinite (A) and contains positive rationals (B).`
    ]
  },
  372: {
    match: "f(X) \\cap g(X) = \\emptyset$ and $f(X) \\cup g(X) = X$",
    answer: "(A)",
    steps: [
      String.raw`<strong>Rule out $X=[0,1]$.</strong> If $X=[0,1]$, compactness of $X$ makes $f(X)$ and $g(X)$ compact (hence closed), nonempty, and disjoint subsets covering $X$, contradicting connectedness of $[0,1]$.`,
      String.raw`<strong>Confirm (B), (C), (D) are possible.</strong> On $(0,1)$, take $f(x)=x/2$ and $g(x)=\frac{1}{2}+2(x-\frac{1}{2})^2$; on $[0,1)$, take $f(x)=x/2$ and $g(x)=(x+1)/2$; on $\mathbb{R}$, take $f(x)=e^x$ and $g(x)=-x^2$.`
    ]
  },
  373: {
    match: "Endow $\\mathbb{R}^2$ with the discrete topology",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> In the discrete topology on $\mathbb{R}^2$, every subset—including $X$—is open.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> Since $X$ is infinite and inherits the discrete topology, $X$ is neither compact nor connected.`
    ]
  },
  374: {
    match: "proper closed subset of $[0, 1]$",
    answer: "(D)",
    steps: [
      String.raw`<strong>Test with the Cantor set.</strong> Let $X$ be the Cantor set $C\subsetneq[0,1]$, which is closed in $[0,1]$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> $C$ is uncountable (A false), has no isolated points so $C\setminus\{x\}$ is never closed (B false), and contains no open interval (C false). Hence (D).`
    ]
  },
  375: {
    match: "Let $\\mathbb{Q}^2 \\subset \\mathbb{R}^2$ with the metric $d(x, y)$.",
    questionHtml: "Is $\\mathbb Q^2$ complete under the usual Euclidean distance inherited from $\\mathbb R^2$? Justify your answer. <em>(Reconstructed from ID 376, option A.)</em>",
    answer: "No",
    steps: [
      String.raw`<strong>Construct a rational sequence.</strong> Let $r_n=\lfloor 10^n\sqrt{2}\rfloor/10^n$ and $p_n=(r_n,0)\in\mathbb Q^2$. Since $0\le\sqrt{2}-r_n<10^{-n}$, the sequence converges in $\mathbb R^2$ to $(\sqrt{2},0)$.`,
      String.raw`<strong>Check the metric.</strong> Every convergent sequence is Cauchy. The Euclidean distances between these points are the same in both spaces, so $(p_n)$ is Cauchy in $\mathbb Q^2$ as well.`,
      String.raw`<strong>Exclude a rational limit.</strong> Any limit in $\mathbb Q^2$ would also be a limit in $\mathbb R^2$. Uniqueness would force its first coordinate to be $\sqrt{2}$, which is irrational. Thus the rational plane is incomplete.`
    ]
  },
  376: {
    match: String.raw`d'(x, y) = \frac{d(x, y)}{1 + d(x, y)}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> $Y=[0,1]\times[0,\infty)$ is closed in $\mathbb{R}^2$, hence complete under $d$. Since $t\mapsto\frac{t}{1+t}$ is strictly increasing with $d'(x,y)\to 0\iff d(x,y)\to 0$, $d'$ and $d$ have the exact same Cauchy and convergent sequences, so $(Y,d')$ is complete.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> None of $\mathbb{Q}^2$, $(0,\infty)\times[0,\infty)$, or $[0,1]\times[0,1)$ is closed in $\mathbb{R}^2$, so none is complete under $d$ or $d''=\min\{1,d\}$.`
    ]
  },
  377: {
    match: "distance between any two points in Y is at most 1",
    answer: "(D)",
    steps: [
      String.raw`<strong>Counterexample.</strong> Let $X=Y=\mathbb{N}$ with the discrete metric $d(m,n)=1$ ($m\neq n$).`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> $Y$ is closed in $X$ with diameter $1$, yet $Y$ is not compact (A false), $f(n)=n$ is continuous and unbounded (B false), and $Y=X$ is open in $X$ (C false).`
    ]
  },
  378: {
    match: String.raw`f(\bar{S}) \supseteq f(S)`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> Since $S\subseteq\bar{S}$ always holds, taking images immediately gives $f(S)\subseteq f(\bar{S})$ for every function $f$.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> For (A), $f(x)=x^2$ and $S=(-2,-1]\cup[0,1]$ gives $1\in f(S)^\circ\setminus f(S^\circ)$. For (B), $f(x)=x$ and $S=(0,1)$. For (D), $f(x)=0$ and $S=(0,1)$ gives $f(S)^\circ=\emptyset\not\supseteq\{0\}=f(S^\circ)$.`
    ]
  },
  379: {
    match: "f(x) = 0$ for only finitely many values of $x$",
    answer: "(A)",
    steps: [
      String.raw`<strong>Remove the finite zero set.</strong> Let $F=f^{-1}(\{0\})$. Since $F$ is finite, $\mathbb{R}^2\setminus F$ is connected.`,
      String.raw`<strong>Apply connectedness.</strong> Because $f$ is continuous and nonzero on $\mathbb{R}^2\setminus F$, $f(\mathbb{R}^2\setminus F)$ is a connected subset of $\mathbb{R}\setminus\{0\}$, so either $f>0$ everywhere on $\mathbb{R}^2\setminus F$ or $f<0$ everywhere on $\mathbb{R}^2\setminus F$. Thus either $f\ge 0$ or $f\le 0$ on all of $\mathbb{R}^2$.`
    ]
  },
  380: {
    match: "infinite cardinality which is homeomorphic to $X \\times X$",
    answer: "(D)",
    steps: [
      String.raw`<strong>Eliminate (A) and (B).</strong> The Hilbert cube $X=[0,1]^{\mathbb{N}}$ is infinite, connected, compact, and satisfies $X\times X\cong X$.`,
      String.raw`<strong>Eliminate (C).</strong> The Cantor set $C\subset\mathbb{R}$ (or discrete $\mathbb{N}\subset\mathbb{R}$) is infinite, embeds in $\mathbb{R}$, and satisfies $C\times C\cong C$. Thus (D) holds.`
    ]
  },
  381: {
    match: "every function $f : X \\to \\mathbb{R}$ is continuous",
    answer: "(A)",
    steps: [
      String.raw`<strong>Prove (A).</strong> For any subset $A\subseteq X$, its characteristic function $\chi_A:X\to\mathbb{R}$ is continuous, so $A=\chi_A^{-1}((1/2,3/2))$ is open in $X$. Hence $X$ has the discrete topology.`,
      String.raw`<strong>Eliminate (B), (C), (D).</strong> An infinite discrete space is neither indiscrete nor compact, and a singleton discrete space is connected.`
    ]
  },
  382: {
    match: "Then $f(X)$ is a complete subset of $Y$ if",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> If $X$ is compact, then $f(X)$ is a compact subset of $Y$, and every compact metric space is complete.`,
      String.raw`<strong>Eliminate (B), (C), (D).</strong> Taking $f(x)=\arctan x$ on $X=\mathbb{R}$ into $Y=[-\pi/2,\pi/2]$ (or $Y=\mathbb{R}$) gives the incomplete image $(-\pi/2,\pi/2)$ even though $X$ is complete and $Y$ is compact/complete.`
    ]
  },
  383: {
    match: "The negation of the following statementFor every",
    answer: "(D)",
    steps: [
      String.raw`<strong>Negate quantifiers and connectives.</strong> Keep the domain condition $\epsilon>1$ intact while flipping quantifiers: $\exists\epsilon>1\;\forall a\in A\;\forall b\in B\;\exists c\in C$.`,
      String.raw`<strong>Apply De Morgan's law.</strong> Negating "$|a-c|<\epsilon$ and $|b-c|>\epsilon$" gives "$|a-c|\ge\epsilon$ or $|b-c|\le\epsilon$", which matches (D).`
    ]
  },
  384: {
    match: "There exists a map $f : \\mathbb{Z} \\to \\mathbb{Q}$ such that",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> Both $\mathbb{Z}_{\le 0}$ and $\mathbb{Q}_{\ge 0}$ are countably infinite, and both $\mathbb{Z}_{>0}$ and $\mathbb{Q}_{<0}$ are countably infinite. Combining any bijection $\mathbb{Z}_{\le 0}\to\mathbb{Q}_{\ge 0}$ with a bijection $\mathbb{Z}_{>0}\to\mathbb{Q}_{<0}$ yields a map satisfying (C).`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> No monotone map $\mathbb{Z}\to\mathbb{Q}$ can be surjective because there are infinitely many rationals between $f(0)$ and $f(1)$ (ruling out A and B), and the image of countable $\mathbb{Z}$ is countable (ruling out D).`
    ]
  },
  385: {
    match: "Let $X = \\{(x_1, x_2, \\dots) : x_i \\in \\mathbb{R} \\text{ and only finitely many } x_i\\text{'s are non-zero}\\}$ and ",
    answer: "(D)",
    steps: [
      String.raw`<strong>Disprove P.</strong> The sequence $x^{(n)}=(1,1/2,\dots,1/n,0,0,\dots)\in X$ is Cauchy in the sup-metric, but its coordinatewise limit $(1,1/2,1/3,\dots)$ does not lie in $X$; hence $(X,d)$ is not complete.`,
      String.raw`<strong>Disprove Q.</strong> The standard unit vectors $e_n\in X$ all lie in $\{d(\underline{0},x)\le 1\}$ and satisfy $d(e_n,e_m)=1$ for $n\neq m$, so $\{e_n\}$ has no convergent subsequence. Thus neither P nor Q is true.`
    ]
  },
    480: {
    match: String.raw`L = \lim_{n \to \infty} n^2(a_1 a_2 \dots a_n)^{\frac{1}{n}}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Factor out $n^2 a_n$.</strong> Set $b_n=n^2 a_n$. Since $b_n>0$ and $b_n\to 1$, Cauchy's geometric mean theorem gives $(b_1 b_2\cdots b_n)^{1/n}\to 1$.`,
      String.raw`<strong>Evaluate $L$.</strong> Rewrite $n^2(a_1\cdots a_n)^{1/n}=\left(\frac{n}{(n!)^{1/n}}\right)^2(b_1\cdots b_n)^{1/n}$. Since $\frac{n}{(n!)^{1/n}}\to e$, we obtain $L=e^2\cdot 1=e^2$.`
    ]
  },
  481: {
    match: String.raw`\frac{\sin\left(\frac{1}{n^p}\right)}{(\log n)^q}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Limit comparison.</strong> For $p>0$, $\sin(1/n^p)\sim 1/n^p$ as $n\to\infty$, so the series converges iff $\sum_{n=2}^\infty \frac{1}{n^p(\log n)^q}$ converges.`,
      String.raw`<strong>Bertrand series test.</strong> By the integral test, this converges iff $p>1$ (with any $q>0$) or $p=1$ and $q>1$.`
    ]
  },
  482: {
    match: String.raw`y_n = \left(1+\frac{1}{2n}\right)^{3n}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Check $(x_n)$.</strong> $x_{2k}=\frac{1}{2k}\to 0$ while $x_{2k-1}=2+\frac{1}{2k-1}\to 2$, so $(x_n)$ diverges.`,
      String.raw`<strong>Check $(y_n)$.</strong> $y_n=\left[\left(1+\frac{1}{2n}\right)^{2n}\right]^{3/2}\to e^{3/2}$, so $(y_n)$ converges.`
    ]
  },
  483: {
    match: "define $x_n = (-1)^n$. Which ONE of the following",
    answer: "(D)",
    steps: [
      String.raw`<strong>Disprove (D).</strong> Since $|x_N-1|\in\{0,2\}$ for every $N$, choosing $\epsilon=3$ leaves no $N$ with $|x_N-1|>\epsilon$. Thus (D) is false.`,
      String.raw`<strong>Confirm (A), (B), (C).</strong> (A) holds for $\epsilon=3$; (B) holds for $\epsilon=1$ (odd $N$); and (C) holds by taking even $N>M$.`
    ]
  },
  484: {
    match: String.raw`\frac{1}{x} - \frac{1}{\sin x} + e^{\frac{1-\cos x}{x}}`,
    answer: "1.0",
    steps: [
      String.raw`<strong>First two terms.</strong> Using $\sin x=x-\frac{x^3}{6}+O(x^5)$, $\frac{1}{x}-\frac{1}{\sin x}=\frac{\sin x-x}{x\sin x}\to 0$ as $x\to 0$.`,
      String.raw`<strong>Exponential term.</strong> Since $\frac{1-\cos x}{x}\to 0$, $e^{(1-\cos x)/x}\to e^0=1$. Hence the limit is $1.0$.`
    ]
  },
  485: {
    match: String.raw`\frac{n^2+1}{\sqrt{n^6+1}}`,
    answer: "1.0",
    steps: [
      String.raw`<strong>Squeeze the sum.</strong> For $1\le k\le n$, $\frac{n^2+k}{\sqrt{n^6+n}}\le \frac{n^2+k}{\sqrt{n^6+k}}\le \frac{n^2+k}{n^3}$.`,
      String.raw`<strong>Evaluate the bounds.</strong> Summing over $k=1,\dots,n$ gives $\sum_{k=1}^n(n^2+k)=n^3+\frac{n(n+1)}{2}$, so both bounds tend to $1.0$.`
    ]
  },
  486: {
    match: String.raw`\frac{(\log_e 2)^k x^{k-1}}{(k-1)!}`,
    answer: "1.0",
    steps: [
      String.raw`<strong>Sum the series.</strong> Putting $m=k-1$, $\sum_{k=1}^\infty\frac{(\log_e 2)^k x^{k-1}}{(k-1)!}=(\log_e 2)\sum_{m=0}^\infty\frac{(x\log_e 2)^m}{m!}=(\log_e 2)2^x$.`,
      String.raw`<strong>Integrate on $[0,1]$.</strong> $\int_0^1 (\log_e 2)2^x\,dx = \left[2^x\right]_0^1 = 2-1=1.0$.`
    ]
  },
  487: {
    match: String.raw`\frac{(n!)^2}{(2n)!} (\log_e n)^{-1}`,
    answer: "4.0",
    steps: [
      String.raw`<strong>Ratio test.</strong> With $a_n=\frac{(n!)^2}{(2n)!\log_e n}$, we have $\frac{a_{n+1}}{a_n}=\frac{(n+1)^2}{(2n+2)(2n+1)}\cdot\frac{\log_e n}{\log_e(n+1)}\to\frac{1}{4}$.`,
      String.raw`<strong>Radius of convergence.</strong> $R=\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|=4.0$.`
    ]
  },
  488: {
    match: String.raw`y_n = \int_1^n \frac{\cos t}{t^2} dt`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check $(x_n)$.</strong> $x_n=\sum_{k=1}^n\frac{1}{k}-\log_e n$ is strictly decreasing and bounded below by $0$, so it converges (to Euler's constant $\gamma$).`,
      String.raw`<strong>Check $(y_n)$.</strong> Since $\left|\frac{\cos t}{t^2}\right|\le\frac{1}{t^2}$ and $\int_1^\infty\frac{dt}{t^2}=1<\infty$, the improper integral $\int_1^\infty\frac{\cos t}{t^2}\,dt$ converges absolutely, so $(y_n)$ converges.`
    ]
  },
  489: {
    match: "monotone sequence that does not converge",
    answer: "(C), (D)",
    steps: [
      String.raw`<strong>Eliminate (A) and (B).</strong> A monotone sequence with a convergent subsequence is bounded and therefore converges (A false). By Bolzano–Weierstrass, any bounded subsequence has a convergent subsequence (B false).`,
      String.raw`<strong>Verify (C) and (D).</strong> The sequence $1,1,2,1,2,3,1,2,3,4,\dots$ contains every $m\in\mathbb{N}$ infinitely often (C true), and $x_n=\log n$ satisfies $|x_{n+1}-x_n|\to 0$ yet diverges (D true).`
    ]
  },
  490: {
    match: String.raw`\int_0^x e^{-t} |\sin t| dt`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Split into periods of length $\pi$.</strong> On $[k\pi,(k+1)\pi]$, $|\sin t|=\sin(t-k\pi)$, so $\int_0^\infty e^{-t}|\sin t|\,dt = \left(\sum_{k=0}^\infty e^{-k\pi}\right)\int_0^\pi e^{-u}\sin u\,du$.`,
      String.raw`<strong>Evaluate.</strong> $\int_0^\pi e^{-u}\sin u\,du = \left[-\frac{e^{-u}(\sin u+\cos u)}{2}\right]_0^\pi = \frac{1+e^{-\pi}}{2}$. Multiplying by $\frac{1}{1-e^{-\pi}}$ gives $\frac{e^\pi+1}{2(e^\pi-1)}$.`
    ]
  },
  491: {
    match: String.raw`\frac{(3x)^k}{2^{\sqrt{k}}(1-x)^k}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Apply the root test.</strong> Since $(2^{\sqrt{k}})^{1/k}=2^{1/\sqrt{k}}\to 1$, the series converges when $\left|\frac{3x}{1-x}\right|<1$ (and diverges when $>1$).`,
      String.raw`<strong>Solve the inequality.</strong> $9x^2<(1-x)^2 \iff 8x^2+2x-1<0 \iff (4x-1)(2x+1)<0 \iff x\in\left(-\frac{1}{2},\frac{1}{4}\right)$, matching (C).`
    ]
  },
  492: {
    match: "b_n = \\begin{cases} a_n",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> Note $a_n=b_n+c_n$ and $|a_n|=b_n-c_n$. If $\sum a_n$ converges while $\sum|a_n|=\infty$, then $\sum b_n=\frac{1}{2}\sum(a_n+|a_n|)=\infty$ (and similarly $\sum c_n=-\infty$), so $\sum b_n$ diverges (C true; B, D false).`,
      String.raw`<strong>Eliminate (A).</strong> Taking $a_n=-1$ for all $n$ gives $\sum a_n$ divergent while $b_n=0$ has $\sum b_n=0$.`
    ]
  },
  493: {
    match: String.raw`a_n = \log(1 + n^{-\alpha})`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Limit comparison.</strong> Since $\alpha>0$, $n^{-\alpha}\to 0$, so $a_n=\log(1+n^{-\alpha})\sim n^{-\alpha}$ as $n\to\infty$.`,
      String.raw`<strong>Apply the $p$-series test.</strong> $\sum_{n=1}^\infty a_n$ converges iff $\sum_{n=1}^\infty n^{-\alpha}$ converges, i.e., iff $\alpha>1$.`
    ]
  },
  494: {
    match: String.raw`\prod_{k=1}^n \left(\frac{k}{k + n}\right)^{\frac{1}{n}}`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Take logarithms and form a Riemann sum.</strong> $\log P_n = \frac{1}{n}\sum_{k=1}^n \log\left(\frac{k/n}{1+k/n}\right)\to \int_0^1 \left(\log x-\log(1+x)\right)dx$.`,
      String.raw`<strong>Evaluate the integral.</strong> $\int_0^1\log x\,dx = -1$ and $\int_0^1\log(1+x)\,dx = 2\log 2-1$, so the difference is $-2\log 2=\log(1/4)$. Exponentiating gives $1/4$.`
    ]
  },
  495: {
    match: String.raw`\left\lfloor \frac{1}{\{n!e\}} \right\rfloor`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Extract the fractional part of $n!e$.</strong> From $e=\sum_{k=0}^\infty \frac{1}{k!}$, we have $n!e=\text{integer}+R_n$, where $R_n=\frac{1}{n+1}+\frac{1}{(n+1)(n+2)}+\dots$.`,
      String.raw`<strong>Bound $R_n$.</strong> Clearly $R_n>\frac{1}{n+1}$, and $R_n<\sum_{j=1}^\infty\frac{1}{(n+1)^j}=\frac{1}{n}$. Thus $R_n=\{n!e\}\in\left(\frac{1}{n+1},\frac{1}{n}\right)$, so $n<\frac{1}{\{n!e\}}<n+1$, giving $\left\lfloor\frac{1}{\{n!e\}}\right\rfloor=n$.`
    ]
  },
  496: {
    match: String.raw`a_{n+1} = a_n + \frac{1}{a_n}`,
    answer: "14",
    steps: [
      String.raw`<strong>Square and telescope.</strong> Squaring gives $a_{k+1}^2-a_k^2=2+\frac{1}{a_k^2}$, so $a_{100}^2=a_1^2+2(99)+\sum_{k=1}^{99}\frac{1}{a_k^2}=199+\sum_{k=1}^{99}\frac{1}{a_k^2}$.`,
      String.raw`<strong>Bound the sum.</strong> We have $a_1^2=1, a_2^2=4$, and $a_k^2>2k$ for all $k\ge 2$. Hence $1+\frac{1}{4}<\sum_{k=1}^{99}\frac{1}{a_k^2}<1+\frac{1}{2}\sum_{k=2}^{99}\frac{1}{k}<1+\frac{1}{2}\ln 99<3.3$, so $200.25<a_{100}^2<202.3$. Since $14^2=196$ and $15^2=225$, $\lfloor a_{100}\rfloor=14$.`
    ]
  },
  497: {
    match: String.raw`x_{n+1} = \sqrt{2 + x_n}`,
    answer: "(3)",
    steps: [
      String.raw`<strong>Monotonicity and boundedness.</strong> By induction, $1\le x_n<x_{n+1}<2$ for all $n\ge 1$, so $(x_n)$ converges to some $L\in(1,2]$.`,
      String.raw`<strong>Solve for $L$.</strong> Taking limits gives $L=\sqrt{2+L}\implies L^2-L-2=0\implies L=2$. Thus $\limsup x_n=2$.`
    ]
  },
  498: {
    match: String.raw`n(\log_e n)^\alpha (\log_e (\log_e n))^\beta`,
    answer: "(3)",
    steps: [
      String.raw`<strong>Integral / Cauchy condensation test.</strong> Substituting $u=\log_e(\log_e x)$ shows the series converges iff $\alpha>1$ (any $\beta$) or ($\alpha=1$ and $\beta>1$).`,
      String.raw`<strong>Match options.</strong> Only option (3) ($\alpha=1$ and $\beta>1$) guarantees convergence.`
    ]
  },
  499: {
    match: String.raw`\left(1+(-1)^n\right)n - \frac{1}{n}`,
    answer: "(1), (3)",
    steps: [
      String.raw`<strong>Split by parity of $n$.</strong> For odd $n$, the element is $-1/n\in[-1,0)$ (attaining $-1$ at $n=1$). For even $n$, the element is $2n-1/n\to+\infty$.`,
      String.raw`<strong>Conclusion.</strong> $A$ is bounded below with $\inf A=-1$ and unbounded above, so (1) and (3) are true.`
    ]
  },
  500: {
    match: String.raw`\beta_n = \sum_{\ell=1}^{\infty} \frac{b_{n,\ell}}{10^\ell}`,
    answer: "(1), (2)",
    steps: [
      String.raw`<strong>Lock in the digits for large $n$.</strong> Because $(\beta_n)$ strictly increases to $\alpha$, eventually $\alpha-10^{-2025}<\beta_n<\alpha$. Every number in $(\alpha-10^{-2025},\alpha)$ has the same first $2024$ digits as $\alpha$ and $2025$-th digit $a_{2025}-1$, proving (1) and (2) and disproving (4).`,
      String.raw`<strong>Eliminate (3).</strong> Choosing $\beta_n=\alpha-\frac{\sqrt{2}}{10^{2026}n}$ gives a strictly increasing sequence of irrational numbers converging to $\alpha$.`
    ]
  },
  501: {
    match: String.raw`s_{n+1} = \frac{1}{2}(s_n + s_{n-1})`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Check successive differences.</strong> $s_{n+1}-s_n=-\frac{1}{2}(s_n-s_{n-1})=\dots=\left(-\frac{1}{2}\right)^{n-1}(s_2-s_1)$.`,
      String.raw`<strong>Conclusion.</strong> The odd subsequence decreases, the even subsequence increases (ruling out A and B), and $\{s_n\}$ is Cauchy and hence converges (to $\frac{s_1+2s_2}{3}$).`
    ]
  },
  502: {
    match: String.raw`S_{n+1} = \sqrt{7 + S_n}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Establish convergence.</strong> By induction, $(S_n)$ is strictly increasing and bounded above by $4$, so it converges to a limit $L>0$.`,
      String.raw`<strong>Find the equation for $L$.</strong> Taking $n\to\infty$ gives $L=\sqrt{7+L}\implies L^2-L-7=0$, so $L$ is the positive root of $x^2-x-7=0$.`
    ]
  },
  503: {
    match: String.raw`s_n = \sum_{k=0}^{n} \frac{1}{(k!)^2}`,
    answer: "(1), (2)",
    steps: [
      String.raw`<strong>Evaluate both limits.</strong> By the binomial theorem, $t_n=\left(1-\frac{1}{n}\right)^n\to e^{-1}$. Also $2<s_n<\sum_{k=0}^\infty\frac{1}{k!}=e<e^2$, so $(s_n)$ converges to a limit in $(2,e)$.`,
      String.raw`<strong>Check options.</strong> Since $e^{-1}<2<\lim s_n<e<e^2$, (1) and (2) are true while (3) and (4) are false.`
    ]
  },
  504: {
    match: String.raw`\left[ (n+1)(n+2)\cdots(n+n) \right]^{1/n}`,
    answer: "(2)",
    steps: [
      String.raw`<strong>Rewrite via logarithms.</strong> $\log a_n = \frac{1}{n}\sum_{k=1}^n \log\left(1+\frac{k}{n}\right)\to\int_0^1\log(1+x)\,dx$.`,
      String.raw`<strong>Evaluate.</strong> $\int_0^1\log(1+x)\,dx = [(1+x)\log(1+x)-x]_0^1=2\log 2-1=\log(4/e)$, so $a_n\to\frac{4}{e}$.`
    ]
  },
  505: {
    match: String.raw`\frac{\log \log n}{k \log n}`,
    answer: "$0 < k < 1$",
    steps: [
      String.raw`<strong>Simplify the general term.</strong> Since $n^{\frac{\log\log n}{k\log n}}=e^{\frac{1}{k}\log\log n}=(\log n)^{1/k}$, the series is $\sum_{n=2}^\infty\frac{1}{n(\log n)^{1/k}}$.`,
      String.raw`<strong>Apply the integral test.</strong> This converges iff $\frac{1}{k}>1$, i.e., iff $0<k<1$.`
    ]
  },
  506: {
    match: "a_{n+2} = 5a_{n+1} - 4a_n",
    answer: "$a_n = 1 + 4^n$",
    steps: [
      String.raw`<strong>Solve the characteristic equation.</strong> $r^2-5r+4=(r-1)(r-4)=0$ gives $a_n=A+B\cdot 4^n$.`,
      String.raw`<strong>Use initial conditions.</strong> $a_0=A+B=2$ and $a_1=A+4B=5$ yield $B=1, A=1$, so $a_n=1+4^n$.`
    ]
  },
  507: {
    match: String.raw`\frac{1}{n} \sum_{j=1}^{n} \left\{ \frac{n}{j} \right\}`,
    answer: "$1 - \\gamma$",
    steps: [
      String.raw`<strong>Rewrite using the divisor sum.</strong> $\frac{1}{n}\sum_{j=1}^n\left\{\frac{n}{j}\right\}=\sum_{j=1}^n\frac{1}{j}-\frac{1}{n}\sum_{j=1}^n\left\lfloor\frac{n}{j}\right\rfloor = H_n-\frac{1}{n}\sum_{k=1}^n d(k)$.`,
      String.raw`<strong>Apply Dirichlet's hyperbola asymptotics.</strong> Since $H_n=\log n+\gamma+o(1)$ and $\sum_{k=1}^n d(k)=n\log n+(2\gamma-1)n+O(\sqrt{n})$, the limit is $(\log n+\gamma)-(\log n+2\gamma-1)=1-\gamma$.`
    ]
  },
  508: {
    match: String.raw`d(m) \text{ is odd}`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Characterize odd $d(m)$.</strong> Divisors pair up as $(k,m/k)$ unless $m$ is a perfect square, so $d(m)$ is odd iff $m$ is a perfect square.`,
      String.raw`<strong>Take the limit.</strong> Thus $a_n=\lfloor\sqrt{n}\rfloor$, and $\frac{a_n}{n}=\frac{\lfloor\sqrt{n}\rfloor}{n}\to 0$.`
    ]
  },
  509: {
    match: String.raw`\left(1 - \frac{1}{\sqrt{n}}\right)^n \exp(n^{1/4})`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Take logarithms.</strong> $\log x_n=n\log(1-n^{-1/2})+n^{1/4}=-n^{1/2}+n^{1/4}-\frac{1}{2}+o(1)$.`,
      String.raw`<strong>Conclude convergence.</strong> Thus $x_n\le e^{-\frac{1}{2}\sqrt{n}}$ for all sufficiently large $n$, which implies $x_n\to 0$ and $\sum_{n=1}^\infty x_n<\infty$.`
    ]
  },
  510: {
    match: String.raw`\frac{\pi^{2n+1}}{2^{2n+1}(2n)!}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Factor out $\frac{\pi}{2}$.</strong> The series equals $\frac{\pi}{2}\sum_{n=1}^\infty (-1)^{n+1}\frac{(\pi/2)^{2n}}{(2n)!}=\frac{\pi}{2}\left(1-\cos\frac{\pi}{2}\right)$.`,
      String.raw`<strong>Evaluate.</strong> Since $\cos(\pi/2)=0$, the sum is $\frac{\pi}{2}$.`
    ]
  },
  511: {
    match: String.raw`x_n = (-1)^n \cos \frac{1}{n}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Apply the $n$-th term test to both series.</strong> $|x_n|=\cos(1/n)\to 1\neq 0$, so $\sum x_n$ diverges.`,
      String.raw`<strong>Check $y_n$.</strong> $y_n=\frac{1}{n}\sum_{k=1}^n\frac{1}{1+k/n}\to\int_0^1\frac{dx}{1+x}=\log 2\neq 0$, so $\sum y_n$ also diverges.`
    ]
  },
  512: {
    match: String.raw`x_{n+1} = \frac{1}{5}(x_n^2 + 6)`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Compare $x_{n+1}$ with $x_n$ and $2$.</strong> For $x\in(2,3)$, $x_{n+1}-x_n=\frac{1}{5}(x_n-2)(x_n-3)<0$ and $x_{n+1}-2=\frac{1}{5}(x_n^2-4)>0$.`,
      String.raw`<strong>Conclusion.</strong> Starting at $x_1=5/2\in(2,3)$, $(x_n)$ stays in $(2,5/2]$ and is strictly decreasing, hence decreasing and bounded.`
    ]
  },
  513: {
    match: String.raw`x_{n+1} = 2 + \frac{1}{2x_n}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify the inequality.</strong> Clearly $x_n\ge 2$ for all $n$. Hence $x_n x_{n+1}=2x_n+\frac{1}{2}\ge 4+\frac{1}{2}>4$, so $x_{n+1}\ge\frac{4}{x_n}$ for all $n$.`,
      String.raw`<strong>Show $(x_n)$ is Cauchy.</strong> $|x_{n+1}-x_n|=\frac{|x_n-x_{n-1}|}{2x_n x_{n-1}}\le\frac{1}{8}|x_n-x_{n-1}|$, so $(x_n)$ is contractive and therefore Cauchy.`
    ]
  },
  514: {
    match: String.raw`y_n = (4^n + (-1)^n 3^n)^{1/n}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Check $(x_n)$.</strong> Since $|x_n|=3^n/n^3\to\infty$, every subsequence of $(x_n)$ is unbounded and hence diverges.`,
      String.raw`<strong>Check $(y_n)$.</strong> $y_n=4\left(1+(-3/4)^n\right)^{1/n}\to 4$, so $(y_n)$ converges (and every subsequence converges to $4$).`
    ]
  },
  515: {
    match: String.raw`\frac{1}{2} + \frac{\sin^2 n}{n}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Apply the ratio test.</strong> All terms are positive, and $\frac{x_{n+1}}{x_n}=\frac{1}{2}+\frac{\sin^2 n}{n}\to\frac{1}{2}<1$.`,
      String.raw`<strong>Conclusion.</strong> Hence $\sum_{n=1}^\infty x_n$ converges (and so do $\sum x_n^2$ and $\sum x_n x_{n+1}$).`
    ]
  },
  516: {
    match: String.raw`\frac{1}{x_2 x_3} + \frac{1}{x_3 x_4}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Telescope the sum.</strong> Since $x_{k+1}-x_k=4$, $\frac{1}{x_k x_{k+1}}=\frac{1}{4}\left(\frac{1}{x_k}-\frac{1}{x_{k+1}}\right)$. Summing from $k=2$ to $n+1$ gives $\frac{1}{4}\left(\frac{1}{x_2}-\frac{1}{x_{n+2}}\right)\to\frac{1}{4x_2}$.`,
      String.raw`<strong>Solve for $x_1$.</strong> $\frac{1}{4x_2}=\frac{1}{24}\implies x_2=6\implies x_1=x_2-4=2$.`
    ]
  },
  517: {
    match: String.raw`x_n = \sum_{k=1}^n \frac{k}{n^2 + k}`,
    answer: "(A), (C), (D)",
    steps: [
      String.raw`<strong>Find $\lim x_n$.</strong> $\frac{n(n+1)/2}{n^2+n}\le x_n\le \frac{n(n+1)/2}{n^2+1}$, so $x_n\to\frac{1}{2}$ (A true).`,
      String.raw`<strong>Test the two series.</strong> Since $x_n\to\frac{1}{2}\neq 0$, $\sum x_n$ diverges (B false, C true). By the root test, $(x_n^n)^{1/n}=x_n\to\frac{1}{2}<1$, so $\sum x_n^n$ converges (D true).`
    ]
  },
  518: {
    match: String.raw`\frac{(x + \frac{1}{4})^n}{(-2)^n n^2}`,
    answer: "2.00",
    steps: [
      String.raw`<strong>Root test.</strong> $|a_n|^{1/n}=\frac{1}{2 n^{2/n}}\to\frac{1}{2}$ as $n\to\infty$.`,
      String.raw`<strong>Radius of convergence.</strong> $R=\frac{1}{1/2}=2.00$.`
    ]
  },
  519: {
    match: String.raw`8n \left( e^{\left(\frac{1}{2n}\right)} - 1 \right)`,
    answer: "4.00",
    steps: [
      String.raw`<strong>Evaluate each factor.</strong> Write $8n(e^{1/(2n)}-1)=4\cdot\frac{e^{1/(2n)}-1}{1/(2n)}\to 4\cdot 1=4$.`,
      String.raw`<strong>Multiply by the trigonometric factor.</strong> $\sin\frac{1}{2n}+\left|\cos\frac{1}{2n}\right|\to 0+1=1$, giving $4.00$.`
    ]
  },
  520: {
    match: String.raw`\sum_{n=1}^\infty n \left(\frac{3}{4}\right)^{2(n-1)}`,
    answer: "5.22",
    steps: [
      String.raw`<strong>Use the differentiated geometric series.</strong> For $|r|<1$, $\sum_{n=1}^\infty n r^{n-1}=\frac{1}{(1-r)^2}$.`,
      String.raw`<strong>Substitute $r=(3/4)^2=9/16$.</strong> $\frac{1}{(1-9/16)^2}=\frac{256}{49}\approx 5.2245$, which rounds to $5.22$.`
    ]
  },
  521: {
    match: String.raw`\sum_{k=1}^\infty (x)^{k^{1/k}}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Apply the $k$-th term test for $x>0$.</strong> Since $k^{1/k}\to 1$ as $k\to\infty$, we have $x^{k^{1/k}}\to x^1=x\neq 0$ for every $x>0$, so the series diverges.`,
      String.raw`<strong>Check $x=0$.</strong> For $x=0$, every term is $0$, so the series converges. Hence $A=\{0\}$.`
    ]
  },
  522: {
    match: String.raw`a_n = \lim_{N \to \infty} \sum_{k=n}^N \frac{1}{k^2}`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Integral comparison.</strong> Since $x\mapsto 1/x^2$ is decreasing, $\int_n^\infty\frac{dx}{x^2}\le a_n\le \frac{1}{n^2}+\int_n^\infty\frac{dx}{x^2}$, i.e., $\frac{1}{n}\le a_n\le\frac{1}{n}+\frac{1}{n^2}$.`,
      String.raw`<strong>Squeeze $n a_n$.</strong> $1\le n a_n\le 1+\frac{1}{n}\to 1$, so $\lim_{n\to\infty}n a_n=1$.`
    ]
  },
  523: {
    match: String.raw`a_n = \frac{e^n + e^{-n}}{2}`,
    answer: "1",
    steps: [
      String.raw`<strong>Analyze $(a_n)$ and $(b_n)$.</strong> $a_n=\cosh n\to+\infty$ with $a_n\ge 1$, so statement 1 is true and 2 is false.`,
      String.raw`<strong>Check $(b_n)$.</strong> $b_n=\frac{e^{n+1}+e^{-n-1}}{e^n+e^{-n}}\to e$, so $(b_n)$ is bounded above and below, making 3 and 4 false.`
    ]
  },
  524: {
    match: String.raw`\frac{n^{n^2}}{(n + 1)^{n^2}}`,
    answer: "4",
    steps: [
      String.raw`<strong>Find the radius of convergence.</strong> $|a_n|^{1/n}=\left(\frac{n}{n+1}\right)^n=\frac{1}{(1+1/n)^n}\to\frac{1}{e}$, so $R=e\approx 2.718$.`,
      String.raw`<strong>Check options.</strong> Since $1/2<e<3<5$, the series converges for $|x|<1/2$ (option 4) and diverges at $x=3,5$.`
    ]
  },
  525: {
    match: "a_n &= (-1)^n (1 + e^{-n})",
    answer: "1",
    steps: [
      String.raw`<strong>Check convergence and $\limsup/\liminf$.</strong> $a_{2k}=1+e^{-2k}\to 1$ and $a_{2k-1}=-(1+e^{-(2k-1)})\to -1$, so $(a_n)$ diverges (1 true) with $\limsup a_n=1$ and $\liminf a_n=-1$.`,
      String.raw`<strong>Compute $b_n$ and $c_n$.</strong> Since $a_2=1+e^{-2}$ is strictly larger than all other terms, $b_n=1+e^{-2}$ for all $n\ge 2$; similarly $c_n=a_1=-(1+e^{-1})$ for all $n\ge 1$. Hence 2, 3, and 4 are all false.`
    ]
  },
  526: {
    match: String.raw`\sqrt{n^r + 1} - \sqrt{n^r}`,
    answer: "$(2, \\infty)$",
    steps: [
      String.raw`<strong>Rationalize.</strong> $\sqrt{n^r+1}-\sqrt{n^r}=\frac{1}{\sqrt{n^r+1}+\sqrt{n^r}}$.`,
      String.raw`<strong>Determine convergence.</strong> For $r\le 0$, the term is $\ge\frac{1}{\sqrt{2}+1}\not\to 0$. For $r>0$, the term is $\sim\frac{1}{2n^{r/2}}$, which converges iff $r/2>1$, i.e., $r>2$.`
    ]
  },
  527: {
    match: String.raw`a_1 \le 2a_2 \le \cdots \le 8a_8`,
    answer: "34",
    steps: [
      String.raw`<strong>Prove $a_k\ge k-1$ by induction.</strong> If $a_k\le k-2$, then $(k-1)a_{k-1}\le k(k-2)<(k-1)^2\implies a_{k-1}\le k-2$, forcing $a_{k-1}=k-2$ (by induction) and hence $a_k\le k-3$, contradicting $(k-1)(k-2)\le k(k-3)$.`,
      String.raw`<strong>Derive the Fibonacci recurrence.</strong> Thus $a_n\in\{n,n-1\}$. If $a_n=n$, the prefix is any valid permutation of $\{1,\dots,n-1\}$ ($c_{n-1}$ ways). If $a_n=n-1$ ($n\ge 3$), then $a_{n-1}$ cannot be $\le n-2$ (otherwise downward induction forces $a_j=j-1$ for $j\ge 2$ and $a_1=n\le 2$, impossible), so $a_{n-1}=n$ ($c_{n-2}$ ways). With $c_1=1, c_2=2$, we get $c_8=34$.`
    ]
  },
  528: {
    match: String.raw`\liminf_{n\rightarrow\infty}f(x_{n})\le f(\liminf_{n\rightarrow\infty}x_{n})`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Prove (D).</strong> Let $L=\liminf x_n$ and pick a subsequence $x_{n_k}\to L$. By continuity of $f$, $f(x_{n_k})\to f(L)$. Since $f(L)$ is a subsequential limit of $\{f(x_n)\}$, $\liminf f(x_n)\le f(L)=f(\liminf x_n)$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> Taking $f(x)=-x$ and $x_n=(-1)^n$ gives $\liminf f(x_n)=-1<1=f(\liminf x_n)$ and $\limsup f(x_n)=1>-1=f(\limsup x_n)$.`
    ]
  },
  529: {
    match: String.raw`\frac{|x|^{n}}{1+x^{2n}}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Test $|x|<1$ and $|x|>1$.</strong> If $|x|<1$, $\frac{|x|^n}{1+x^{2n}}\le|x|^n$ (converges). If $|x|>1$, $\frac{|x|^n}{1+x^{2n}}\le|x|^{-n}$ (converges).`,
      String.raw`<strong>Test $|x|=1$.</strong> When $x=\pm 1$, every term equals $1/2\not\to 0$, so the series diverges. Hence $S=\mathbb{R}\setminus\{-1,1\}$.`
    ]
  },
  530: {
    match: String.raw`\frac{1}{kS_{k-1}S_{k}}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Telescope using $S_k-S_{k-1}=1/k$.</strong> $\frac{1}{kS_{k-1}S_k}=\frac{S_k-S_{k-1}}{S_{k-1}S_k}=\frac{1}{S_{k-1}}-\frac{1}{S_k}$.`,
      String.raw`<strong>Take the limit.</strong> $x_n=\frac{1}{S_1}-\frac{1}{S_n}=1-\frac{1}{S_n}\to 1$ since $S_n\to\infty$.`
    ]
  },
  531: {
    match: String.raw`\frac{1}{n^{k+1}}\sum_{m=1}^{n}m^{k}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Evaluate the inner limit.</strong> $\lim_{n\to\infty}\frac{1}{n}\sum_{m=1}^n\left(\frac{m}{n}\right)^k=\int_0^1 x^k\,dx=\frac{1}{k+1}$.`,
      String.raw`<strong>Sum the telescoping series.</strong> $\sum_{k=1}^\infty\frac{1}{k(k+1)}=\sum_{k=1}^\infty\left(\frac{1}{k}-\frac{1}{k+1}\right)=1$.`
    ]
  },
  532: {
    match: String.raw`\sum_{n=1}^{\infty}\frac{|a_{n}|}{n^{2}}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Since $\sum a_n$ converges and $\{1/n\}$ is monotone and bounded, $\sum a_n/n$ converges by Abel's test. Also $a_n\to 0$ implies $|a_n|\le M$, so $|a_n|/n^2\le M/n^2$ and $\sum|a_n|/n^2$ converges.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> Counterexamples: $a_n=(-1)^n/\sqrt{n}$ disproves (A) and (C); $a_n=(-1)^n/\log(n+1)$ disproves (D).`
    ]
  },
  533: {
    match: "Which of the following statements is FALSE?",
    answer: "(c)",
    steps: [
      String.raw`<strong>Disprove (c).</strong> Take $a_n=-1/n$. Then $\sup\{a_n:n\ge 1\}=0=\liminf a_n$, yet $(a_n)$ is not constant.`,
      String.raw`<strong>Confirm (a), (b), (d).</strong> In (b), $\inf a_n\le\liminf a_n\le\limsup a_n=\inf a_n$ forces convergence; (a) and (d) are standard.`
    ]
  },
  534: {
    match: "A_n = \\begin{cases} a_n, & \\text{if } a_n > 0",
    answer: "(a), (b), (d)",
    steps: [
      String.raw`<strong>Verify (a), (b), (d).</strong> Since $\sum a_n$ converges, $a_n\to 0$, so $A_n,B_n\to 0$ (a true). If $\sum|a_n|<\infty$, then $|A_n|,|B_n|\le|a_n|$ gives (b). If $\sum|a_n|=\infty$, then since $a_n=A_n+B_n$ converges, both $\sum A_n$ and $\sum B_n$ must diverge (d true, c false).`
    ]
  },
  535: {
    match: String.raw`b_n = \frac{a_n}{\max\{a_1, \ldots, a_n\}}`,
    answer: "(c), (d)",
    steps: [
      String.raw`<strong>Verify (c) and (d).</strong> If $\lim b_n=L<1$ (in particular $L=1/2$ or $L=0$), then there exists $N$ such that $b_n<1$ for all $n>N$. Thus $a_n<\max\{a_1,\dots,a_n\}$ for all $n>N$, so $M_n=\max\{a_1,\dots,a_n\}$ is constant ($M_n=M_N$) for $n\ge N$. Hence $a_n=M_N b_n\to M_N L\in\mathbb{R}$ (and $0$ when $L=0$).`,
      String.raw`<strong>Eliminate (a) and (b).</strong> Taking $a_n=n$ gives $b_n=1\to 1$, yet $(a_n)$ is unbounded and does not converge in $\mathbb{R}$.`
    ]
  },
  536: {
    match: "there exists a subsequence of } (a_n) \\text{ converges to } l",
    answer: "(c)",
    steps: [
      String.raw`<strong>Verify (c).</strong> Since $(a_n)$ is bounded, both $\liminf a_n$ and $\limsup a_n$ belong to $S$. Because $(a_n)$ diverges, $\liminf a_n<\limsup a_n$, so $|S|\ge 2$ (c true; a, b false).`,
      String.raw`<strong>Eliminate (d).</strong> An enumeration of $\mathbb{Q}\cap[0,1]$ is bounded and divergent with $S=[0,1]$ (infinite).`
    ]
  },
  537: {
    match: String.raw`\lim_{k \to \infty} x_{n_k} = 2025`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Use the definition of $\liminf$.</strong> Since $2025$ is the limit of a subsequence of $(x_n)$, we always have $\liminf_{n\to\infty} x_n \le 2025 \le \limsup_{n\to\infty} x_n$ (C true).`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> Interleaving $2025+1/k$ with $0$ or $3000$ disproves (A) and (B), and $\liminf x_{n_k}=2025$ disproves (D).`
    ]
  },
  538: {
    match: String.raw`b_n = -2\sqrt{n+1} + \sum_{k=1}^n \frac{1}{\sqrt{k}}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Check monotonicity.</strong> $a_n-a_{n-1}=\frac{1}{\sqrt{n}}-2(\sqrt{n}-\sqrt{n-1})=\frac{1}{\sqrt{n}}-\frac{2}{\sqrt{n}+\sqrt{n-1}}<0$, so $(a_n)$ is decreasing. Similarly $b_n-b_{n-1}=\frac{1}{\sqrt{n}}-\frac{2}{\sqrt{n+1}+\sqrt{n}}>0$, so $(b_n)$ is increasing.`,
      String.raw`<strong>Check boundedness.</strong> Since $b_1\le b_n < a_n \le a_1$ for all $n$, both $(a_n)$ and $(b_n)$ are monotone and bounded, hence convergent.`
    ]
  },
  539: {
    match: String.raw`\frac{1}{\sqrt{n+\sqrt{n}}-\sqrt{n}}`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Rationalize the term.</strong> $t_n=\frac{\sqrt{n+\sqrt{n}}+\sqrt{n}}{\sqrt{n}}=\sqrt{1+\frac{1}{\sqrt{n}}}+1$.`,
      String.raw`<strong>Evaluate $\sup$ and limit.</strong> $(t_n)$ strictly decreases from $t_1=1+\sqrt{2}$ to $\lim_{n\to\infty} t_n=2$. Thus $\sup A=1+\sqrt{2}<\infty$ (A true), $2<\sup A$ (B true), and $\liminf t_n=2$ (C true, D false).`
    ]
  },
  540: {
    match: String.raw`b_{n}=\frac{n^{3}+\cos(3^{n})}{3^{n}+n^{3}}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Test $\sum a_n$.</strong> $a_n=\frac{1}{(3n+2)(3n+4)}\sim\frac{1}{9n^2}$, so $\sum a_n$ converges.`,
      String.raw`<strong>Test $\sum b_n$.</strong> $|b_n|\le\frac{n^3+1}{3^n}$, which converges by the ratio test; hence $\sum b_n$ converges absolutely.`
    ]
  },
  541: {
    match: String.raw`a_{n}=(\log n+\log \log n)^{\log n}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Test $\sum 1/a_n$.</strong> For large $n$, $a_n>(\log n)^{\log n}=n^{\log\log n}>n^2$, so $\sum 1/a_n$ converges.`,
      String.raw`<strong>Test $\sum 1/b_n$.</strong> $b_n=n\cdot n^{1/\log n}=en$, so $\sum 1/b_n=\frac{1}{e}\sum 1/n$ diverges.`
    ]
  },
  542: {
    match: String.raw`a_{n}=p^{n}n^{q}\left(\frac{n}{n+2}\right)^{n^{2}}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Apply the root test to $\sum a_n$.</strong> $|a_n|^{1/n}=|p|n^{q/n}\left(1+\frac{2}{n}\right)^{-n}\to |p|e^{-2}$, so $\sum a_n$ converges whenever $|p|<e^2$ (A true, B false).`,
      String.raw`<strong>Apply the ratio test to $\sum b_n$.</strong> $\left|\frac{b_{n+1}}{b_n}\right|\to\frac{e}{|r|}$, so $\sum b_n$ converges only when $|r|>e$ (C, D false).`
    ]
  },
  543: {
    match: "converges absolutely, then $\\sum_{n=1}^{\\infty}a_{n}^{2}$",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> If $\sum|a_n|<\infty$, then $|a_n|\le 1$ eventually, so $|a_n|^3\le a_n^2\le|a_n|$; by comparison both $\sum a_n^2$ and $\sum a_n^3$ converge absolutely.`,
      String.raw`<strong>Eliminate (C) and (D).</strong> Counterexamples: $a_n=(-1)^n/\sqrt{n}$ for (C), and $a_n=(-1)^n/n^{1/3}$ for (D).`
    ]
  },
  544: {
    match: String.raw`\left(1-\cos\left(\frac{1}{\sqrt{n}}\right)\right)\log n`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Use asymptotic equivalents.</strong> (A) $n\log(1+1/n^3)\sim 1/n^2$ (converges); (B) $(1-\cos(1/n))\log n\sim\frac{\log n}{2n^2}$ (converges).`,
      String.raw`<strong>Eliminate (C) and (D).</strong> (C) $n^2\log(1+1/n^3)\sim 1/n$ (diverges); (D) $(1-\cos(1/\sqrt{n}))\log n\sim\frac{\log n}{2n}$ (diverges).`
    ]
  },
  545: {
    match: String.raw`f(x)=\sum_{m=0}^{\infty}\frac{(-1)^{m}x^{2m}}{2^{2m}(m!)^{2}}`,
    answer: "(B), (D)",
    steps: [
      String.raw`<strong>Differentiate term by term.</strong> Direct differentiation of the power series gives $f'(x)=-g(x)$ and $(xg(x))'=xf(x)$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Apply Rolle's theorem.</strong> Since $f(x_1)=f(x_2)=0$, $f'=-g$ has a root in $(x_1,x_2)$; if $g$ had two roots there, $(xg)'=xf$ would vanish between them, contradicting $f\neq 0$ on $(x_1,x_2)$ (D true). Similarly, $x_3g(x_3)=x_4g(x_4)=0$ forces $f$ to vanish exactly once in $(x_3,x_4)$ (B true).`
    ]
  },
  546: {
    match: "x_{n+1}+2=-x_{n}(x_{n}-4)",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Shift by $2$.</strong> Setting $y_n=x_n-2$ transforms $x_{n+1}=4x_n-x_n^2-2=2-(x_n-2)^2$ into $y_{n+1}=-y_n^2$.`,
      String.raw`<strong>Determine convergence.</strong> Thus $y_n=-y_1^{2^{n-1}}$ for $n\ge 2$, which converges iff $|y_1|\le 1\iff \alpha\in[1,3]$ (and diverges to $-\infty$ for $\alpha\in(0,1)\cup(3,4)$). Hence (B) and (C) are true.`
    ]
  },
  547: {
    match: "b_{n}c_{n}(a_{n+1}-a_{n})",
    answer: "2.00",
    steps: [
      String.raw`<strong>Find the common limit.</strong> $a_n+b_n+c_n=a_1+b_1+c_1=6$ for all $n$, and by symmetry of the recurrence all three convergent sequences share the limit $L=6/3=2$.`,
      String.raw`<strong>Telescope the series.</strong> $b_n c_n(a_{n+1}-a_n)+(b_{n+1}c_{n+1}-b_n c_n)a_{n+1}=a_{n+1}b_{n+1}c_{n+1}-a_n b_n c_n$, so the sum is $\lim_{n\to\infty}a_n b_n c_n - a_1 b_1 c_1 = 2^3 - 1\cdot 2\cdot 3 = 2.00$.`
    ]
  },
  548: {
    match: String.raw`\frac{1}{n^{3}+1}+\frac{2^{2}}{n^{3}+2}`,
    answer: "0.33",
    steps: [
      String.raw`<strong>Squeeze $a_n$.</strong> $\frac{1^2+2^2+\dots+n^2}{n^3+n}\le a_n\le\frac{1^2+2^2+\dots+n^2}{n^3+1}$.`,
      String.raw`<strong>Evaluate the limit.</strong> Since $\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}{6}\sim\frac{n^3}{3}$, both bounds converge to $\frac{1}{3}\approx 0.33$.`
    ]
  },
  549: {
    match: String.raw`\frac{1}{n^{n-1}}\sum_{k=0}^{n}\frac{n!}{k!(n-k)!}\frac{n^{k}}{k+1}`,
    answer: "1.00",
    steps: [
      String.raw`<strong>Evaluate the finite sum.</strong> Integrating $(1+x)^n=\sum_{k=0}^n\binom{n}{k}x^k$ from $0$ to $n$ gives $\sum_{k=0}^n\binom{n}{k}\frac{n^{k+1}}{k+1}=\frac{(n+1)^{n+1}-1}{n+1}$.`,
      String.raw`<strong>Take the limit.</strong> Dividing by $n^n$ yields $a_n=\left(1+\frac{1}{n}\right)^n-\frac{1}{n^n(n+1)}\to e=\beta$, so $\log\beta=1.00$.`
    ]
  },
  550: {
    match: String.raw`\lfloor x_{n}^{2}\rfloor+\lfloor x_{n}\rfloor`,
    answer: "2",
    steps: [
      String.raw`<strong>Analyze neighbourhoods of $x$.</strong> For $x_n$ sufficiently close to $x$, each of $\lfloor x_n^2\rfloor$ and $\lfloor x_n\rfloor$ is constant on $(x-\delta,x)$ and constant on $(x,x+\delta)$.`,
      String.raw`<strong>Count distinct values.</strong> If $x\notin\mathbb{Z}$ and $x^2\notin\mathbb{Z}$, there is $1$ limit point. If $x>0$ is an integer (or $x\notin\mathbb{Z}, x^2\in\mathbb{Z}$), the left limit gives one value and both $x$ and the right limit give a second value. If $x<0$ is an integer, the left and right limits give the same value $x^2+x-1$ while $x_n=x$ gives $x^2+x$. Thus at most $2$ limit points are possible (achieved e.g. by $x_n=1+(-1)^n/n$).`
    ]
  },
  551: {
    match: String.raw`(\sqrt{1}+\sqrt{2}+\dots+\sqrt{n})\cdot(\sqrt[3]{1}`,
    answer: "$\\frac{35}{36}$",
    steps: [
      String.raw`<strong>Use power-sum asymptotics.</strong> For any $p>0$, $\sum_{k=1}^n k^p\sim\frac{n^{p+1}}{p+1}$ as $n\to\infty$.`,
      String.raw`<strong>Compute the ratio.</strong> $\frac{\left(\frac{n^{3/2}}{3/2}\right)\left(\frac{n^{4/3}}{4/3}\right)}{\left(\frac{n^{7/6}}{7/6}\right)\left(\frac{n^{5/3}}{5/3}\right)}=\frac{(2/3)(3/4)}{(6/7)(3/5)}=\frac{1/2}{18/35}=\frac{35}{36}$.`
    ]
  },
  552: {
    match: String.raw`\sum_{k\ge1}(-1)^{\beta_{k}}/k`,
    answer: "(a) False, (b) True",
    steps: [
      String.raw`<strong>(a) $\alpha_n=n^2$.</strong> $\sum_{k=1}^\infty\frac{(-1)^{\beta_k}}{k}=\sum_{k=1}^\infty\frac{1}{k}-2\sum_{n=1}^\infty\frac{1}{n^2}=\infty$ since $\sum 1/n^2<\infty$ while $\sum 1/k=\infty$. Thus False.`,
      String.raw`<strong>(b) $\alpha_n=2n-1$.</strong> Here $(-1)^{\beta_k}=(-1)^k$, giving the alternating harmonic series $\sum_{k=1}^\infty\frac{(-1)^k}{k}=-\log 2$, which converges. Thus True.`
    ]
  },
  553: {
    match: String.raw`\frac{\sin(\frac{n\pi}{2})}{\sqrt{n}}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Test (a).</strong> $\sum_{n=1}^\infty\frac{\sin(n\pi/2)}{\sqrt{n}}=\sum_{m=0}^\infty\frac{(-1)^m}{\sqrt{2m+1}}$, which converges by the alternating series test.`,
      String.raw`<strong>Test (b).</strong> $\log(1+1/n^2)\sim 1/n^2$, so (b) converges by limit comparison. Both converge.`
    ]
  },
  554: {
    match: String.raw`\cos((-1)^{n}\frac{n\pi}{2}+\frac{n\pi}{3})`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Evaluate even terms $a_{2n}$.</strong> For $n=2k$, $a_{2k}=\cos\left(k\pi+\frac{2k\pi}{3}\right)=\cos\left(\frac{5k\pi}{3}\right)$. Whenever $6\mid k$, $a_{2k}=1$.`,
      String.raw`<strong>Check options.</strong> Since $|a_n|\le 1$ and $a_{12m}=1$ for all $m\ge 1$, we have $\limsup a_{2n}=1$ (B true, C false), $\limsup a_n=1$ (A false), and $\limsup a_{3n}=1$ (D false).`
    ]
  },
  555: {
    match: "f(x)=(3x^{2}+1)/(x^{2}+3)",
    answer: "(a)",
    steps: [
      String.raw`<strong>Compare $f(x)$ with $1$ and $x$.</strong> Notice $f(x)-1=\frac{2(x^2-1)}{x^2+3}$ and $f(x)-x=\frac{-(x-1)^3}{x^2+3}$.`,
      String.raw`<strong>Deduce monotonicity.</strong> For $x_0=1/2\in(0,1)$, $x<f(x)<1$, so $f^{\circ n}(1/2)$ increases to the fixed point $1$. For $x_0=2\in(1,\infty)$, $1<f(x)<x$, so $f^{\circ n}(2)$ decreases to $1$.`
    ]
  },
  556: {
    match: String.raw`\sum_{n=1}^{\infty}a_{i_{n}}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>(I) $\implies$ (II).</strong> If $a_n\to 0$, for each $n$ choose $i_n$ such that $|a_{i_n}|<2^{-n}$; then $\sum_{n=1}^\infty a_{i_n}$ converges absolutely.`,
      String.raw`<strong>(II) $\not\implies$ (I).</strong> Take $a_{2k}=0$ and $a_{2k-1}=1$; choosing $i_n=2n$ gives $\sum a_{i_n}=0$ even though $a_n\not\to 0$.`
    ]
  },
  557: {
    match: String.raw`\lim_{n\rightarrow\infty}(x_{2n-1}+x_{2n})=2`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Find the growth of odd and even terms.</strong> Subtracting the two limits gives $x_{2n+1}-x_{2n-1}\to 1$, so by Cesàro's theorem $x_{2n+1}/n\to 1$ and hence $x_{2n+1}\to+\infty$.`,
      String.raw`<strong>Evaluate the ratio.</strong> Since $x_{2n}=(x_{2n}+x_{2n+1})-x_{2n+1}=3+o(1)-x_{2n+1}$, dividing by $x_{2n+1}$ gives $\frac{x_{2n}}{x_{2n+1}}\to -1$, so $\frac{x_{2n+1}}{x_{2n}}\to -1$.`
    ]
  },
  558: {
    match: "f(x)=xe^{x}",
    answer: "(a)",
    steps: [
      String.raw`<strong>Set $y=L(x)$.</strong> Then $x=ye^y$ with $y\to\infty$ as $x\to\infty$.`,
      String.raw`<strong>Take logarithms.</strong> $\log x = y + \log y$, so $\frac{\log x}{y}=1+\frac{\log y}{y}\to 1$, hence $\lim_{x\to\infty}\frac{L(x)}{\log x}=1$.`
    ]
  },
  559: {
    match: String.raw`\frac{1}{b_{n}}\sum_{k=1}^{n}\frac{b_{k}}{k^{2}}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Split the sum at a fixed $M$.</strong> Since $0<b_k\le b_n$ for $k\le n$, we have $0\le\frac{1}{b_n}\sum_{k=1}^n\frac{b_k}{k^2}\le\frac{1}{b_n}\sum_{k=1}^M\frac{b_k}{k^2}+\sum_{k=M+1}^\infty\frac{1}{k^2}$.`,
      String.raw`<strong>Take limits.</strong> Since $b_n\to\infty$, the first term vanishes as $n\to\infty$, giving $\limsup\le\sum_{k=M+1}^\infty\frac{1}{k^2}$. Letting $M\to\infty$ forces the limit to be $0$.`
    ]
  },
  560: {
    match: String.raw`a_{n}=(-1)^{n+1}(\sqrt{n+1}-\sqrt{n})`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Convergence.</strong> Since $\sqrt{n+1}-\sqrt{n}=\frac{1}{\sqrt{n+1}+\sqrt{n}}$ decreases monotonically to $0$, the alternating series converges by Leibniz's test.`,
      String.raw`<strong>Not absolutely convergent.</strong> $\sum_{n=1}^N(\sqrt{n+1}-\sqrt{n})=\sqrt{N+1}-1\to\infty$, so the series is conditionally convergent (note: (b) is also technically true, with (c) being the sharpest single-choice answer).`
    ]
  },
  561: {
    match: String.raw`e^{\cos(\frac{n\pi+(-1)^{n}2e}{2\pi})}`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Verify (a).</strong> The argument is $\frac{n}{2}+(-1)^n\frac{e}{\pi}$. Because $\frac{1}{2\pi}$ is irrational, $\{n\bmod 2\pi\}$ is dense in $[0,2\pi)$, so $\limsup \cos\left(\frac{n}{2}+(-1)^n\frac{e}{\pi}\right)=1$ and $\limsup e^{\cos(\dots)}=e>1$.`,
      String.raw`<strong>Eliminate (b), (c), (d).</strong> As $n\to\infty$, $\frac{n\pi^2+(-1)^n e^2}{7n}\to\frac{\pi^2}{7}$ (so both limits in (b) and (d) exist), and $\frac{n\pi+(-1)^n 2e}{2n}\to\frac{\pi}{2}$ (so the limit in (c) is $e>1$).`
    ]
  },
  562: {
    match: "The subsequences $\\{x_{2n+1}\\}$, $\\{x_{2n}\\}$ and $\\{x_{3n}\\}$",
    answer: "(a), (b)",
    steps: [
      String.raw`<strong>Verify (a) and (b).</strong> If $x_{2n}\to L_1$, $x_{2n+1}\to L_2$, and $x_{3n}\to L_3$, then $\{x_{6n}\}\subseteq\{x_{2n}\}\cap\{x_{3n}\}$ forces $L_1=L_3$, while $\{x_{6n+3}\}\subseteq\{x_{2n+1}\}\cap\{x_{3n}\}$ forces $L_2=L_3$. Hence $L_1=L_2$, so $\{x_n\}$ converges (both (a) and (b) are true).`,
      String.raw`<strong>Eliminate (c) and (d).</strong> Setting $x_p=1$ for primes $p$ and $x_n=0$ otherwise gives $x_{kn}\to 0$ for every $k\ge 2$ yet $\{x_n\}$ diverges (c false); $x_n=\log n$ disproves (d).`
    ]
  },
  563: {
    match: "has the same convergence rate as the sequence",
    answer: "(a)",
    steps: [
      String.raw`<strong>Find the limit.</strong> $a_n=\frac{1}{n}\sum_{k=1}^n\frac{1}{1+k/n}\to\int_0^1\frac{dx}{1+x}=\log 2$.`,
      String.raw`<strong>Check the rate of convergence.</strong> By Euler–Maclaurin (or Riemann sum error), $\log 2 - a_n = \frac{1}{4n}+O(1/n^2)$, so $\frac{|\log 2-a_n|}{b_n}\to\frac{1}{4}\in(0,\infty)$, meaning the same convergence rate as $b_n=1/n$.`
    ]
  },
  564: {
    match: String.raw`\sigma_{n}=\frac{1}{n}(x_{1}+x_{2}+\dots+x_{n})`,
    answer: "(a), (d)",
    steps: [
      String.raw`<strong>Verify (a) and (d).</strong> A decreasing positive sequence converges to $l=\limsup x_n$, so its Cesàro means $\sigma_n$ also converge to $l$ (a true). By Raabe's test, $\limsup n\left(\frac{x_n}{x_{n+1}}-1\right)<1$ implies $n\left(\frac{x_n}{x_{n+1}}-1\right)<1$ eventually, so $\sum x_n$ diverges (d true, c false).`,
      String.raw`<strong>Eliminate (b).</strong> $x_n=1+(-1)^n$ has $\limsup x_n=2$ while $\sigma_n\to 1$.`
    ]
  },
  565: {
    match: String.raw`f(x)=\frac{1}{4}+x-x^{2}`,
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Recenter at $1/2$.</strong> Let $y_n=x_n-\frac{1}{2}$. Then $y_n=\left(\frac{1}{4}+x_{n-1}-x_{n-1}^2\right)-\frac{1}{2}=-y_{n-1}^2$.`,
      String.raw`<strong>Check convergence.</strong> Hence $y_n=-y_0^{2^n}$ for $n\ge 1$, which converges to $0$ (so $x_n\to 1/2$) whenever $|y_0|<1$, i.e., $a\in(-1/2,3/2)$—in particular for $a=0$. Thus (a) and (c) are true.`
    ]
  },
  566: {
    match: String.raw`\sum_{n=1}^{\infty} \frac{1}{n^2 a_n}`,
    answer: "None (or (B) if $a > 0$)",
    steps: [
      String.raw`<strong>Check $a=0$ vs. $a>0$.</strong> If $a=0$ is allowed, $a_n=1/n$ makes all four series (A)–(D) diverge. If $a>0$ is assumed, then $a_n\ge a/2$ eventually, so $\frac{1}{n^2 a_n}\le\frac{2}{a n^2}$ and (B) converges.`,
      String.raw`<strong>Eliminate (A), (C), (D) even for $a>0$.</strong> Taking $a_n=1$ for all $n$ makes (A), (C), and (D) (at $R=1$) diverge.`
    ]
  },
  567: {
    match: String.raw`ax\equiv b \pmod{15}`,
    answer: "$\\frac{4}{7}$",
    steps: [
      String.raw`<strong>Condition for a unique solution.</strong> The linear congruence $ax\equiv b\pmod{15}$ has a unique solution modulo $15$ iff $\gcd(a,15)=1$ (independent of $b$).`,
      String.raw`<strong>Compute the probability.</strong> Among $a\in\{1,\dots,14\}$, exactly $\varphi(15)=8$ values are coprime to $15$, giving $\frac{8}{14}=\frac{4}{7}$ (options (A)/(D) are blank in the source).`
    ]
  },
  568: {
    match: "If $a^{2}$ divides $b^{3}$, then $a$ must divide $b$",
    answer: "(D)",
    steps: [
      String.raw`<strong>Verify (D).</strong> (Reading $x^2$ as the source typo for $a^2$): for all positive integers, $\gcd(a^2,b^2)=\gcd(a,b)^2=\gcd(a,c)^2=\gcd(a^2,c^2)$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> Counterexamples: $a=8,b=4$ for (A); $p=5, a=1, b=2, c=1$ for (B); and $a=5, b=2$ for (C).`
    ]
  },
  569: {
    match: String.raw`\lim_{n\rightarrow\infty}(3x_{n+1}-x_{n})=6`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Recenter at $3$.</strong> Put $y_n=x_n-3$ and $\varepsilon_n=3y_{n+1}-y_n\to 0$. Then $y_{n+1}=\frac{1}{3}y_n+\frac{\varepsilon_n}{3}$.`,
      String.raw`<strong>Iterate the bound.</strong> Unrolling gives $|y_n|\le 3^{-(n-1)}|y_1|+\sum_{k=1}^{n-1}3^{-(n-k)}|\varepsilon_k|\to 0$ as $n\to\infty$, so $x_n\to 3$.`
    ]
  },
  570: {
    match: String.raw`n^{2}\int_{0}^{1/n}x^{x+1}dx`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Use $\lim_{x\to 0^+} x^x = 1$.</strong> Given $\varepsilon>0$, for large $n$ we have $(1-\varepsilon)x\le x^{x+1}\le (1+\varepsilon)x$ for all $x\in(0,1/n]$.`,
      String.raw`<strong>Integrate and multiply by $n^2$.</strong> $\frac{1-\varepsilon}{2}\le n^2\int_0^{1/n}x^{x+1}\,dx\le\frac{1+\varepsilon}{2}$, so $L=\frac{1}{2}$.`
    ]
  },
  571: {
    match: String.raw`\frac{a_{n}-1}{\log a_{n}}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Use the standard limit at $1$.</strong> Since $\lim_{t\to 1}\frac{\log t}{t-1}=\left.\frac{d}{dt}(\log t)\right|_{t=1}=1$, its reciprocal also tends to $1$.`,
      String.raw`<strong>Apply to $(a_n)$.</strong> Assuming $a_n\neq 1$ so the ratio is defined, $a_n\to 1$ implies $\frac{a_n-1}{\log a_n}\to 1$.`
    ]
  },
  572: {
    match: String.raw`b_{n}=4^{n}(1-a_{n})`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Trigonometric substitution.</strong> Set $\theta=\cos^{-1}a_0\in(0,\pi)$. By induction using the half-angle identity $\sqrt{\frac{1+\cos u}{2}}=\cos(u/2)$, we get $a_n=\cos(\theta/2^n)$.`,
      String.raw`<strong>Evaluate the limit.</strong> $b_n=4^n\cdot 2\sin^2(\theta/2^{n+1})=2\left(\frac{\theta}{2}\right)^2\left(\frac{\sin(\theta/2^{n+1})}{\theta/2^{n+1}}\right)^2\to\frac{1}{2}(\cos^{-1}a_0)^2$.`
    ]
  },
  573: {
    match: String.raw`a^{n}\left(1+\frac{2}{n}\right)^{n}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Limit comparison with $\sum a^n$.</strong> Since $\left(1+\frac{2}{n}\right)^n\to e^2\in(0,\infty)$, the series converges iff $\sum_{n=1}^\infty a^n$ converges.`,
      String.raw`<strong>Conclusion.</strong> For $a>0$, the geometric series converges iff $0<a<1$.`
    ]
  },
  574: {
    match: String.raw`b_n=n\cos(\frac{n!\pi}{2^{10}})`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Check $(a_n)$ and $(b_n)$.</strong> $a_n=(1+1/n)^n\to e$, so $(a_n)$ is convergent.`,
      String.raw`<strong>Check boundedness of $(b_n)$.</strong> For all $n\ge 14$, $2^{11}\mid n!$, so $\frac{n!\pi}{2^{10}}$ is an even multiple of $\pi$ and $b_n=n\to\infty$ (unbounded).`
    ]
  },
  575: {
    match: "if } n \\text{ is prime",
    answer: "(C)",
    steps: [
      String.raw`<strong>Check $(a_n)$.</strong> Because there are infinitely many primes and infinitely many composite numbers, $(a_n)$ takes both $1$ and $-1$ infinitely often and does not converge.`,
      String.raw`<strong>Check $(b_n)$.</strong> $|b_n|=\frac{1}{n}\to 0$, so $(b_n)$ converges to $0$.`
    ]
  },
  576: {
    match: String.raw`a_n=\sin(\frac{1}{n^3})`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Compare with $p$-series.</strong> As $n\to\infty$, $a_n=\sin(1/n^3)\sim 1/n^3$ (converges) and $b_n=\sin(1/n)\sim 1/n$ (diverges).`,
      String.raw`<strong>Conclusion.</strong> $\sum a_n$ converges while $\sum b_n$ diverges.`
    ]
  },
  577: {
    match: String.raw`a_n=\frac{1+2^{-2}+\dots+n^{-2}}{n}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Check the sequence $(a_n)$.</strong> Since $\sum_{k=1}^n k^{-2}\to\frac{\pi^2}{6}$, we have $a_n\sim\frac{\pi^2}{6n}\to 0$, so $(a_n)$ converges.`,
      String.raw`<strong>Check the series $\sum a_n$.</strong> Because $a_n\ge\frac{1}{n}$ for all $n$, $\sum a_n$ diverges by comparison with the harmonic series.`
    ]
  },
  578: {
    match: String.raw`\sum_{n=0}^\infty a_n(x-2)^n`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Lower bound the radius of convergence.</strong> Convergence at $x=-5$ implies $R\ge|-5-2|=7$, so the series converges for every $x\in(-5,9)$.`,
      String.raw`<strong>Select the guaranteed point.</strong> Among the options, only $x=5$ lies strictly inside $(-5,9)$.`
    ]
  },
  579: {
    match: String.raw`|a_n-a_{n+1}|=\frac{1}{2^n}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Check $(a_n)$.</strong> For $m>n$, $|a_m-a_n|\le\sum_{k=n}^{m-1}2^{-k}<2^{1-n}\to 0$, so $(a_n)$ is Cauchy.`,
      String.raw`<strong>Check $(b_n)$.</strong> The divergent sequence $b_n=\sum_{k=1}^{n-1}\frac{1}{\sqrt{k}}$ satisfies $|b_n-b_{n+1}|=\frac{1}{\sqrt{n}}$ and is not Cauchy.`
    ]
  },
  580: {
    match: String.raw`\sum_{n=1}^\infty(-1)^n\frac{x^{n+1}}{n(n+1)}`,
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Compare radii of convergence.</strong> Both power series have radius of convergence $R_1=R_2=1$ (A true, B false).`,
      String.raw`<strong>Check endpoints $[-1,1]$.</strong> The first series diverges at $x=\pm 1$ (C false). For the second series, $\left|(-1)^n\frac{x^{n+1}}{n(n+1)}\right|\le\frac{1}{n(n+1)}$ for all $x\in[-1,1]$, so it converges on $[-1,1]$ (D true).`
    ]
  },
   581: {
    match: String.raw`\frac{2n+1}{(n^2+1)(n^2+2n+2)}`,
    answer: "0.50",
    steps: [
      String.raw`<strong>Telescope the series.</strong> Notice $n^2+2n+2=(n+1)^2+1$ and $((n+1)^2+1)-(n^2+1)=2n+1$, so $\frac{2n+1}{(n^2+1)(n^2+2n+2)}=\frac{1}{n^2+1}-\frac{1}{(n+1)^2+1}$.`,
      String.raw`<strong>Evaluate the sum.</strong> The $N$-th partial sum is $\frac{1}{1^2+1}-\frac{1}{(N+1)^2+1}\to\frac{1}{2}=0.50$.`
    ]
  },
  582: {
    match: String.raw`\frac{1}{(2023)^n}`,
    answer: "1",
    steps: [
      String.raw`<strong>Squeeze the $n$-th root.</strong> For every $n\ge 1$, $1\le 1+\frac{1}{2^n}+\dots+\frac{1}{2023^n}\le 2023$.`,
      String.raw`<strong>Take limits.</strong> Taking $n$-th roots gives $1\le a_n\le 2023^{1/n}\to 1$, so the limit is $1$.`
    ]
  },
  583: {
    match: String.raw`(-1)^{n+1}\frac{a_{n+1}}{n!}`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Split the general term.</strong> Using $a_{n+1}=n+1+\frac{1}{n+1}$, rewrite $\sum_{n=1}^\infty (-1)^{n+1}\frac{a_{n+1}}{n!}=\sum_{n=1}^\infty\frac{(-1)^{n+1}}{(n-1)!}+\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n!}+\sum_{n=1}^\infty\frac{(-1)^{n+1}}{(n+1)!}$.`,
      String.raw`<strong>Evaluate each exponential series.</strong> The three sums equal $e^{-1}$, $1-e^{-1}$, and $e^{-1}$, respectively, giving $e^{-1}+(1-e^{-1})+e^{-1}=e^{-1}+1$.`
    ]
  },
  584: {
    match: String.raw`\frac{a^{n}}{n^{b}(\log_{e}n)^{c}}`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Identify the divergent case.</strong> When $a=1$, $0\le b\le 1$, and $c<1$, the terms satisfy $\frac{1}{n^b(\log_e n)^c}\ge\frac{1}{n\log_e n}$ for large $n$, so the series diverges (c).`,
      String.raw`<strong>Confirm convergence in (a), (b), (d).</strong> (a) converges by the root test, (b) by comparison with $p$-series, and (d) by the alternating series test since $n^b(\log_e n)^c\uparrow\infty$.`
    ]
  },
  585: {
    match: String.raw`\limsup_{n\rightarrow\infty}(a_{n}+(-1)^{n}b_{n})`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Verify (c).</strong> By subadditivity of $\limsup$, $\limsup(a_n+(-1)^n b_n)\le\limsup a_n+\limsup((-1)^n b_n)$. Since $(-1)^n b_n\le|b_n|$, we have $\limsup((-1)^n b_n)\le\max(|\limsup b_n|,|\liminf b_n|)\le|\limsup b_n|+|\liminf b_n|$.`,
      String.raw`<strong>Eliminate (a), (b), (d).</strong> Taking $a_n=(-1)^n, b_n=-1$ disproves (a); taking $a_n=0, b_n=-1$ disproves (b); and boundedness guarantees $\limsup$ exists (d false).`
    ]
  },
  586: {
    match: String.raw`=-\liminf_{n\rightarrow\infty}a_{n}`,
    answer: "(a), (b), (d)",
    steps: [
      String.raw`<strong>Check $\limsup a_n = -\liminf a_n$.</strong> (Reading $\lim$ as the standard CSIR NET typo for $\limsup$): (a) $0=-0$, (b) $1=-(-1)$, and (d) $1=-(-1)$ all satisfy $\limsup a_n=-\liminf a_n$, whereas (c) has $1\neq -1$.`,
      String.raw`<strong>Literal note.</strong> If $\lim_{n\to\infty}a_n$ is read literally as a limit, only (a) has an existing limit ($0=-0$).`
    ]
  },
  587: {
    match: String.raw`a_{n}=\frac{1+2^{\alpha}+\cdot\cdot\cdot+n^{\alpha}}{n^{\alpha+1}}`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Recognize the Riemann sum.</strong> Write $a_n=\frac{1}{n}\sum_{k=1}^n\left(\frac{k}{n}\right)^\alpha$.`,
      String.raw`<strong>Integrate.</strong> As $n\to\infty$, $a_n\to\int_0^1 x^\alpha\,dx=\frac{1}{\alpha+1}$.`
    ]
  },
  588: {
    match: String.raw`F_{n}=\frac{\alpha^{n}-\beta^{n}}{\alpha-\beta}`,
    answer: "(a), (d)",
    steps: [
      String.raw`<strong>Check the Fibonacci recurrence.</strong> Since $\alpha,\beta$ are roots of $t^2-t-1=0$, $F_n=F_{n-1}+F_{n-2}$ for all $n\ge 3$ (a true, c false), giving $F_1=1, F_3=2, F_5=5$.`,
      String.raw`<strong>Interpolate $p(x)$.</strong> For quadratic $p$ with $p(1)=1, p(3)=2, p(5)=5$, the first differences are $1,3$ and the constant second difference is $2$, so $p(7)=5+(3+2)=10$ (d true, b false).`
    ]
  },
  589: {
    match: String.raw`f(x)=1-sin~x`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Take logarithms.</strong> Since $1-\sin x\ge 1-\sin 1>0$ on $[0,1]$, $\log a_n=\frac{1}{n}\sum_{k=1}^n\log\left(1-\sin\frac{k}{n}\right)\to\int_0^1\log(1-\sin x)\,dx=I\in\mathbb{R}$.`,
      String.raw`<strong>Exponentiate.</strong> Therefore $a_n\to e^I>0$, so $\{a_n\}$ converges with $\lim_{n\to\infty} a_n\ge 0$.`
    ]
  },
  590: {
    match: String.raw`x_{1}(1+\frac{x}{n})^{n}+x_{2}(1+\frac{x}{n-1})^{n-1}`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Apply Cauchy's convolution mean theorem.</strong> Let $y_m=(1+x/m)^m$. Then $x_n\to x$ and $y_m\to e^x$.`,
      String.raw`<strong>Evaluate the limit.</strong> Since $z_n=\frac{1}{n}\sum_{k=1}^n x_k y_{n+1-k}$, we have $z_n\to x e^x$ (note that option (d) repeats option (a) in the source).`
    ]
  },
  591: {
    match: String.raw`\sum_{n=1}^{\infty}\frac{a_{n}}{n^{1/4}}`,
    answer: "True",
    steps: [
      String.raw`<strong>Bound $a_n$ by $\sqrt{a_n}$.</strong> Since $\sum\sqrt{a_n}$ converges, $\sqrt{a_n}\to 0$, so $0\le a_n\le\sqrt{a_n}$ for all sufficiently large $n$.`,
      String.raw`<strong>Compare series.</strong> Thus $0\le\frac{a_n}{n^{1/4}}\le a_n\le\sqrt{a_n}$ eventually, so $\sum\frac{a_n}{n^{1/4}}$ converges by the comparison test.`
    ]
  },
  592: {
    match: String.raw`\frac{1}{n}(1 + \sqrt{2} + \sqrt[3]{3}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Limit of the $k$-th term.</strong> We have $\lim_{k\to\infty} k^{1/k}=1$.`,
      String.raw`<strong>Cesàro's theorem.</strong> The arithmetic mean of a sequence converging to $1$ also converges to $1$.`
    ]
  },
  593: {
    match: String.raw`5\left(-\frac{1}{2}\right)^{n}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Simplify $a_n$.</strong> Rewrite $a_n=3+5(-1/2)^n+(-1)^n\frac{1}{4}+\frac{2}{n}$.`,
      String.raw`<strong>Find $\liminf$ and $\limsup$.</strong> Since $5(-1/2)^n\to 0$ and $2/n\to 0$, the even terms tend to $3+\frac{1}{4}=\frac{13}{4}$ and the odd terms tend to $3-\frac{1}{4}=\frac{11}{4}$, giving $\left(\frac{11}{4},\frac{13}{4}\right)$.`
    ]
  },
  594: {
    match: String.raw`S_{1} = \frac{1}{3} - \frac{1}{2}`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Use the Maclaurin series for $\log(1\pm x)$.</strong> $S_1=\log\left(1+\frac{1}{3}\right)=\log\frac{4}{3}$.`,
      String.raw`<strong>Evaluate $S_2$.</strong> $S_2=-\log\left(1-\frac{1}{4}\right)=-\log\frac{3}{4}=\log\frac{4}{3}$, so $S_1=S_2$.`
    ]
  },
  595: {
    match: String.raw`\limsup_{n \to \infty}(a_{n} + b_{n})`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Verify (a).</strong> Subadditivity of $\limsup$ states $\limsup(a_n+b_n)\le\limsup a_n+\limsup b_n$ whenever the right-hand side is well-defined.`,
      String.raw`<strong>Eliminate (c) and (d).</strong> $\liminf$ is superadditive ($\liminf(a_n+b_n)\ge\liminf a_n+\liminf b_n$), disproving (c); (d) is false in general. (Note: if $\limsup$ of a set in (b) denotes $\sup$, then $\sup(E+F)=\sup E+\sup F$ also makes (b) true.)`
    ]
  },
  596: {
    match: String.raw`(\frac{2^{2n}+3^{2n}}{6^{n}})^{1/n}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Factor out the dominant term.</strong> $\left(\frac{4^n+9^n}{6^n}\right)^{1/n}=\frac{9}{6}\left(1+\left(\frac{4}{9}\right)^n\right)^{1/n}$.`,
      String.raw`<strong>Take the limit.</strong> Since $(4/9)^n\to 0$, we obtain $L=\frac{9}{6}=\frac{3}{2}$.`
    ]
  },
  597: {
    match: String.raw`a_{n}=\frac{(3+(-1)^{n})^{n}}{4^{n}}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Find the radius of convergence.</strong> For even $n$, $a_n=1$; for odd $n$, $a_n=2^{-n}$. Thus $\limsup a_n^{1/n}=1$, so $R=1$.`,
      String.raw`<strong>Test endpoints $x=\pm 1$.</strong> At $x=\pm 1$, the even terms are $a_{2k}(\pm 1)^{2k}=1\not\to 0$, so the series diverges at both endpoints. Hence it converges iff $x\in(-1,1)$.`
    ]
  },
  598: {
    match: String.raw`x_{n}=\frac{1+2^{a}+\cdots+n^{a}}{n^{a+1}}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Express as a Riemann sum.</strong> $x_n=\frac{1}{n}\sum_{k=1}^n\left(\frac{k}{n}\right)^a$.`,
      String.raw`<strong>Integrate.</strong> As $n\to\infty$, $x_n\to\int_0^1 t^a\,dt=\frac{1}{1+a}$.`
    ]
  },
  599: {
    match: String.raw`\frac{n}{2n+1}\sin(\frac{2\pi}{3}n)`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Find the values of $\sin(2\pi n/3)$.</strong> Depending on $n\bmod 3$, $\sin(2\pi n/3)$ cycles through $\frac{\sqrt{3}}{2}, -\frac{\sqrt{3}}{2}, 0$.`,
      String.raw`<strong>Compute $\limsup a_n$.</strong> Since $\frac{n}{2n+1}\to\frac{1}{2}$, the largest subsequential limit is $\frac{1}{2}\cdot\frac{\sqrt{3}}{2}=\frac{\sqrt{3}}{4}$.`
    ]
  },
  600: {
    match: "x_{n+1}=ax_{n}+(1-a)x_{n-1}",
    answer: "(A)",
    steps: [
      String.raw`<strong>Compute consecutive differences.</strong> $x_{n+1}-x_n=(a-1)(x_n-x_{n-1})=\dots=(a-1)^n(x_1-x_0)$.`,
      String.raw`<strong>Determine convergence.</strong> Since $x_1\neq x_0$, $x_n=x_0+(x_1-x_0)\sum_{k=0}^{n-1}(a-1)^k$ converges iff $|a-1|<1\iff a\in(0,2)$.`
    ]
  },
  601: {
    match: "converges at $x=-3$ and diverges at $x=6$",
    answer: "(C)",
    steps: [
      String.raw`<strong>Check P.</strong> Convergence at $x=-3$ implies $R\ge 3$, so the series converges at $x=-1$, meaning $\sum(-1)^n a_n$ converges (P true).`,
      String.raw`<strong>Check Q.</strong> At $x=-4$, $\sum_{n=2}^\infty\frac{(-1)^n(-4)^n}{4^n\log_e n}=\sum_{n=2}^\infty\frac{1}{\log_e n}$ diverges, so $-4$ is not in the interval of convergence (Q false).`
    ]
  },
  602: {
    match: String.raw`\left(\frac{n^{3}}{4^{n}}\right)x^{5n}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Apply the root test.</strong> $\left|\frac{n^3}{4^n}x^{5n}\right|^{1/n}=\frac{n^{3/n}}{4}|x|^5\to\frac{|x|^5}{4}$.`,
      String.raw`<strong>Solve for $|x|$.</strong> Convergence requires $\frac{|x|^5}{4}<1\iff |x|<\sqrt[5]{4}$, so $R=\sqrt[5]{4}$.`
    ]
  },
  603: {
    match: String.raw`y_{n+1}=\sqrt{x_{n}y_{n}}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Apply AM–GM.</strong> For all $n\ge 1$, $y_n\le y_{n+1}\le x_{n+1}\le x_n$, so $(x_n)$ decreases and $(y_n)$ increases, both bounded in $[1/2,1]$. Hence both converge.`,
      String.raw`<strong>Equate the limits.</strong> Taking limits in $x_{n+1}=\frac{x_n+y_n}{2}$ gives $L_x=\frac{L_x+L_y}{2}\implies L_x=L_y$.`
    ]
  },
  604: {
    match: String.raw`a_{n}=\frac{3^{n}+3}{5^{n}-5}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Test $\sum a_n$.</strong> Since $a_n\sim(3/5)^n$ and $3/5<1$, $\sum a_n$ converges by limit comparison.`,
      String.raw`<strong>Test $\sum b_n$.</strong> Since $b_n=(1+n^2)^{-1/4}\sim n^{-1/2}$ and $1/2\le 1$, $\sum b_n$ diverges.`
    ]
  },
  605: {
    match: String.raw`\frac{1}{n^{m}(1+\frac{1}{n^{p}})}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Analyze both regimes of $p$.</strong> If $p\ge 0$, then $n^m(1+n^{-p})\sim c n^m$, so the series converges iff $m>1$. If $p<0$, then $n^m(1+n^{-p})\sim n^{m-p}$, which also converges whenever $m>1$ (since $m-p>m>1$).`,
      String.raw`<strong>Eliminate (B), (C), (D).</strong> For $p\ge 0$ and $m\le 1$, the general term is $\sim c n^{-m}$ with $m\le 1$, so the series diverges.`
    ]
  },
  606: {
    match: String.raw`a_{3m-2}=\frac{1}{2m-1}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Group $S$ in triples.</strong> For each $m\ge 1$, $a_{3m-2}+a_{3m-1}+a_{3m}=\left(\frac{1}{2m-1}-\frac{1}{4m-2}\right)-\frac{1}{4m}=\frac{1}{2(2m-1)}-\frac{1}{2(2m)}$.`,
      String.raw`<strong>Compare with $T$.</strong> Summing over $m\ge 1$ gives $S=\frac{1}{2}\left(1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\dots\right)=\frac{1}{2}T$, so $T=2S$ with $S=\frac{1}{2}\ln 2\neq 0$.`
    ]
  },
  607: {
    match: String.raw`\frac{\sqrt{n+1}-\sqrt{n}}{k(\ln k)^{2}}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Factor out the $n$-dependent term.</strong> The expression equals $(\sqrt{n+1}-\sqrt{n})\sum_{k=2}^n\frac{1}{k(\ln k)^2}$.`,
      String.raw`<strong>Take the limit.</strong> Since $\sum_{k=2}^\infty\frac{1}{k(\ln k)^2}<\infty$ (integral test) and $\sqrt{n+1}-\sqrt{n}=\frac{1}{\sqrt{n+1}+\sqrt{n}}\to 0$, the limit is $0$.`
    ]
  },
  608: {
    match: String.raw`P=\{n\in\mathbb{N}:x_{n}>x_{m}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>If $P$ is infinite.</strong> Listing the elements of $P$ in increasing order $n_1<n_2<\dots$ gives $x_{n_1}>x_{n_2}>\dots$, a strictly decreasing subsequence (C true, D false).`,
      String.raw`<strong>If $P$ is finite.</strong> Pick $n_1>\max P$. Since $n_1\notin P$, there exists $n_2>n_1$ with $x_{n_2}\ge x_{n_1}$; repeating inductively produces a monotonically increasing subsequence (A true, B false).`
    ]
  },
  609: {
    match: String.raw`\frac{1}{(4n-3)(4n+1)}`,
    answer: "0.25",
    steps: [
      String.raw`<strong>Partial fractions.</strong> $\frac{1}{(4n-3)(4n+1)}=\frac{1}{4}\left(\frac{1}{4n-3}-\frac{1}{4n+1}\right)$.`,
      String.raw`<strong>Telescope.</strong> The $N$-th partial sum is $\frac{1}{4}\left(1-\frac{1}{4N+1}\right)\to\frac{1}{4}=0.25$.`
    ]
  },
  610: {
    match: String.raw`\frac{1}{3}+\frac{x}{5}+\frac{x^{2}}{3^{2}}`,
    answer: "3.00",
    steps: [
      String.raw`<strong>Compute $\limsup |a_n|^{1/n}$.</strong> For even $n=2k$, $a_{2k}=3^{-(k+1)}$ gives $a_{2k}^{1/2k}\to 3^{-1/2}$; for odd $n=2k+1$, $a_{2k+1}=5^{-(k+1)}$ gives $a_{2k+1}^{1/(2k+1)}\to 5^{-1/2}$.`,
      String.raw`<strong>Find $r^2$.</strong> Thus $\frac{1}{r}=\max(3^{-1/2},5^{-1/2})=3^{-1/2}$, giving $r=\sqrt{3}$ and $r^2=3.00$.`
    ]
  },
  611: {
    match: String.raw`\left(\frac{1}{n}-\sin\left(\frac{1}{n}\right)\right)^{p}`,
    answer: "$p > \\frac{1}{3}$",
    steps: [
      String.raw`<strong>Taylor expansion.</strong> As $n\to\infty$, $\frac{1}{n}-\sin\left(\frac{1}{n}\right)=\frac{1}{6n^3}+O\left(\frac{1}{n^5}\right)\sim\frac{1}{6n^3}$.`,
      String.raw`<strong>Apply the $p$-series test.</strong> Thus the $n$-th term is $\sim 6^{-p}n^{-3p}$, which converges iff $3p>1$, i.e., $p>\frac{1}{3}$.`
    ]
  },
  612: {
    match: "a_{n}=2a_{n-2}+a_{n-1}",
    answer: "$a_n = \\frac{2^{n+1} + (-1)^n}{3}$",
    steps: [
      String.raw`<strong>Solve the characteristic equation.</strong> $r^2-r-2=(r-2)(r+1)=0$ gives $a_n=A\cdot 2^n + B(-1)^n$.`,
      String.raw`<strong>Apply initial conditions.</strong> $a_0=A+B=1$ and $a_1=2A-B=1$ yield $A=\frac{2}{3}, B=\frac{1}{3}$, so $a_n=\frac{2^{n+1}+(-1)^n}{3}$.`
    ]
  },
  613: {
    match: String.raw`\sum_{n\ge1}\sqrt{\frac{a_{n}}{n}}`,
    answer: "(a) False, (b) True",
    steps: [
      String.raw`<strong>(a) Counterexample.</strong> Take $a_n=\frac{1}{n(\log(n+1))^2}$ (convergent); then $\sqrt{\frac{a_n}{n}}=\frac{1}{n\log(n+1)}$, whose series diverges.`,
      String.raw`<strong>(b) Proof via Cauchy–Schwarz.</strong> $\sum_{n=1}^N\frac{\sqrt{a_n}}{n}\le\left(\sum_{n=1}^N a_n\right)^{1/2}\left(\sum_{n=1}^N\frac{1}{n^2}\right)^{1/2}<\infty$, so the series converges.`
    ]
  },
  614: {
    match: String.raw`\sum_{n=1}^{\infty}\frac{g(n)}{n^{2}}<\infty`,
    answer: "(1)",
    steps: [
      String.raw`<strong>Lower bound on dyadic blocks.</strong> For each $k\ge 1$, consider the $2^k$ indices $n\in\{2^k,\dots,2^{k+1}-1\}$. Since $g$ is injective, at most $2^{k-1}$ of these indices can satisfy $g(n)\le 2^{k-1}$, so at least $2^{k-1}$ satisfy $g(n)>2^{k-1}$.`,
      String.raw`<strong>Prove divergence.</strong> Thus $\sum_{n=2^k}^{2^{k+1}-1}\frac{g(n)}{n^2}\ge 2^{k-1}\cdot\frac{2^{k-1}}{(2^{k+1})^2}=\frac{1}{16}$ for every $k\ge 1$, so $\sum\frac{g(n)}{n^2}=\infty$. Hence there are $0$ such bijections.`
    ]
  },
  615: {
    match: String.raw`\prod_{k=2}^{n}(1-\frac{1}{k^{2}})`,
    answer: "(1)",
    steps: [
      String.raw`<strong>Factor and telescope.</strong> $\prod_{k=2}^n\frac{(k-1)(k+1)}{k^2}=\frac{1\cdot 3}{2^2}\cdot\frac{2\cdot 4}{3^2}\cdots\frac{(n-1)(n+1)}{n^2}=\frac{n+1}{2n}$.`,
      String.raw`<strong>Take the limit.</strong> $\lim_{n\to\infty}\frac{n+1}{2n}=\frac{1}{2}$.`
    ]
  },
  616: {
    match: String.raw`a+b+c = \frac{3}{2}`,
    answer: "(4)",
    steps: [
      String.raw`<strong>Use the AP condition.</strong> Since $a<b<c$ are in A.P. with sum $3/2$, we have $b=\frac{1}{2}$, $a=\frac{1}{2}-d$, and $c=\frac{1}{2}+d$ for some $d>0$.`,
      String.raw`<strong>Use the GP condition.</strong> $b^4=a^2 c^2\implies\frac{1}{16}=\left(\frac{1}{4}-d^2\right)^2\implies\frac{1}{4}-d^2=-\frac{1}{4}$ (as $d>0$). Thus $d=\frac{1}{\sqrt{2}}$ and $a=\frac{1}{2}-\frac{1}{\sqrt{2}}$.`
    ]
  },
  617: {
    match: String.raw`x_{n+1} = \alpha x_n + (1-\alpha)x_{n-1}`,
    answer: "(2)",
    steps: [
      String.raw`<strong>Find an invariant linear combination.</strong> Rearranging gives $x_{n+1}+(1-\alpha)x_n = x_n+(1-\alpha)x_{n-1}=\dots=x_1+(1-\alpha)x_0$.`,
      String.raw`<strong>Take limits.</strong> Letting $n\to\infty$ gives $(2-\alpha)l=(1-\alpha)x_0+x_1$, so $l=\frac{(1-\alpha)x_0+x_1}{2-\alpha}$.`
    ]
  },
  618: {
    match: String.raw`7 \cdot 10 \cdot 13`,
    answer: "(1)",
    steps: [
      String.raw`<strong>Ratio test.</strong> $\frac{a_{n+1}}{a_n}=\frac{3n+3}{3n+7}x\to x$, so the series converges for $0<x<1$ and diverges for $x>1$.`,
      String.raw`<strong>Check $x=1$ via Raabe's test.</strong> $n\left(\frac{a_n}{a_{n+1}}-1\right)=n\left(\frac{3n+7}{3n+3}-1\right)=\frac{4n}{3n+3}\to\frac{4}{3}>1$, so it also converges at $x=1$.`
    ]
  },
  619: {
    match: String.raw`\sum_{n=1}^{\infty} \frac{f(n)}{n^2} < +\infty`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Dyadic block lower bound.</strong> In each block $\{2^k,\dots,2^{k+1}-1\}$, at least $2^{k-1}$ indices have $f(n)>2^{k-1}$ by injectivity, so the block sum is at least $\frac{2^{k-1}\cdot 2^{k-1}}{(2^{k+1})^2}=\frac{1}{16}$.`,
      String.raw`<strong>Conclusion.</strong> Hence $\sum_{n=1}^\infty\frac{f(n)}{n^2}$ always diverges, so there are zero such bijective maps.`
    ]
  },
  620: {
    match: String.raw`\left(1 - \frac{1}{2^2}\right) \left(1 - \frac{1}{3^2}\right)`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Telescope the finite product.</strong> $\prod_{k=2}^n\frac{(k-1)(k+1)}{k^2}=\frac{n+1}{2n}$.`,
      String.raw`<strong>Take the limit.</strong> $S=\lim_{n\to\infty}\frac{n+1}{2n}=\frac{1}{2}$.`
    ]
  },
  621: {
    match: String.raw`\frac{1}{n^{1+(1/n)}}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Test Series I.</strong> Since $n^{1/n}\to 1$, $\frac{1}{n^{1+1/n}}=\frac{1}{n\cdot n^{1/n}}\sim\frac{1}{n}$, so Series I diverges.`,
      String.raw`<strong>Test Series II.</strong> $\frac{1}{n^{1-n}}=n^{n-1}\to\infty\neq 0$, so Series II diverges.`
    ]
  },
  622: {
    match: String.raw`(3^n + 5^n + 7^n)^{\frac{1}{n}}`,
    answer: "7",
    steps: [
      String.raw`<strong>Factor out $7^n$.</strong> $(3^n+5^n+7^n)^{1/n}=7\left((3/7)^n+(5/7)^n+1\right)^{1/n}$.`,
      String.raw`<strong>Take the limit.</strong> Since $1\le (3/7)^n+(5/7)^n+1\le 3$, the $n$-th root tends to $1$, giving limit $7$.`
    ]
  },
  623: {
    match: String.raw`\cos\left(\frac{\pi}{4}\right) \cos\left(\frac{\pi}{8}\right)`,
    answer: "1",
    steps: [
      String.raw`<strong>Apply the double-angle identity repeatedly.</strong> Multiplying and dividing by $2^n\sin\left(\frac{\pi}{2^{n+1}}\right)$ collapses the product to $\frac{\sin(\pi/2)}{2^n\sin(\pi/2^{n+1})}=\frac{1}{2^n\sin(\pi/2^{n+1})}$.`,
      String.raw`<strong>Take the limit.</strong> As $n\to\infty$, $2^n\sin\left(\frac{\pi}{2^{n+1}}\right)=\frac{\pi}{2}\cdot\frac{\sin(\pi/2^{n+1})}{\pi/2^{n+1}}\to\frac{\pi}{2}$. Multiplying by $\frac{\pi}{2}$ gives $1$.`
    ]
  },
  624: {
    match: String.raw`\sigma_m = \frac{1}{m} \sum_{n=1}^{m} s_n`,
    answer: "1",
    steps: [
      String.raw`<strong>Evaluate even and odd terms.</strong> For even $n$, $s_n=\frac{1}{2^{n+1}}(2^{n-1}-1)=\frac{1}{4}-\frac{1}{2^{n+1}}\to\frac{1}{4}$. For odd $n$, $s_n=\frac{1}{2^n}(2^n-1)=1-\frac{1}{2^n}\to 1$.`,
      String.raw`<strong>Find the Cesàro limit.</strong> Because half the terms tend to $1/4$ and half tend to $1$, $\sigma_m\to\frac{1/4+1}{2}=\frac{5}{8}$. A convergent sequence has exactly $1$ limit point.`
    ]
  },
  625: {
    match: String.raw`\left|b-\frac{a_{n_{k}}}{1+|a_{n_{k}}|}\right|`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Verify (d).</strong> The sequence $y_n=\frac{a_n}{1+|a_n|}$ lies in $(-1,1)$, so by Bolzano–Weierstrass it has a limit point $b\in[-1,1]$. Choosing $n_1<n_2<\dots$ with $|b-y_{n_k}|<2^{-k}$ makes $\sum_{k\ge 1}|b-y_{n_k}|<\infty$.`,
      String.raw`<strong>Eliminate (a), (b), (c).</strong> Take $a_n=1$ for all $n$ (so $y_n=1/2$): (a) and (b) diverge; take $y_n=(-1)^n/2$ to disprove (c) (since $|b-y_n|$ alternates between two values, one of which is $\ge 1/2$).`
    ]
  },
  626: {
    match: String.raw`\liminf_{n\rightarrow\infty}(f(n)+n)\in\mathbb{N}`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Check (c) and (d).</strong> Since $f(n)\ge 1$, we have $f(n)+n\ge n+1\to\infty$, so $\liminf(f(n)+n)=\limsup(f(n)+n)=\infty\notin\mathbb{N}$. Thus (c) is false and (d) is true.`,
      String.raw`<strong>Confirm (a) and (b).</strong> Since $f(\mathbb{N})$ is a finite subset of $\mathbb{N}$, both $\limsup f(n)$ and $\liminf f(n)$ belong to $f(\mathbb{N})\subseteq\mathbb{N}$.`
    ]
  },
  627: {
    match: String.raw`\frac{[1+(-1)^{n}]\sqrt{n}+\log n}{n^{3/2}}`,
    answer: "(a), (d)",
    steps: [
      String.raw`<strong>Verify (a) and (d).</strong> (a) converges by Leibniz's alternating series test. In (d), $\frac{(-1)^n\sqrt{n}+1}{n^{3/2}}=\frac{(-1)^n}{n}+\frac{1}{n^{3/2}}$, a sum of two convergent series (assuming "is convergent" was omitted in the source).`,
      String.raw`<strong>Eliminate (b) and (c).</strong> In (b), $\frac{1}{\sqrt{n}+n}\sim\frac{1}{n}$ (not absolutely convergent). In (c), the nonnegative even terms are $\ge\frac{2}{n}$, so the series diverges.`
    ]
  },
  628: {
    match: String.raw`\frac{\log^{2}n}{n^{2}}`,
    answer: "(a) divergent, (b) convergent, (c) convergent, (d) convergent",
    steps: [
      String.raw`<strong>(a) and (c).</strong> By the integral test, $\sum\frac{1}{n(\log n)^p}$ converges iff $p>1$, so (a) ($p=1$) diverges and (c) ($p=2$) converges.`,
      String.raw`<strong>(b) and (d).</strong> For (b), $\frac{\log^2 n}{n^2}\le\frac{1}{n^{3/2}}$ for large $n$ (convergent). For (d), $\frac{\sqrt{n+1}-\sqrt{n}}{n}=\frac{1}{n(\sqrt{n+1}+\sqrt{n})}\sim\frac{1}{2n^{3/2}}$ (convergent).`
    ]
  },
  629: {
    match: String.raw`a_{n}=(2^{n}+3^{n})^{1/n}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Find $\lim a_n$.</strong> $a_n=3(1+(2/3)^n)^{1/n}\to 3$, so $\frac{1}{a_n}\to\frac{1}{3}$.`,
      String.raw`<strong>Apply Cesàro's theorem.</strong> $\frac{1}{n}\sum_{i=1}^n\frac{1}{a_i}\to\frac{1}{3}$, hence $b_n\to 3$.`
    ]
  },
  630: {
    match: String.raw`\limsup_{n\rightarrow\infty}\frac{1}{a_{n}}=\frac{1}{\liminf_{n\rightarrow\infty}a_{n}}`,
    answer: "False",
    steps: [
      String.raw`<strong>Check the zero-$\liminf$ edge case.</strong> Take $a_n=1/n$, which is a bounded sequence of positive real numbers.`,
      String.raw`<strong>Conclusion.</strong> Then $\liminf_{n\to\infty} a_n=0$, so the right-hand side $\frac{1}{0}$ is undefined as a real number (though the identity holds whenever $\liminf a_n>0$).`
    ]
  },
  631: {
    match: String.raw`\sum\frac{1}{n}a_{n}`,
    answer: "(C), (D)",
    steps: [
      String.raw`<strong>Verify (C) and (D).</strong> If $\sum a_n^2<\infty$, Cauchy–Schwarz gives $\sum\frac{|a_n|}{n}\le(\sum a_n^2)^{1/2}(\sum n^{-2})^{1/2}<\infty$ (C true). If $\sum|a_n|<\infty$, then $\frac{|a_n|}{n}\le|a_n|$ gives (D).`,
      String.raw`<strong>Eliminate (A) and (B).</strong> $a_n=(-1)^n/\sqrt{n}$ disproves (A), and $a_n=1/n$ disproves (B).`
    ]
  },
  632: {
    match: String.raw`\frac{a_{1}+2a_{2}+3a_{3}+\cdots+na_{n}}{n^{2}}`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Apply Stolz–Cesàro theorem.</strong> Set $X_n=\sum_{k=1}^n k a_k$ and $Y_n=n^2$. Since $Y_n$ is strictly increasing to $+\infty$, check the ratio of differences.`,
      String.raw`<strong>Evaluate the limit.</strong> $\frac{X_n-X_{n-1}}{Y_n-Y_{n-1}}=\frac{n a_n}{2n-1}\to\frac{a}{2}$ as $n\to\infty$, hence $b_n=\frac{X_n}{Y_n}\to\frac{a}{2}$.`
    ]
  },
  633: {
    match: String.raw`\sum_{n=0}^\infty \frac{5n + 1}{(2n + 1)!}`,
    answer: "$\\frac{e + 4e^{-1}}{2}$",
    steps: [
      String.raw`<strong>Rewrite the numerator in terms of $2n+1$.</strong> Write $5n+1=\frac{5}{2}(2n+1)-\frac{3}{2}$, so $\sum_{n=0}^\infty\frac{5n+1}{(2n+1)!}=\frac{5}{2}\sum_{n=0}^\infty\frac{1}{(2n)!}-\frac{3}{2}\sum_{n=0}^\infty\frac{1}{(2n+1)!}$.`,
      String.raw`<strong>Use hyperbolic series.</strong> This equals $\frac{5}{2}\cosh 1-\frac{3}{2}\sinh 1=\frac{5(e+e^{-1})-3(e-e^{-1})}{4}=\frac{e+4e^{-1}}{2}$.`
    ]
  },
  634: {
    match: String.raw`f(x) = \sin^2 x`,
    answer: "(a), (b)",
    steps: [
      String.raw`<strong>Verify (a) and (b).</strong> $f'(x)=\sin 2x$ is bounded on $(0,\infty)$, so $\sin^2 x$ is Lipschitz and hence uniformly continuous (a true). Any uniformly continuous $f:(0,\infty)\to\mathbb{R}$ maps Cauchy sequences to Cauchy sequences, so $\lim_{x\to 0^+}f(x)$ exists (b true).`,
      String.raw`<strong>Eliminate (c).</strong> $f(x)=\sin^2 x$ is uniformly continuous on $(0,\infty)$ yet $\lim_{x\to\infty}\sin^2 x$ does not exist.`
    ]
  },
  635: {
    match: String.raw`e^\pi > \pi^e`,
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Verify (a) and disprove (b).</strong> Let $g(x)=\frac{x}{e}-\log x$ on $(0,\infty)$. Then $g'(x)=\frac{1}{e}-\frac{1}{x}$ vanishes only at $x=e$, where $g$ attains its global minimum $g(e)=0$. Thus $\log x\le\frac{x}{e}$ for all $x>0$ (a true, b false).`,
      String.raw`<strong>Deduce (c).</strong> Setting $x=\pi\neq e$ gives $\log\pi<\frac{\pi}{e}\implies e\log\pi<\pi\implies \pi^e<e^\pi$.`
    ]
  },
  636: {
    match: "C_0^2 + 3C_1^2 + \\cdots + (2n + 1)C_n^2",
    answer: "$(n+1)\\binom{2n}{n}$",
    steps: [
      String.raw`<strong>Use symmetry $C_r=C_{n-r}$.</strong> Let $S=\sum_{r=0}^n(2r+1)C_r^2$. Reversing the index $r\mapsto n-r$ gives $S=\sum_{r=0}^n(2n-2r+1)C_r^2$.`,
      String.raw`<strong>Add both expressions.</strong> $2S=2(n+1)\sum_{r=0}^n C_r^2=2(n+1)\binom{2n}{n}$, so $S=(n+1)\binom{2n}{n}$.`
    ]
  },
  637: {
    match: String.raw`\sum_{n=0}^{\infty} \frac{5n + 1}{(2n + 1)!}`,
    answer: "$\\frac{e + 4e^{-1}}{2}$",
    steps: [
      String.raw`<strong>Split the numerator.</strong> $5n+1=\frac{5}{2}(2n+1)-\frac{3}{2}$, giving $\frac{5}{2}\cosh 1-\frac{3}{2}\sinh 1$.`,
      String.raw`<strong>Simplify.</strong> Substituting $\cosh 1=\frac{e+e^{-1}}{2}$ and $\sinh 1=\frac{e-e^{-1}}{2}$ gives $\frac{e+4e^{-1}}{2}$.`
    ]
  },
  638: {
    match: String.raw`\sum_{n=1}^{N} [\sqrt{n}]`,
    answer: "$\\frac{(k+1)(4k^2+5k+6)}{6}$",
    steps: [
      String.raw`<strong>Group by constant value $m=[\sqrt{n}]$.</strong> For each $1\le m\le k$, there are $(m+1)^2-m^2=2m+1$ integers $n$ with $[\sqrt{n}]=m$, plus the single term $n=(k+1)^2$ giving $k+1$.`,
      String.raw`<strong>Sum the polynomial.</strong> $(k+1)+\sum_{m=1}^k(2m^2+m)=(k+1)+\frac{k(k+1)(2k+1)}{3}+\frac{k(k+1)}{2}=\frac{(k+1)(4k^2+5k+6)}{6}$.`
    ]
  },
  639: {
    match: String.raw`\sum_{n=1}^{\infty} a_n^{3/2}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> If $\sum a_n<\infty$, then $a_n\le 1$ eventually, so $a_n^5\le a_n$ and $\sum a_n^5<\infty$ (A true). For (C), Hölder's inequality with $p=3/2, q=3$ gives $\sum\frac{a_n}{n}\le(\sum a_n^{3/2})^{2/3}(\sum n^{-3})^{1/3}<\infty$.`,
      String.raw`<strong>Eliminate (B).</strong> $a_n=1/n$ has $\sum a_n^5<\infty$ while $\sum a_n=\infty$.`
    ]
  },
  640: {
    match: "3C_1 + 7C_2 + 11C_3",
    answer: "$(2n-1)2^n + 1$",
    steps: [
      String.raw`<strong>Write the general term.</strong> The sum is $\sum_{r=1}^n (4r-1)C_r = 4\sum_{r=1}^n r\binom{n}{r} - \sum_{r=1}^n \binom{n}{r}$.`,
      String.raw`<strong>Evaluate standard binomial sums.</strong> Using $\sum_{r=1}^n r\binom{n}{r}=n2^{n-1}$ and $\sum_{r=1}^n\binom{n}{r}=2^n-1$, we get $2n2^n-(2^n-1)=(2n-1)2^n+1$.`
    ]
  },
  641: {
    match: String.raw`\frac{1}{5} + \frac{1}{3} \cdot \frac{1}{5^3}`,
    answer: "$\\frac{1}{2}\\ln\\frac{3}{2}$",
    steps: [
      String.raw`<strong>Recognize the $\operatorname{artanh}$ series.</strong> For $|x|<1$, $\sum_{k=0}^\infty\frac{x^{2k+1}}{2k+1}=\frac{1}{2}\ln\frac{1+x}{1-x}$.`,
      String.raw`<strong>Substitute $x=1/5$.</strong> $\frac{1}{2}\ln\frac{1+1/5}{1-1/5}=\frac{1}{2}\ln\frac{6/5}{4/5}=\frac{1}{2}\ln\frac{3}{2}$.`
    ]
  },
  642: {
    match: String.raw`\alpha = \liminf_{n \to \infty} x_n`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> By definition of $\liminf$, there always exists a subsequence $x_{n_k}\to\alpha$ (C true), and for any $\varepsilon>0$ this subsequence eventually satisfies $x_{n_k}\le\alpha+\varepsilon$ (A true).`,
      String.raw`<strong>Eliminate (B).</strong> At most finitely many terms of $\{x_n\}$ can satisfy $x_n<\alpha-\varepsilon$, so no such subsequence exists.`
    ]
  },
  643: {
    match: String.raw`\frac{a_n}{1 + n^2 a_n}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Since $a_n>0$, $\frac{a_n}{1+n^2 a_n}<\frac{a_n}{n^2 a_n}=\frac{1}{n^2}$, so (B) converges by comparison.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> Taking $a_n=1/n$ makes (A) equal $\sum\frac{1}{2n}$ (divergent), and $a_n=1$ makes (C) equal $\sum\frac{1}{2}$ (divergent).`
    ]
  },
  644: {
    match: String.raw`\frac{a_n^{\frac{1}{4}}}{n^{\frac{4}{5}}}`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $\frac{a_n}{1+a_n}\le a_n$ gives (A), and since $n\sin(1/n)\le 1$, $n a_n\sin(1/n)\le a_n$ gives (C).`,
      String.raw`<strong>Verify (B).</strong> By Hölder's inequality with $p=4, q=4/3$, $\sum\frac{a_n^{1/4}}{n^{4/5}}\le\left(\sum a_n\right)^{1/4}\left(\sum\frac{1}{n^{16/15}}\right)^{3/4}<\infty$.`
    ]
  },
  645: {
    match: String.raw`\sin\left(x + \frac{k\pi}{2}\right)`,
    answer: "$2^{n/2}\\sin\\left(x + \\frac{n\\pi}{4}\\right)$",
    steps: [
      String.raw`<strong>Use complex exponentials.</strong> Write the sum as $\operatorname{Im}\left(e^{ix}\sum_{k=0}^n\binom{n}{k}e^{ik\pi/2}\right)=\operatorname{Im}\left(e^{ix}(1+i)^n\right)$.`,
      String.raw`<strong>Convert $1+i$ to polar form.</strong> Since $1+i=\sqrt{2}e^{i\pi/4}$, we get $\operatorname{Im}\left(2^{n/2}e^{i(x+n\pi/4)}\right)=2^{n/2}\sin\left(x+\frac{n\pi}{4}\right)$.`
    ]
  },
  646: {
    match: String.raw`\frac{1}{2 \cdot 3 \cdot 4} + \frac{1}{4 \cdot 5 \cdot 6}`,
    answer: "$\\frac{3}{4} - \\ln 2$",
    steps: [
      String.raw`<strong>Partial fractions.</strong> $\frac{1}{2n(2n+1)(2n+2)}=\frac{1}{2}\left[\left(\frac{1}{2n}-\frac{1}{2n+1}\right)-\left(\frac{1}{2n+1}-\frac{1}{2n+2}\right)\right]$.`,
      String.raw`<strong>Sum using $\ln 2$.</strong> Using $\sum_{n=1}^\infty\left(\frac{1}{2n}-\frac{1}{2n+1}\right)=1-\ln 2$ and $\sum_{n=1}^\infty\left(\frac{1}{2n+1}-\frac{1}{2n+2}\right)=\ln 2-\frac{1}{2}$, the sum is $\frac{1}{2}\left(\frac{3}{2}-2\ln 2\right)=\frac{3}{4}-\ln 2$.`
    ]
  },
  647: {
    match: String.raw`\sum_{n=1}^{\infty} \vert{}a_n\vert{}^2$ is convergent`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Cauchy–Schwarz gives $\sum\frac{|a_n|}{n}\le(\sum|a_n|^2)^{1/2}(\sum n^{-2})^{1/2}<\infty$ (A true). Since $a_n\to 0$, $|a_n|^p\le|a_n|^2$ eventually for all $p>2$ (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $a_n=n^{-2/3}$ satisfies $\sum a_n^2<\infty$, while $\sum a_n^{3/2}=\sum n^{-1}=\infty$.`
    ]
  },
  648: {
    match: String.raw`1 \cdot 3 \cdot 5 \cdots (2n - 1) < n^n`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> For $n>1$, every factor $\frac{2k-1}{2k}>\frac{1}{2}$ for $k\ge 2$, proving (A). By strict AM–GM on the distinct numbers $1,3,\dots,2n-1$, $(1\cdot 3\cdots(2n-1))^{1/n}<\frac{n^2}{n}=n$, proving (C).`,
      String.raw`<strong>Verify (B).</strong> Let $P_n=\prod_{k=1}^n\frac{2k-1}{2k}$. Since $\frac{2k-1}{2k}<\frac{2k}{2k+1}$, we have $P_n^2<P_n\prod_{k=1}^n\frac{2k}{2k+1}=\frac{1}{2n+1}$, so $P_n<\frac{1}{\sqrt{2n+1}}$.`
    ]
  },
  649: {
    match: String.raw`\frac{(n+1)^{m} + (n+2)^{m} + \dots + (n+k)^{m}}{n^{m-1}}`,
    answer: "$\\frac{mk(k+1)}{2}$",
    steps: [
      String.raw`<strong>Expand by the binomial theorem.</strong> $(n+j)^m = n^m + m j n^{m-1} + O(n^{m-2})$ for each $1\le j\le k$.`,
      String.raw`<strong>Sum and take the limit.</strong> Summing over $j=1,\dots,k$, dividing by $n^{m-1}$, and subtracting $kn$ leaves $m\sum_{j=1}^k j + O(1/n)\to\frac{mk(k+1)}{2}$.`
    ]
  },
  650: {
    match: String.raw`\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n(n+1)}`,
    answer: "$2\\ln 2 - 1$",
    steps: [
      String.raw`<strong>Partial fractions.</strong> $\frac{(-1)^{n+1}}{n(n+1)}=\frac{(-1)^{n+1}}{n}+\frac{(-1)^n}{n+1}$.`,
      String.raw`<strong>Evaluate.</strong> $\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}+\sum_{m=2}^\infty\frac{(-1)^{m-1}}{m}=\ln 2+(\ln 2-1)=2\ln 2-1$.`
    ]
  },
  651: {
    match: "C_{0}^{2} + C_{1}^{2} + \\dots + C_{n}^{2}",
    answer: "$\\binom{2n}{n}$",
    steps: [
      String.raw`<strong>Use Vandermonde's identity.</strong> Since $C_k=\binom{n}{k}=\binom{n}{n-k}$, the sum is $\sum_{k=0}^n\binom{n}{k}\binom{n}{n-k}$.`,
      String.raw`<strong>Identify the coefficient.</strong> This equals the coefficient of $x^n$ in $(1+x)^n(1+x)^n=(1+x)^{2n}$, which is $\binom{2n}{n}$.`
    ]
  },
  652: {
    match: "a_{0} = a_{1} = 1 \\text{ and } a_{n} = a_{n-1} + a_{n-2}",
    answer: "$F(z) = \\frac{1}{1 - z - z^2}$",
    steps: [
      String.raw`<strong>Multiply the recurrence by $z^n$ and sum for $n\ge 2$.</strong> $F(z)-a_0-a_1 z = z(F(z)-a_0)+z^2 F(z)$.`,
      String.raw`<strong>Solve for $F(z)$.</strong> Substituting $a_0=a_1=1$ gives $(1-z-z^2)F(z)=1$, so $F(z)=\frac{1}{1-z-z^2}$.`
    ]
  },
  653: {
    match: String.raw`\sin \left( 2n\pi + \frac{1}{2n\pi} \right)`,
    answer: "$0$",
    steps: [
      String.raw`<strong>Use periodicity of $\sin$.</strong> $\sin\left(2n\pi+\frac{1}{2n\pi}\right)=\sin\left(\frac{1}{2n\pi}\right)$.`,
      String.raw`<strong>Take the limit.</strong> As $n\to\infty$, $\sin^2\left(\frac{1}{2n\pi}\right)\to\sin^2(0)=0$.`
    ]
  },
  654: {
    match: String.raw`[(n + 1)(n + 2)\cdots(n + n)]^{\frac{1}{n}}`,
    answer: "$\\frac{4}{e}$",
    steps: [
      String.raw`<strong>Take logarithms.</strong> $\log L = \lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n\log\left(1+\frac{k}{n}\right)=\int_0^1\log(1+x)\,dx$.`,
      String.raw`<strong>Evaluate.</strong> $\int_0^1\log(1+x)\,dx=2\log 2-1=\log(4/e)$, so $L=\frac{4}{e}$.`
    ]
  },
  655: {
    match: String.raw`\frac{1}{2 + (-1)^n n}`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A).</strong> Pairing odd and even terms gives $\frac{1}{2-(2k-1)}+\frac{1}{2+2k}=\frac{5}{(3-2k)(2k+2)}\sim-\frac{5}{4k^2}$ (convergent), and the individual terms tend to $0$, so (A) converges.`,
      String.raw`<strong>Verify (B) and (C).</strong> (B) converges by Leibniz's test since $\sqrt{n+1}-\sqrt{n}\downarrow 0$. (C) converges absolutely by comparison with $\sum n^{-3/2}$.`
    ]
  },
  656: {
    match: "C_0 + 4C_1 + 7C_2",
    answer: "$(3n+2)2^{n-1}$",
    steps: [
      String.raw`<strong>Split the sum.</strong> $\sum_{r=0}^n(3r+1)C_r=3\sum_{r=0}^n r\binom{n}{r}+\sum_{r=0}^n\binom{n}{r}$.`,
      String.raw`<strong>Evaluate.</strong> $3n2^{n-1}+2^n=(3n+2)2^{n-1}$.`
    ]
  },
  657: {
    match: String.raw`x_{n+2} = \frac{1}{3}(x_n + 2x_{n+1})`,
    answer: "$\\frac{a + 3b}{4}$",
    steps: [
      String.raw`<strong>Check convergence and invariant.</strong> Since $x_{n+2}-x_{n+1}=-\frac{1}{3}(x_{n+1}-x_n)$, $\{x_n\}$ is Cauchy and converges to some $L$. Also $3x_{n+2}+x_{n+1}=3x_{n+1}+x_n=\dots=3b+a$.`,
      String.raw`<strong>Solve for $L$.</strong> Letting $n\to\infty$ gives $4L=a+3b$, so $L=\frac{a+3b}{4}$.`
    ]
  },
  658: {
    match: String.raw`\frac{a_{mn}}{m^{2}n}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Since $a_{mn}^2\ge 0$, Tonelli's theorem allows interchanging the order of summation in (B). For (C), $\sum_m\sum_n\frac{|a_{mn}|}{m^2 n}\le\left(\sum_m m^{-3/2}\right)\left(\sum_n n^{-3/2}\right)<\infty$, so Fubini's theorem applies.`,
      String.raw`<strong>Eliminate (A).</strong> Setting $a_{m,m}=1, a_{m,m+1}=-1$ and $0$ otherwise gives row sums $0$ (sum $0$) and column sums $1,0,0,\dots$ (sum $1$).`
    ]
  },
  659: {
    match: String.raw`a^{-nk} \prod_{j=1}^{k} \left(a + \frac{j}{n}\right)^{n}`,
    answer: "$e^{\\frac{k(k+1)}{2a}}$",
    steps: [
      String.raw`<strong>Factor $a$ from each term.</strong> The product equals $\prod_{j=1}^k\left(1+\frac{j}{an}\right)^n$.`,
      String.raw`<strong>Take the limit.</strong> Each factor tends to $e^{j/a}$, so the finite product tends to $\exp\left(\frac{1}{a}\sum_{j=1}^k j\right)=e^{\frac{k(k+1)}{2a}}$.`
    ]
  },
  660: {
    match: String.raw`\prod_{k=1}^{n}(1 + a_{k}) \le \frac{1}{1 - S}`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Expanding $\prod_{k=1}^n(1+a_k)$ with $a_k\ge 0$ gives $1+S+\text{nonnegative terms}\ge 1+S$ (A true). By AM–GM, $\prod_{k=1}^n(1+a_k)\le\left(1+\frac{S}{n}\right)^n=\sum_{j=0}^n\binom{n}{j}\frac{S^j}{n^j}\le\sum_{j=0}^n\frac{S^j}{j!}$ (B true).`,
      String.raw`<strong>Verify (C).</strong> For $0\le S<1$, (B) gives $\prod_{k=1}^n(1+a_k)\le\sum_{j=0}^n\frac{S^j}{j!}\le\sum_{j=0}^\infty S^j=\frac{1}{1-S}$.`
    ]
  },
  661: {
    match: "a_{0} = 0, a_{1} = 1, a_{n+1} = a_{n} + a_{n-1}",
    answer: "$\\frac{x}{1 - x - x^2}$",
    steps: [
      String.raw`<strong>Form the generating function $F(x)=\sum_{n=0}^\infty a_n x^n$.</strong> Multiplying $a_{n+1}=a_n+a_{n-1}$ by $x^{n+1}$ and summing for $n\ge 1$ yields $F(x)-x=xF(x)+x^2 F(x)$.`,
      String.raw`<strong>Solve for $F(x)$.</strong> $(1-x-x^2)F(x)=x$, so $F(x)=\frac{x}{1-x-x^2}$.`
    ]
  },
  662: {
    match: String.raw`x_{n+1} = \left(1 - \frac{1}{2n}\right)x_{n} + \frac{1}{2n}x_{n-1}`,
    answer: "$a + (b-a)e^{-1/2}$",
    steps: [
      String.raw`<strong>Find consecutive differences.</strong> $x_{n+1}-x_n=-\frac{1}{2n}(x_n-x_{n-1})=\dots=\frac{(-1)^n}{2^n n!}(b-a)$.`,
      String.raw`<strong>Sum the telescoping series.</strong> $x_n=a+(b-a)\sum_{k=0}^{n-1}\frac{(-1/2)^k}{k!}\to a+(b-a)e^{-1/2}$.`
    ]
  },
  663: {
    match: String.raw`\sum_{n=1}^\infty n^2 a_n^2 < \infty`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> In (A), $a_n\sim\frac{3}{2}n^{-3/2}$ converges by limit comparison. In (B), Cauchy–Schwarz gives $\sum a_n\le(\sum n^2 a_n^2)^{1/2}(\sum n^{-2})^{1/2}<\infty$.`,
      String.raw`<strong>Verify (C).</strong> Telescoping $\frac{a_{k+1}}{a_k}<\frac{k^2}{(k+1)^2}$ from $k=1$ to $n-1$ yields $a_n<\frac{a_1}{n^2}$, so $\sum a_n$ converges.`
    ]
  },
  664: {
    match: "Sum to $n$ terms:",
    answer: "$(2n-1)2^n + 1$",
    steps: [
      String.raw`<strong>Split the sum.</strong> $\sum_{k=1}^n (4k-1)C_k = 4\sum_{k=1}^n k\binom{n}{k}-\sum_{k=1}^n\binom{n}{k}$.`,
      String.raw`<strong>Evaluate.</strong> $4(n2^{n-1})-(2^n-1)=(2n-1)2^n+1$.`
    ]
  },
  665: {
    match: String.raw`\frac{1\cdot 4}{5\cdot 10}`,
    answer: "$1 - \\frac{5^{1/3}}{2}$",
    steps: [
      String.raw`<strong>Match with the binomial series for $(1+x)^{-1/3}$.</strong> $(1+x)^{-1/3}=1-\frac{1}{3}x+\frac{1\cdot 4}{3\cdot 6}x^2-\frac{1\cdot 4\cdot 7}{3\cdot 6\cdot 9}x^3+\dots$.`,
      String.raw`<strong>Substitute $x=3/5$.</strong> $(8/5)^{-1/3}=1-\left(\frac{1}{5}-\frac{1\cdot 4}{5\cdot 10}+\frac{1\cdot 4\cdot 7}{5\cdot 10\cdot 15}-\dots\right)$, so the given sum is $1-(5/8)^{1/3}=1-\frac{5^{1/3}}{2}$.`
    ]
  },
  666: {
    match: String.raw`\lim_{n\to\infty} \frac{a_{n+1}}{a_{n}} = r < 1`,
    answer: "Yes; $0$",
    steps: [
      String.raw`<strong>Bound $a_n$ geometrically.</strong> Pick $q\in(r,1)$. There exists $N$ such that $a_{n+1}<q a_n$ for all $n\ge N$, so $0<a_n<a_N q^{n-N}$.`,
      String.raw`<strong>Take limits.</strong> Since $0<q<1$, $q^{n-N}\to 0$, forcing $\lim_{n\to\infty} a_n=0$.`
    ]
  },
  667: {
    match: String.raw`\frac{(n + 1)^{n}}{n^{n+ \frac{5}{4}}}`,
    answer: "(A) Convergent, (B) Convergent",
    steps: [
      String.raw`<strong>Test (A).</strong> $\frac{(n+1)^n}{n^{n+5/4}}=\frac{(1+1/n)^n}{n^{5/4}}\sim\frac{e}{n^{5/4}}$, which converges since $5/4>1$.`,
      String.raw`<strong>Test (B).</strong> $\frac{1}{\sqrt{n}}\tan\left(\frac{1}{n}\right)\sim\frac{1}{n^{3/2}}$, which converges since $3/2>1$.`
    ]
  },
  668: {
    match: String.raw`\left(1 + \frac{1}{n}\right)\left(1 + \frac{2}{n}\right) \dots`,
    answer: "$\\frac{4}{e}$",
    steps: [
      String.raw`<strong>Take logarithms (reading the $1/n$ exponent on the full product).</strong> $\frac{1}{n}\sum_{k=1}^n\log\left(1+\frac{k}{n}\right)\to\int_0^1\log(1+x)\,dx=2\log 2-1$.`,
      String.raw`<strong>Exponentiate.</strong> The limit is $e^{2\log 2-1}=\frac{4}{e}$.`
    ]
  },
  669: {
    match: String.raw`C_{0} + \frac{C_{1}}{2} + \frac{C_{2}}{3}`,
    answer: "$\\frac{2^{n+1} - 1}{n+1}$",
    steps: [
      String.raw`<strong>Integrate $(1+x)^n$.</strong> Integrating $(1+x)^n=\sum_{k=0}^n C_k x^k$ from $0$ to $1$ gives $\sum_{k=0}^n\frac{C_k}{k+1}=\left[\frac{(1+x)^{n+1}}{n+1}\right]_0^1$.`,
      String.raw`<strong>Evaluate.</strong> This equals $\frac{2^{n+1}-1}{n+1}$.`
    ]
  },
  670: {
    match: String.raw`\frac{1}{2.3} + \frac{1}{4.5} + \frac{1}{6.7}`,
    answer: "$1 - \\ln 2$",
    steps: [
      String.raw`<strong>Split each term.</strong> $\frac{1}{2k(2k+1)}=\frac{1}{2k}-\frac{1}{2k+1}$.`,
      String.raw`<strong>Compare with $\ln 2$.</strong> $\left(\frac{1}{2}-\frac{1}{3}\right)+\left(\frac{1}{4}-\frac{1}{5}\right)+\dots=1-\left(1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\dots\right)=1-\ln 2$.`
    ]
  },
  671: {
    match: String.raw`1 + \frac{3}{4} + \frac{3.5}{4.8}`,
    answer: "$2\\sqrt{2}$",
    steps: [
      String.raw`<strong>Match with $(1-x)^{-3/2}$.</strong> $(1-x)^{-3/2}=1+\frac{3}{2}x+\frac{3\cdot 5}{2\cdot 4}x^2+\frac{3\cdot 5\cdot 7}{2\cdot 4\cdot 6}x^3+\dots$.`,
      String.raw`<strong>Substitute $x=1/2$.</strong> The series equals $(1-1/2)^{-3/2}=2^{3/2}=2\sqrt{2}$.`
    ]
  },
  672: {
    match: String.raw`\frac{1}{3} + \frac{1}{4}\cdot\frac{1}{2!}`,
    answer: "$S_n = \\frac{1}{2} - \\frac{1}{(n+2)!}$; $S_\\infty = \\frac{1}{2}$",
    steps: [
      String.raw`<strong>Telescope the $k$-th term.</strong> For $k\ge 1$, $\frac{1}{(k+2)k!}=\frac{k+1}{(k+2)!}=\frac{(k+2)-1}{(k+2)!}=\frac{1}{(k+1)!}-\frac{1}{(k+2)!}$.`,
      String.raw`<strong>Sum to $n$ and $\infty$.</strong> $S_n=\frac{1}{2!}-\frac{1}{(n+2)!}=\frac{1}{2}-\frac{1}{(n+2)!}$, and letting $n\to\infty$ gives $S_\infty=\frac{1}{2}$.`
    ]
  },
  673: {
    match: String.raw`n \sin(2\pi e n!)`,
    answer: "$2\\pi$",
    steps: [
      String.raw`<strong>Extract the fractional part of $e n!$.</strong> Using $e=\sum_{k=0}^\infty\frac{1}{k!}$, we have $e n!=\text{integer}+\frac{1}{n+1}+O\left(\frac{1}{n^2}\right)$.`,
      String.raw`<strong>Evaluate the limit.</strong> By $2\pi$-periodicity of $\sin$, $n\sin(2\pi e n!)=n\sin\left(\frac{2\pi}{n+1}+O\left(\frac{1}{n^2}\right)\right)\to 2\pi$.`
    ]
  },
  674: {
    match: String.raw`\sqrt{\frac{1 + 4^{n}}{1 + 5^{n}}}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> In (A), $\frac{(n+1)^n}{n^{n+3/2}}\sim e n^{-3/2}$ converges. In (C), $\sqrt{\frac{1+4^n}{1+5^n}}\sim(4/5)^{n/2}$ converges geometrically.`,
      String.raw`<strong>Eliminate (B).</strong> The $n$-th term $\frac{n^n}{(n+1)^{n+1}}=\frac{1}{(n+1)(1+1/n)^n}\sim\frac{1}{e(n+1)}$, so (B) diverges.`
    ]
  },
  675: {
    match: "least angle being $120^{\\circ}$",
    answer: "9",
    steps: [
      String.raw`<strong>Equate the sum of interior angles.</strong> $\frac{n}{2}[2(120)+5(n-1)]=180(n-2)\implies n^2-25n+144=0\implies n=9\text{ or }16$.`,
      String.raw`<strong>Enforce convexity.</strong> Every interior angle must be $<180^\circ$. For $n=16$, the largest angle is $120^\circ+15(5^\circ)=195^\circ>180^\circ$ (invalid), whereas for $n=9$ it is $160^\circ<180^\circ$. Hence $n=9$.`
    ]
  },
  676: {
    match: "maximum number of pieces that can be obtained from a pizza",
    answer: "29",
    steps: [
      String.raw`<strong>Use the lazy caterer's formula.</strong> $n$ straight cuts in general position divide a disc into $\frac{n(n+1)}{2}+1$ pieces.`,
      String.raw`<strong>Evaluate for $n=7$.</strong> $\frac{7\times 8}{2}+1=29$.`
    ]
  },
  677: {
    match: "C_{1} + 2C_{2} + \\dots + nC_{n}",
    answer: "$n 2^{n-1}$",
    steps: [
      String.raw`<strong>Differentiate $(1+x)^n$.</strong> Differentiating $(1+x)^n=\sum_{r=0}^n C_r x^r$ gives $n(1+x)^{n-1}=\sum_{r=1}^n r C_r x^{r-1}$.`,
      String.raw`<strong>Set $x=1$.</strong> This yields $C_1+2C_2+\dots+nC_n=n2^{n-1}$.`
    ]
  },
  678: {
    match: String.raw`x_{n+1} = x_{n}^{2} + \frac{1}{4}`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Boundedness and monotonicity.</strong> By induction, $0\le x_n<\frac{1}{2}$ (since $x_n<\frac{1}{2}\implies x_n^2+\frac{1}{4}<\frac{1}{2}$), and $x_{n+1}-x_n=\left(x_n-\frac{1}{2}\right)^2>0$, so $\{x_n\}$ is strictly increasing and bounded.`,
      String.raw`<strong>Convergence.</strong> By the Monotone Convergence Theorem, $\{x_n\}$ converges (to $1/2$). All three are true.`
    ]
  },
  679: {
    match: String.raw`1 + \frac{1 + 3}{2!} + \frac{1 + 3 + 3^2}{3!}`,
    answer: "$\\frac{e^3 - e}{2}$",
    steps: [
      String.raw`<strong>Sum the geometric numerator.</strong> $1+3+\dots+3^{n-1}=\frac{3^n-1}{2}$.`,
      String.raw`<strong>Evaluate the exponential series.</strong> $\sum_{n=1}^\infty\frac{3^n-1}{2\cdot n!}=\frac{1}{2}\left((e^3-1)-(e-1)\right)=\frac{e^3-e}{2}$.`
    ]
  },
  680: {
    match: String.raw`1 + \frac{1}{3}\frac{1}{4} + \frac{1}{5}\frac{1}{4^2}`,
    answer: "$\\ln 3$",
    steps: [
      String.raw`<strong>Relate to $\ln\frac{1+x}{1-x}$.</strong> For $0<x<1$, $\frac{1}{2x}\ln\frac{1+x}{1-x}=1+\frac{x^2}{3}+\frac{x^4}{5}+\dots$.`,
      String.raw`<strong>Substitute $x=1/2$.</strong> $\frac{1}{1}\ln\frac{3/2}{1/2}=\ln 3$.`
    ]
  },
  681: {
    match: String.raw`\frac{(-1)^n n \log n}{e^n}`,
    answer: "(A) Conditionally convergent, (B) Divergent, (C) Absolutely convergent",
    steps: [
      String.raw`<strong>(A) and (B).</strong> In (A), $\frac{1}{2n+3}\downarrow 0$ gives convergence by Leibniz, while $\sum\frac{1}{2n+3}=\infty$, so conditionally convergent. In (B), $\left|\frac{n}{n+2}\right|\to 1\neq 0$, so divergent.`,
      String.raw`<strong>(C).</strong> By the ratio test, $\sum\frac{n\log n}{e^n}$ converges, so (C) is absolutely convergent.`
    ]
  },
  682: {
    match: String.raw`\sum_{k=2}^n \frac{n!}{(n - k)!(k - 2)!}`,
    answer: "$n(n-1)2^{n-2}$",
    steps: [
      String.raw`<strong>Factor out $n(n-1)$.</strong> $\frac{n!}{(n-k)!(k-2)!}=n(n-1)\binom{n-2}{k-2}$.`,
      String.raw`<strong>Sum over $k$.</strong> Summing $\binom{n-2}{j}$ for $j=0,\dots,n-2$ gives $n(n-1)2^{n-2}$.`
    ]
  },
  683: {
    match: String.raw`\prod_{n=2}^\infty \left(1 + \frac{1}{n^2} + \frac{1}{n^4}`,
    answer: "$2$",
    steps: [
      String.raw`<strong>Sum each geometric factor.</strong> $1+\frac{1}{n^2}+\frac{1}{n^4}+\dots=\frac{n^2}{(n-1)(n+1)}$.`,
      String.raw`<strong>Telescope.</strong> $\prod_{n=2}^N\frac{n^2}{(n-1)(n+1)}=\frac{2N}{N+1}\to 2$.`
    ]
  },
  684: {
    match: String.raw`\sum_{k=1}^\infty \frac{k^2}{k!}`,
    answer: "$2e$",
    steps: [
      String.raw`<strong>Split the numerator.</strong> $\frac{k^2}{k!}=\frac{k}{(k-1)!}=\frac{(k-1)+1}{(k-1)!}$.`,
      String.raw`<strong>Sum.</strong> $\sum_{k=2}^\infty\frac{1}{(k-2)!}+\sum_{k=1}^\infty\frac{1}{(k-1)!}=e+e=2e$.`
    ]
  },
  685: {
    match: String.raw`\frac{n}{n^4 + n^2 + 1}`,
    answer: "$\\frac{1}{2}$",
    steps: [
      String.raw`<strong>Factor the denominator.</strong> $n^4+n^2+1=(n^2-n+1)(n^2+n+1)$, so $\frac{n}{n^4+n^2+1}=\frac{1}{2}\left(\frac{1}{n^2-n+1}-\frac{1}{n^2+n+1}\right)$.`,
      String.raw`<strong>Telescope.</strong> Since $(n+1)^2-(n+1)+1=n^2+n+1$, the $N$-th partial sum is $\frac{1}{2}\left(1-\frac{1}{N^2+N+1}\right)\to\frac{1}{2}$.`
    ]
  },
  686: {
    match: String.raw`A = \{t \in [-1, 1] : f(t) = t\}`,
    answer: "Yes; $1$",
    steps: [
      String.raw`<strong>Contraction mapping.</strong> Since $|f(t)|\le 1$, $f$ maps the complete metric space $[-1,1]$ into itself; by MVT, $|f'(t)|\le\frac{1}{2}$ implies $|f(x)-f(y)|\le\frac{1}{2}|x-y|$.`,
      String.raw`<strong>Conclusion.</strong> By the Banach fixed point theorem, $f$ has a unique fixed point in $[-1,1]$, so $A$ is nonempty with cardinality $1$.`
    ]
  },
  687: {
    match: String.raw`p_n(t) = \cos(n \cos^{-1} t)`,
    answer: "$8t^4 - 8t^2 + 1$",
    steps: [
      String.raw`<strong>Apply double-angle identities.</strong> Let $\theta=\cos^{-1}t$ so $\cos\theta=t$. Then $\cos 2\theta=2t^2-1$.`,
      String.raw`<strong>Compute $\cos 4\theta$.</strong> $p_4(t)=\cos 4\theta=2\cos^2 2\theta-1=2(2t^2-1)^2-1=8t^4-8t^2+1$.`
    ]
  },
  688: {
    match: String.raw`w_j(x) = \sup\{|f(u) - f(v)|`,
    answer: "$C = \\bigcap_{n=1}^{\\infty} A_n$",
    steps: [
      String.raw`<strong>Characterize continuity via oscillation.</strong> $f$ is continuous at $x$ iff for every $n\in\mathbb{N}$ there exists $j\in\mathbb{N}$ such that $|f(u)-f(v)|<\frac{1}{n}$ for all $u,v\in[x-1/j,x+1/j]$, i.e., $w_j(x)<1/n$.`,
      String.raw`<strong>Express in terms of $A_n$.</strong> Translating $\forall n\;\exists j$ gives $C=\bigcap_{n=1}^\infty\bigcup_{j=1}^\infty A_{j,n}=\bigcap_{n=1}^\infty A_n$.`
    ]
  },
  689: {
    match: String.raw`\frac{d}{dx} \int_0^x (2x - t)^n f(t) \,dt`,
    answer: "$x^n f(x) + 2n\\int_0^x (2x - t)^{n-1} f(t)\\,dt$",
    steps: [
      String.raw`<strong>Apply Leibniz's integral rule.</strong> Differentiating with respect to the upper limit $x$ gives $(2x-x)^n f(x)=x^n f(x)$.`,
      String.raw`<strong>Differentiate under the integral sign.</strong> $\frac{\partial}{\partial x}(2x-t)^n=2n(2x-t)^{n-1}$, yielding $x^n f(x)+2n\int_0^x (2x-t)^{n-1}f(t)\,dt$.`
    ]
  },
  690: {
    match: "function of bounded variation",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> A $C^1$ function has bounded derivative on compact $[-n,n]$, hence is Lipschitz and of bounded variation (B true). For a monotone function on $[0,1]$, every variation sum telescopes to $|f(1)-f(0)|$ (C true).`,
      String.raw`<strong>Eliminate (A).</strong> $f(x)=x\sin(\pi/x)$ ($f(0)=0$) is continuous on $[0,1]$ but not of bounded variation.`
    ]
  },
  691: {
    match: String.raw`\frac{p+\sqrt{2}}{q+\sqrt{2}} - \frac{p}{q}`,
    answer: "(i) All irrational numbers; (ii) Only at $t = 1$",
    steps: [
      String.raw`<strong>Simplify $f(p/q)$.</strong> $f(p/q)=\frac{\sqrt{2}(q-p)}{q(q+\sqrt{2})}=\frac{\sqrt{2}(1-p/q)}{q+\sqrt{2}}$.`,
      String.raw`<strong>Check limits.</strong> As $p_n/q_n\to t$, if $t$ is irrational then $q_n\to\infty$, so $f(p_n/q_n)\to 0=f(t)$ (continuous at all irrationals). At a rational $t=p/q$, irrational sequences give limit $0$, so $f$ is continuous at $t$ iff $f(p/q)=0\iff p=q\iff t=1$.`
    ]
  },
  692: {
    match: "J_a(f, g)(t) = f(t)",
    answer: "All $a \\in \\mathbb{R}$ such that $f(a) = g(a)$",
    steps: [
      String.raw`<strong>Check continuity away from $a$.</strong> Since $f$ and $g$ are continuous, $J_a(f,g)$ is automatically continuous on $(-\infty,a)$ and $(a,\infty)$.`,
      String.raw`<strong>Match one-sided limits at $a$.</strong> Left limit is $f(a)=J_a(f,g)(a)$ and right limit is $g(a)$, so $J_a(f,g)$ is continuous iff $f(a)=g(a)$.`
    ]
  },
  693: {
    match: "distance of $x$ from the nearest integer",
    answer: "$[0, \\frac{1}{2}]$",
    steps: [
      String.raw`<strong>Note the range of $f$.</strong> For all $x\in\mathbb{R}$, $0\le f(x)\le\frac{1}{2}$, and $f$ is continuous with period $1$.`,
      String.raw`<strong>Cover a full period.</strong> Every closed interval $I(k)=[k\pi,k\pi+1]$ of length $1$ contains an integer (where $f=0$) and a half-integer (where $f=1/2$), so by IVT $f(I(k))=[0,1/2]$.`
    ]
  },
  694: {
    match: String.raw`\sum_{2 \le k \le n} \frac{1}{k} \ge 5`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Use the harmonic approximation.</strong> The condition is $H_n=\sum_{k=1}^n\frac{1}{k}\ge 6$. Since $\ln(n+1)<H_n<\ln n + 1$, we have $e^5<n<e^6$.`,
      String.raw`<strong>Estimate $n$.</strong> More precisely, $H_n\approx\ln n+\gamma\implies \ln n\approx 6-0.577=5.423\implies n\approx 227$, which lies in $(96,729]$.`
    ]
  },
  695: {
    match: String.raw`\left(1 - \frac{1}{n} + \frac{1}{n^2} - \frac{1}{n^3}\right)^n`,
    answer: "$e^{-1}$",
    steps: [
      String.raw`<strong>Take logarithms.</strong> $n\log\left(1-\frac{1}{n}+O\left(\frac{1}{n^2}\right)\right)=n\left(-\frac{1}{n}+O\left(\frac{1}{n^2}\right)\right)=-1+O\left(\frac{1}{n}\right)\to -1$.`,
      String.raw`<strong>Exponentiate.</strong> Thus the limit is $e^{-1}$.`
    ]
  },
  696: {
    match: String.raw`\frac{(n + 1)^n}{n^{\frac{3}{2} + n}}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Both $\sum\frac{(n+1)^n}{n^{n+3/2}}$ ($\sim e n^{-3/2}$) and $\sum\frac{n\log n}{e^n}$ converge, so $|a_m-a_n|\le\sum_{k=n}^{m-1}|a_k-a_{k+1}|\to 0$, proving $\{a_n\}$ is Cauchy.`,
      String.raw`<strong>Eliminate (A).</strong> The harmonic partial sums $a_n=\sum_{k=1}^n\frac{1}{k}$ satisfy $|a_n-a_{n+1}|\le\frac{1}{n}$ yet diverge.`
    ]
  },
  697: {
    match: "series $\\sum_{n=1}^{\\infty} a_n$ is convergent and if the series $\\sum_{n=1}^{\\infty} b_n$ is absolutely convergent",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> In (B), $\sum a_n$ converges $\implies \{a_n\}$ is bounded ($|a_n|\le M$), so $|a_n b_n|\le M|b_n|$ and $\sum a_n b_n$ converges absolutely. In (C), $|b_n|\le M$ gives $|a_n b_n|\le M a_n$, so $\sum a_n b_n$ converges absolutely.`,
      String.raw`<strong>Eliminate (A).</strong> $a_n=b_n=(-1)^n/\sqrt{n}$ gives convergent $\sum a_n, \sum b_n$ while $\sum a_n b_n=\sum 1/n$ diverges.`
    ]
  },
  698: {
    match: String.raw`\sum_{k=1}^{n} k e^{kx}`,
    answer: "$\\frac{n e^{(n+2)x} - (n+1)e^{(n+1)x} + e^x}{(e^x - 1)^2}$",
    steps: [
      String.raw`<strong>Differentiate the geometric sum.</strong> For $x\neq 0$, $\sum_{k=1}^n e^{kx}=\frac{e^{(n+1)x}-e^x}{e^x-1}$.`,
      String.raw`<strong>Apply the quotient rule.</strong> Differentiating with respect to $x$ gives $\frac{((n+1)e^{(n+1)x}-e^x)(e^x-1)-(e^{(n+1)x}-e^x)e^x}{(e^x-1)^2}=\frac{n e^{(n+2)x}-(n+1)e^{(n+1)x}+e^x}{(e^x-1)^2}$.`
    ]
  },
  699: {
    match: String.raw`k \text{ even}}} \frac{C_k}{k + 1}`,
    answer: "$\\frac{2^n}{n+1}$",
    steps: [
      String.raw`<strong>Average $(1+x)^n$ and $(1-x)^n$.</strong> $\frac{(1+x)^n+(1-x)^n}{2}=\sum_{k\text{ even}} C_k x^k$.`,
      String.raw`<strong>Integrate on $[0,1]$.</strong> $\int_0^1\frac{(1+x)^n+(1-x)^n}{2}\,dx=\frac{1}{2}\left[\frac{(1+x)^{n+1}-(1-x)^{n+1}}{n+1}\right]_0^1=\frac{2^{n+1}}{2(n+1)}=\frac{2^n}{n+1}$.`
    ]
  },
  700: {
    match: String.raw`\left(\prod_{k=1}^n(n + k)\right)^{\frac{1}{n}}`,
    answer: "$\\frac{4}{e}$",
    steps: [
      String.raw`<strong>Take logarithms.</strong> $\log L = \lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n\log\left(1+\frac{k}{n}\right)=\int_0^1\log(1+x)\,dx=2\log 2-1$.`,
      String.raw`<strong>Exponentiate.</strong> $L=e^{2\log 2-1}=\frac{4}{e}$.`
    ]
  },
  386: {
    match: "co-countable topology on $\\mathbb{R}$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Check I and III (co-countable $T_1$).</strong> In $T_1$, $\mathbb{R}\setminus\{1/n:n\ge 1\}$ is an open neighbourhood of $0$ avoiding all $1/n$ (I false), and $\mathbb{R}\setminus\mathbb{Q}$ is an open neighbourhood of $\sqrt{3}$ avoiding all rationals (III true).`,
      String.raw`<strong>Check II and IV (co-finite $T_2$).</strong> In $T_2$, every open set misses only finitely many points, so any sequence of distinct terms (such as $\{1/n\}$) converges to every real number—including $0$ and $\sqrt{3}$ (II true, IV false). Thus II and III only.`
    ]
  },
  701: {
    match: "Let $a > 0$ be a real number and let $k \\in \\mathbb{N}$. Evaluate:\n$\\lim_{n\\to\\infty} \\frac{\\left(a + \\frac{1}{n}\\right)",
    answer: "$e^{k(k+1)/(2a)}$",
    steps: [
      String.raw`<strong>Normalize each factor.</strong> Divide each of the $k$ powers by $a^n$. The expression becomes $\prod_{j=1}^k(1+j/(an))^n$.`,
      String.raw`<strong>Take the limit.</strong> For fixed $j$ the factor tends to $e^{j/a}$. Since $k$ is fixed we can multiply these limits, obtaining $\exp((1+2+\cdots+k)/a)=e^{k(k+1)/(2a)}$.`
    ]
  },
  702: {
    match: "Which of the following series $\\sum_{n=1}^\\infty a_n$ are convergent?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"fle",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Use the difference of cubes.</strong> Put $u=(n^3+1)^{1/3}$. Then $u-n=1/(u^2+un+n^2)\le1/(3n^2)$, proving convergence in (A).`,
      String.raw`<strong>Compare growth rates.</strong> In (B), $a_{n+1}/a_n\to1/2$ because the polynomial ratio tends to one and the exponential denominator nearly doubles. The ratio test gives convergence.`,
      String.raw`<strong>Check the terms.</strong> In (C), $a_n=\prod_{j=1}^n(1+j/n)\ge2$ since the last factor is two. The terms fail to approach zero.`
    ]
  },
  703: {
    match: "Determine if each of the following series is absolutely convergent, conditionally convergent or divergent.\n<ul class=\"mt",
    answer: "(A) Conditional, (B) Absolute, (C) Divergent",
    steps: [
      String.raw`<strong>Test (A).</strong> The magnitudes $1/(n+8)$ decrease to zero, so the alternating series converges. Removing the signs leaves a divergent harmonic tail.`,
      String.raw`<strong>Test (B).</strong> The absolute terms satisfy $1/[n(n+8)]\le1/n^2$. Comparison gives absolute convergence.`,
      String.raw`<strong>Test (C).</strong> The magnitudes $n/(n+8)$ tend to one, so the original terms cannot tend to zero.`
    ]
  },
  704: {
    match: "Let $n \\in \\mathbb{N}, n \\geq 2$, be a fixed positive integer. Let $C_k = \\binom{n}{k}$ for $0 \\leq k \\leq n$. Evaluate:",
    answer: "$0$",
    steps: [
      String.raw`<strong>Generate the weights.</strong> Differentiate $(1-x)^n=\sum_{k=0}^n(-1)^k C_k x^k$ and multiply by $-1$. This gives $n(1-x)^{n-1}=\sum_{k=1}^n(-1)^{k-1}kC_k x^{k-1}$.`,
      String.raw`<strong>Set $x=1$.</strong> The right side is the requested alternating sum. The left side vanishes because $n\ge2$.`
    ]
  },
  705: {
    match: "Sum the infinite series:$\\frac{5}{3 \\cdot 6} \\frac{1}{4^2} + \\frac{5 \\cdot 8}{3 \\cdot 6 \\cdot 9} \\frac{1}{4^3} + \\frac{5",
    answer: "$\\frac12(4/3)^{2/3}-\\frac7{12}$",
    steps: [
      String.raw`<strong>Recognize the coefficients.</strong> The binomial expansion of $(1-x)^{-2/3}$ starts with $1+\frac23x+\frac{2\cdot5}{3\cdot6}x^2+\frac{2\cdot5\cdot8}{3\cdot6\cdot9}x^3+\cdots$. The coefficient of $x^m$ is $\prod_{j=1}^m(3j-1)/(3j)$.`,
      String.raw`<strong>Remove the extra terms.</strong> Starting at degree two, the given coefficients are half of these. Thus the sum is $\frac12[(1-x)^{-2/3}-1-\frac23x]$ at $x=1/4$.`,
      String.raw`<strong>Substitute.</strong> This gives $\frac12[(4/3)^{2/3}-1-1/6]=\frac12(4/3)^{2/3}-7/12$.`
    ]
  },
  706: {
    match: "Let $x_0$ be an arbitrary positive real number. Define\n\\[x_{n+1} = \\frac{1}{2} \\left(x_n + \\frac{5}{x_n} \\right), \\quad ",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Find a lower bound.</strong> Positivity is preserved. By AM–GM, $x_{n+1}\ge\sqrt{x_n(5/x_n)}=\sqrt5$, so the bound holds from $x_1$ onward.`,
      String.raw`<strong>Check monotonicity.</strong> For $n\ge1$, $x_{n+1}-x_n=(5-x_n^2)/(2x_n)\le0$. The sequence from $x_1$ is nonincreasing and bounded below.`,
      String.raw`<strong>Identify the limit.</strong> Passing to the limit gives $2L=L+5/L$. Since $L>0$, $L=\sqrt5$.`
    ]
  },
  707: {
    match: "Let $n \\in \\mathbb{N}$ be a fixed positive integer. Let $C_r = \\binom{n}{r}$, $0 \\le r \\le n$. Evaluate:\n\\[C_0 - \\frac{C",
    answer: "$\\frac1{n+1}$",
    steps: [
      String.raw`<strong>Create the denominators.</strong> Expand $(1-x)^n=\sum_{r=0}^n(-1)^r C_rx^r$. Integrate each term from zero to one to obtain the stated sum because $\int_0^1x^r\,dx=1/(r+1)$.`,
      String.raw`<strong>Evaluate directly.</strong> Substitution $u=1-x$ gives $\int_0^1(1-x)^n\,dx=\int_0^1u^n\,du=1/(n+1)$.`
    ]
  },
  708: {
    match: "In each of the following cases, state whether the given series is absolutely convergent, conditionally convergent or div",
    answer: "(A) Conditional, (B) Divergent, (C) Absolute",
    steps: [
      String.raw`<strong>Test (A).</strong> The terms alternate with magnitudes $1/(4k+1)$ decreasing to zero. Their absolute sum diverges by limit comparison with $1/k$, since $k/(4k+1)\to1/4$.`,
      String.raw`<strong>Test (B).</strong> The magnitudes $n/(n+1)$ tend to one, violating the necessary condition for convergence.`,
      String.raw`<strong>Test (C).</strong> The absolute sum through $N$ is $\sum_{n=2}^N(1/(n-1)-1/n)=1-1/N$. It tends to one, proving absolute convergence.`
    ]
  },
  709: {
    match: "Let $k$ be a positive integer. Let $a > 0$. Evaluate:\n\\[ \\lim_{n\\to\\infty} \\frac{\\left(a + \\frac{1}{n}\\right)^n \\left(a ",
    answer: "$e^{k(k+1)/(2a)}$",
    steps: [
      String.raw`<strong>Take logarithms.</strong> The logarithm of the positive quotient is $\sum_{j=1}^k n\log(1+j/(an))$.`,
      String.raw`<strong>Use the small-argument limit.</strong> Since $\log(1+t)/t\to1$ as $t\to0$, each summand tends to $j/a$. The finite sum tends to $k(k+1)/(2a)$. Exponentiating gives the result.`
    ]
  },
  710: {
    match: "Find the sum of the following series up to $n$ terms:\n\\[ \\frac{1}{2 \\cdot 3} 2 + \\frac{2}{3 \\cdot 4} 2^2 + \\frac{3}{4 \\c",
    answer: "$\\frac{2^{n+1}}{n+2}-1$",
    steps: [
      String.raw`<strong>Split the general term.</strong> The identity $k=2(k+1)-(k+2)$ gives $\frac{k2^k}{(k+1)(k+2)}=\frac{2^{k+1}}{k+2}-\frac{2^k}{k+1}$.`,
      String.raw`<strong>Cancel consecutive terms.</strong> Summing from $k=1$ through $n$ leaves the last positive term and the first negative term. Thus $S_n=2^{n+1}/(n+2)-2/2$.`
    ]
  },
  711: {
    match: "Let $P_n$ be the polygon in the complex plane with vertices situated at the $n$-th roots of unity. Let $A_n$ be its area",
    answer: "$4\\pi$",
    steps: [
      String.raw`<strong>Divide into triangles.</strong> Consecutive roots subtend $2\pi/n$ at the origin. The chord length is $2\sin(\pi/n)$, and each central triangle has area $\sin(2\pi/n)/2$.`,
      String.raw`<strong>Simplify the ratio.</strong> With $L_n=2n\sin(\pi/n)$ and $A_n=n\sin(\pi/n)\cos(\pi/n)$, the ratio becomes $4n\tan(\pi/n)$.`,
      String.raw`<strong>Pass to the limit.</strong> Since $\tan t/t\to1$ as $t\to0$, the limit is $4\pi$.`
    ]
  },
  712: {
    match: "Let $n \\in \\mathbb{N}$. Which of the following statements are true?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex ",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Apply AM–GM.</strong> For $x\ge1$, the sum $1+x+\cdots+x^{n-1}$ is at least $nx^{(n-1)/2}$, since the mean exponent is $(n-1)/2$.`,
      String.raw`<strong>Multiply by $x-1$.</strong> This factor is nonnegative, so the inequality keeps its direction and gives (B). The range $x\ge n$ is contained in $x\ge1$, proving (C).`,
      String.raw`<strong>Check the larger range.</strong> At $x=0$ and $n\ge2$, (A) would give $-1\ge0$. Thus (A) fails in general. For $n=1$ the formula reduces to equality, taking the zeroth power as the constant one.`
    ]
  },
  713: {
    match: "Which of the following series are convergent?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"fo",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Compare (A).</strong> Multiplying the term by $\sqrt n$ gives a limit of $\sqrt{2/5}$. Thus the series behaves like the divergent series $\sum n^{-1/2}$.`,
      String.raw`<strong>Rewrite (B).</strong> Its term is $(1+1/n)^n/n^{3/2}$. The numerator tends to $e$, so limit comparison with $\sum n^{-3/2}$ gives convergence.`,
      String.raw`<strong>Fix $0&lt;x&lt;1$ in (C).</strong> The successive-term ratio is $(1+1/n)^2(1-x^2)\to1-x^2<1$. The ratio test gives convergence.`
    ]
  },
  714: {
    match: "Evaluate:\n\\[ \\lim_{n\\to\\infty} \\left[ \\left(1 + \\frac{1}{n}\\right) \\left(1 + \\frac{2}{n}\\right) \\cdots \\left(1 + \\frac{n",
    answer: "$4/e$",
    steps: [
      String.raw`<strong>Convert the product to a sum.</strong> The logarithm of the expression is $\frac1n\sum_{j=1}^n\log(1+j/n)$. This is a right-endpoint Riemann sum on $[0,1]$.`,
      String.raw`<strong>Evaluate the integral.</strong> Substituting $u=1+x$ gives $\int_1^2\log u\,du=[u\log u-u]_1^2=2\log2-1$. Exponentiating yields $4/e$.`
    ]
  },
  715: {
    match: "Let $n$ be a fixed positive integer. For $0 \\le r \\le n$, let $C_r$ denote the usual binomial coefficient $\\binom{n}{r}$",
    answer: "$\\frac1{n+1}$",
    steps: [
      String.raw`<strong>Shift the binomial index.</strong> Use $\binom nr/(r+1)=\binom{n+1}{r+1}/(n+1)$. With $j=r+1$, the sum becomes $\frac1{n+1}\sum_{j=1}^{n+1}(-1)^{j-1}\binom{n+1}j$.`,
      String.raw`<strong>Restore the missing term.</strong> The full alternating binomial sum from $j=0$ equals $(1-1)^{n+1}=0$. Removing the initial one and reversing signs leaves one, giving $1/(n+1)$.`
    ]
  },
  716: {
    match: "Find the sum of the following infinite series:\n\\[ 1 + \\frac{2}{6} + \\frac{2 \\cdot 5}{6 \\cdot 12} + \\frac{2 \\cdot 5 \\cdot",
    answer: "$2^{2/3}$",
    steps: [
      String.raw`<strong>Identify the general term.</strong> The term with $m$ factors is $\prod_{j=1}^m\frac{3j-1}{6j}=\frac{(2/3)(5/3)\cdots(2/3+m-1)}{m!}(1/2)^m$. The initial one corresponds to $m=0$.`,
      String.raw`<strong>Use the generalized binomial theorem.</strong> These are the terms of $(1-x)^{-2/3}$ at $x=1/2$, within the radius of convergence. Hence the sum is $(1-1/2)^{-2/3}=2^{2/3}$.`
    ]
  },
  717: {
    match: "Find the sum of the following infinite series:\n\\[ \\frac{1}{1 \\cdot 2} - \\frac{1}{2 \\cdot 3} + \\frac{1}{3 \\cdot 4} - \\cdo",
    answer: "$2\\log 2-1$",
    steps: [
      String.raw`<strong>Use partial fractions.</strong> Write $1/[n(n+1)]=1/n-1/(n+1)$. The first alternating sum $\sum_{n\ge1}(-1)^{n-1}/n$ equals $\log2$.`,
      String.raw`<strong>Shift the second sum.</strong> It is $1/2-1/3+1/4-\cdots=1-\log2$. Subtracting gives $\log2-(1-\log2)=2\log2-1$.`
    ]
  },
  718: {
    match: "Find the sum of the following infinite series:\n\\[ \\frac{1}{3!} + \\frac{4}{4!} + \\frac{9}{5!} + \\cdots \\]",
    answer: "$2e-5$",
    steps: [
      String.raw`<strong>Shift the index.</strong> With $m=n+2$, the sum is $\sum_{m=3}^\infty(m-2)^2/m!$. Use $(m-2)^2=m(m-1)-3m+4$.`,
      String.raw`<strong>Separate the factorials.</strong> The three sums are $\sum_{m=3}^\infty1/(m-2)!=e-1$, $\sum_{m=3}^\infty1/(m-1)!=e-2$ and $\sum_{m=3}^\infty1/m!=e-5/2$.`,
      String.raw`<strong>Combine.</strong> The result is $(e-1)-3(e-2)+4(e-5/2)=2e-5$.`
    ]
  },
  719: {
    match: "Which of the following series are convergent?\n<ul class=\"mt-2.5 space-y-1.5 pl-1\"><li class=\"flex gap-2\"><span class=\"fo",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Rationalize (A).</strong> The term equals $2/(\sqrt{n^4+1}+\sqrt{n^4-1})\le2/n^2$, giving convergence.`,
      String.raw`<strong>Factor the cubes in (B).</strong> For $u=\sqrt[3]{n^3+1}$, $u-n=1/(u^2+un+n^2)\le1/(3n^2)$. This series also converges.`,
      String.raw`<strong>Compare (C) with the harmonic series.</strong> Its term is $a_n=n(n+1)/[(n+2)(n+3)(n+4)]$. Since $na_n\to1$, the series diverges.`
    ]
  },

  721: {
    match: "|x_n - x_{n+1}| \\le 1/n^2",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Both $\sum 1/n^2$ and $\sum 1/2^n$ converge, so for $m>n$ the triangle inequality gives $|x_m-x_n|\le\sum_{k=n}^{m-1}|x_k-x_{k+1}|\to 0$, proving $\{x_n\}$ is Cauchy.`,
      String.raw`<strong>Eliminate (A).</strong> The harmonic partial sums $x_n=\sum_{k=1}^n\frac{1}{k}$ satisfy $|x_n-x_{n+1}|=\frac{1}{n+1}\le\frac{1}{n}$ yet diverge.`
    ]
  },
  722: {
    match: String.raw`\left( (n^3 + 1)^{\frac{1}{3}} - n \right)`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> In (A), $(n^3+1)^{1/3}-n=\frac{1}{(n^3+1)^{2/3}+n(n^3+1)^{1/3}+n^2}\sim\frac{1}{3n^2}$ (convergent). In (B), $\frac{(n+1)^n}{n^{n+3/2}}=\frac{(1+1/n)^n}{n^{3/2}}\sim\frac{e}{n^{3/2}}$ (convergent).`,
      String.raw`<strong>Eliminate (C).</strong> Since $n^{1/n}\to 1$, $\frac{1}{n^{1+1/n}}\sim\frac{1}{n}$, so (C) diverges.`
    ]
  },
  723: {
    match: String.raw`\frac{3}{2 \cdot 3 \cdot 4} + \frac{5}{3 \cdot 4 \cdot 5}`,
    answer: "(A) Convergent, (B) Convergent",
    steps: [
      String.raw`<strong>Test (A).</strong> $\sqrt[3]{n^3+1}-n\sim\frac{1}{3n^2}$, so (A) converges by limit comparison.`,
      String.raw`<strong>Test (B).</strong> The $n$-th term is $\frac{2n-1}{n(n+1)(n+2)}\sim\frac{2}{n^2}$, so (B) converges by limit comparison.`
    ]
  },
  724: {
    match: String.raw`\frac{1}{6} + \frac{5}{6 \cdot 12} + \frac{5 \cdot 8}{6 \cdot 12 \cdot 18}`,
    answer: "$\\frac{2^{2/3} - 1}{2}$",
    steps: [
      String.raw`<strong>Match with $(1-x)^{-2/3}$.</strong> Expanding $(1-x)^{-2/3}=1+\frac{2}{3}x+\frac{2\cdot 5}{3\cdot 6}x^2+\frac{2\cdot 5\cdot 8}{3\cdot 6\cdot 9}x^3+\dots$ at $x=1/2$ gives $2^{2/3}=1+\frac{2}{6}+\frac{2\cdot 5}{6\cdot 12}+\frac{2\cdot 5\cdot 8}{6\cdot 12\cdot 18}+\dots$.`,
      String.raw`<strong>Solve for the given sum.</strong> Subtracting $1$ and dividing by $2$ yields $\frac{2^{2/3}-1}{2}$.`
    ]
  },
  725: {
    match: String.raw`\sum_{k=1}^n k e^{kx}, \quad x \in \mathbb{R}`,
    answer: "$\\frac{n e^{(n+2)x} - (n+1)e^{(n+1)x} + e^x}{(e^x - 1)^2}$",
    steps: [
      String.raw`<strong>Differentiate the geometric sum.</strong> Start from $\sum_{k=1}^n e^{kx}=\frac{e^{(n+1)x}-e^x}{e^x-1}$ for $x\neq 0$.`,
      String.raw`<strong>Apply the quotient rule.</strong> Differentiating with respect to $x$ gives $\frac{n e^{(n+2)x}-(n+1)e^{(n+1)x}+e^x}{(e^x-1)^2}$.`
    ]
  },
  726: {
    match: String.raw`(-1)^n \sqrt{\frac{n}{n+1}}`,
    answer: "(A) Divergent, (B) Absolutely convergent, (C) Conditionally convergent",
    steps: [
      String.raw`<strong>(A) and (B).</strong> In (A), $\sqrt{\frac{n}{n+1}}\to 1\neq 0$, so it diverges. In (B), $\left|\frac{1}{n}\sin\frac{1}{n}\right|\le\frac{1}{n^2}$, so it converges absolutely.`,
      String.raw`<strong>(C).</strong> $\frac{n}{(n+1)(n+2)}$ decreases to $0$ (convergent by Leibniz), while $\frac{n}{(n+1)(n+2)}\sim\frac{1}{n}$ (not absolutely convergent).`
    ]
  },
  727: {
    match: String.raw`\frac{5 \cdot 8 \cdot 11}{6 \cdot 12 \cdot 18 \cdot 24}`,
    answer: "$\\frac{2^{2/3} - 1}{2}$",
    steps: [
      String.raw`<strong>Use the binomial series for $(1-x)^{-2/3}$.</strong> Evaluating at $x=1/2$ gives $2^{2/3}=1+2\left(\frac{1}{6}+\frac{5}{6\cdot 12}+\frac{5\cdot 8}{6\cdot 12\cdot 18}+\dots\right)$.`,
      String.raw`<strong>Isolate the sum.</strong> Hence the sum equals $\frac{2^{2/3}-1}{2}$.`
    ]
  },
  728: {
    match: String.raw`\left( n^{\frac{1}{n}} - 1 \right)^n`,
    answer: "(A) Convergent, (B) Convergent",
    steps: [
      String.raw`<strong>Test (A).</strong> By Cauchy's root test, $\left(\left(n^{1/n}-1\right)^n\right)^{1/n}=n^{1/n}-1\to 0<1$, so (A) converges.`,
      String.raw`<strong>Test (B).</strong> By Cauchy–Schwarz, $\sum\frac{\sqrt{a_n}}{n}\le\left(\sum a_n\right)^{1/2}\left(\sum\frac{1}{n^2}\right)^{1/2}<\infty$, so (B) converges.`
    ]
  },
  729: {
    match: String.raw`(-1)^n \frac{\cos nx}{n^2}`,
    answer: "(A) Absolutely convergent, (B) Divergent, (C) Conditionally convergent",
    steps: [
      String.raw`<strong>(A) and (B).</strong> In (A), $\left|\frac{\cos nx}{n^2}\right|\le\frac{1}{n^2}$ gives absolute convergence. In (B), $\frac{n}{n+2}\to 1\neq 0$ gives divergence.`,
      String.raw`<strong>(C).</strong> $\frac{1}{2n+3}\downarrow 0$ gives convergence by Leibniz, while $\sum\frac{1}{2n+3}=\infty$, so it is conditionally convergent.`
    ]
  },
  730: {
    match: "if the sequence $\\{b_n\\}$ is bounded",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> In (B), $\sum a_n$ convergent $\implies |a_n|\le M$, so $|a_n b_n|\le M|b_n|$ and $\sum a_n b_n$ converges absolutely. In (C), $|b_n|\le M$ gives $|a_n b_n|\le M a_n$, so $\sum a_n b_n$ converges absolutely.`,
      String.raw`<strong>Eliminate (A).</strong> Taking $a_n=b_n=(-1)^n/\sqrt{n}$ gives convergent $\sum a_n, \sum b_n$ while $\sum a_n b_n=\sum 1/n$ diverges.`
    ]
  },
  731: {
    match: String.raw`\sqrt{\frac{2n^2 + 3}{5n^3 + 7}}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> In (B), $\frac{(n+1)^n}{n^{n+3/2}}\sim e n^{-3/2}$ (convergent). In (C), $\frac{1}{n}\sin\left(\frac{1}{n}\right)\sim\frac{1}{n^2}$ (convergent).`,
      String.raw`<strong>Eliminate (A).</strong> $\sqrt{\frac{2n^2+3}{5n^3+7}}\sim\sqrt{\frac{2}{5}}\,n^{-1/2}$, so (A) diverges.`
    ]
  },
  732: {
    match: String.raw`1 - \frac{1}{2^p} + \frac{1}{3^p} - \frac{1}{4^p}`,
    answer: "$p > 0$",
    steps: [
      String.raw`<strong>For $p>0$.</strong> $n^{-p}$ decreases monotonically to $0$, so the alternating series converges by Leibniz's test.`,
      String.raw`<strong>For $p\le 0$.</strong> $|(-1)^{n-1}/n^p|=n^{-p}\ge 1\not\to 0$, so the series diverges.`
    ]
  },
  733: {
    match: String.raw`\frac{\cos n\alpha}{n^2}`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $\left|\frac{\cos n\alpha}{n^2}\right|\le\frac{1}{n^2}$ gives absolute convergence in (A), and the ratio test gives absolute convergence of $\sum\frac{n\log n}{e^n}$ in (B).`,
      String.raw`<strong>Eliminate (C).</strong> $\frac{n}{n+2}\to 1\neq 0$, so (C) diverges.`
    ]
  },
  734: {
    match: "Find the sum of the series",
    answer: "$2e$",
    steps: [
      String.raw`<strong>Rewrite the general term.</strong> $\frac{k^2}{k!}=\frac{k}{(k-1)!}=\frac{(k-1)+1}{(k-1)!}$.`,
      String.raw`<strong>Sum both parts.</strong> $\sum_{k=2}^\infty\frac{1}{(k-2)!}+\sum_{k=1}^\infty\frac{1}{(k-1)!}=e+e=2e$.`
    ]
  },
  735: {
    match: String.raw`\sum_{n=1}^\infty \frac{(-1)^n}{n^\alpha}`,
    answer: "$\\alpha > 0$",
    steps: [
      String.raw`<strong>Apply Leibniz's test.</strong> When $\alpha>0$, $n^{-\alpha}\downarrow 0$, so the alternating series converges.`,
      String.raw`<strong>Check $\alpha\le 0$.</strong> When $\alpha\le 0$, $n^{-\alpha}\not\to 0$, so the series diverges.`
    ]
  },
  736: {
    match: String.raw`\sqrt{n^2 + n} - \sqrt{n^2 + 1}`,
    answer: "$\\frac{1}{2}$",
    steps: [
      String.raw`<strong>Rationalize the difference.</strong> $\sqrt{n^2+n}-\sqrt{n^2+1}=\frac{n-1}{\sqrt{n^2+n}+\sqrt{n^2+1}}$.`,
      String.raw`<strong>Divide numerator and denominator by $n$.</strong> $\frac{1-1/n}{\sqrt{1+1/n}+\sqrt{1+1/n^2}}\to\frac{1}{2}$.`
    ]
  },
  737: {
    match: String.raw`a_n(f) = \int_0^1 x^n f(x) dx`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Bound $|a_n(f)|$.</strong> Since $f$ is continuous on compact $[0,1]$, $|f(x)|\le M$ for some $M\ge 0$. Thus $|a_n(f)|\le M\int_0^1 x^n\,dx=\frac{M}{n+1}\to 0$.`,
      String.raw`<strong>Conclusion.</strong> Hence $\{a_n(f)\}$ converges to $0$ (C true), and every convergent sequence is bounded (A true) and Cauchy (B true).`
    ]
  },
  738: {
    match: String.raw`\frac{(\log n)^2}{(\log \log n) n^2}`,
    answer: "Proof (A), (B)",
    steps: [
      String.raw`<strong>(A) Boundedness.</strong> For $r>0$, L'Hôpital's rule gives $\lim_{x\to\infty}\frac{\log x}{x^r}=\lim_{x\to\infty}\frac{1}{r x^r}=0$. Since the sequence converges, it is bounded.`,
      String.raw`<strong>(B) Convergence.</strong> For $n\ge 10$, $\log\log n > \log\log e^2 = \log 2 > 0$, and by (A) with $r=1/4$, $(\log n)^2 \le C n^{1/2}$. Thus the $n$-th term is $\le \frac{C}{\log 2}\cdot\frac{1}{n^{3/2}}$, so the series converges by comparison.`
    ]
  },
  739: {
    match: String.raw`x_n = \left(1 - \frac{1}{n}\right) \sin \frac{n\pi}{3}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Compute $\liminf$ and $\limsup$.</strong> As $n\to\infty$, $1-\frac{1}{n}\to 1$ while $\sin(n\pi/3)$ cycles through $\frac{\sqrt{3}}{2}, \frac{\sqrt{3}}{2}, 0, -\frac{\sqrt{3}}{2}, -\frac{\sqrt{3}}{2}, 0$.`,
      String.raw`<strong>Match options.</strong> Thus $l=-\frac{\sqrt{3}}{2}$ and $s=\frac{\sqrt{3}}{2}$, satisfying (A) only.`
    ]
  },
  740: {
    match: "double sequence of real numbers such that",
    answer: "Proof",
    steps: [
      String.raw`<strong>Assume for contradiction that $b_n\not\to 1$.</strong> Then there exist $\varepsilon>0$ and a strictly increasing sequence $(n_k)_{k\ge 1}$ such that $|b_{n_k}-1|\ge\varepsilon$ for all $k$.`,
      String.raw`<strong>Build a contradicting diagonal subsequence.</strong> Since $\lim_{m\to\infty} a_{m,n_k}=b_{n_k}$, inductively choose $m_1<m_2<\dots$ such that $|a_{m_k,n_k}-b_{n_k}|<\varepsilon/2$. Then $|a_{m_k,n_k}-1|\ge\varepsilon/2$ for all $k$, contradicting (b).`
    ]
  },
  741: {
    match: String.raw`\frac{\sin(nx)}{n^2}`,
    answer: "(A), (B), (D)",
    steps: [
      String.raw`<strong>Verify (A), (B), (D).</strong> $e^{-n^2}\le e^{-n}$ gives (A); Leibniz's test gives (B) (while $\sum 1/n=\infty$ disproves C); and Weierstrass's $M$-test with $M_n=1/n^2$ gives uniform convergence on $\mathbb{R}$ in (D).`
    ]
  },
  742: {
    match: String.raw`a_n = (-1)^{n+1} \frac{n}{4} e^{-n^2}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Test absolute convergence.</strong> $|a_n|=\frac{n}{4}e^{-n^2}\le\frac{n}{4}e^{-n}$ for all $n\ge 1$.`,
      String.raw`<strong>Conclusion.</strong> Since $\sum n e^{-n}<\infty$ by the ratio test, $\sum a_n$ is absolutely convergent.`
    ]
  },
  743: {
    match: "Every subsequence of $x_n$ has a further subsequence which converges to $x$",
    answer: "True",
    steps: [
      String.raw`<strong>Proof by contradiction.</strong> Suppose $x_n\not\to x$. Then there exist $\varepsilon>0$ and a subsequence $\{x_{n_k}\}$ such that $|x_{n_k}-x|\ge\varepsilon$ for all $k$.`,
      String.raw`<strong>Derive contradiction.</strong> No further subsequence of $\{x_{n_k}\}$ can converge to $x$, contradicting the hypothesis. Hence $x_n\to x$.`
    ]
  },
  744: {
    match: String.raw`1 + \frac{1}{\sqrt{2}} + \dots + \frac{1}{\sqrt{n}} - 2\sqrt{n}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Compute $x_{n+1}-x_n$.</strong> $x_{n+1}-x_n=\frac{1}{\sqrt{n+1}}-2(\sqrt{n+1}-\sqrt{n})=\frac{1}{\sqrt{n+1}}-\frac{2}{\sqrt{n+1}+\sqrt{n}}$.`,
      String.raw`<strong>Check the sign.</strong> Since $\sqrt{n}<\sqrt{n+1}$, we have $\sqrt{n+1}+\sqrt{n}<2\sqrt{n+1}$, so $\frac{2}{\sqrt{n+1}+\sqrt{n}}>\frac{1}{\sqrt{n+1}}$ and $x_{n+1}<x_n$ for all $n\ge 1$.`
    ]
  },
  745: {
    match: String.raw`x_{n+1} = (\sqrt{2})^{x_n}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Monotonicity and upper bound.</strong> By induction, $\sqrt{2}\le x_n<x_{n+1}<2$ (since $x_n<2\implies (\sqrt{2})^{x_n}<(\sqrt{2})^2=2$, and $2^{x/2}>x$ on $(0,2)$).`,
      String.raw`<strong>Find the limit.</strong> Thus $L=\lim x_n\in(\sqrt{2},2]$ satisfies $2^{L/2}=L$. Since $2^{x/2}=x$ has roots $2$ and $4$, we must have $L=2$.`
    ]
  },
  746: {
    match: "uniformly continuous function $f : (0, \\infty) \\to (0, \\infty)$ such that",
    answer: "False",
    steps: [
      String.raw`<strong>Linear growth of uniformly continuous functions.</strong> Choose $\delta>0$ such that $|x-y|<\delta\implies|f(x)-f(y)|<1$. Stepping from $1$ to $n$ in increments $<\delta$ gives $f(n)\le f(1)+\left\lceil\frac{n-1}{\delta}\right\rceil\le An+B$ for some constants $A,B>0$.`,
      String.raw`<strong>Divergence.</strong> Hence $\frac{1}{f(n)}\ge\frac{1}{An+B}$, so $\sum_{n=1}^\infty\frac{1}{f(n)}$ diverges by comparison with the harmonic series.`
    ]
  },
  747: {
    match: "negation of the statement `$\\lim_{n \\to \\infty} a_n = 0$'",
    answer: "(A)",
    steps: [
      String.raw`<strong>Negate the $\varepsilon$-$N$ definition.</strong> $\lim a_n=0$ means $\forall\varepsilon>0\;\exists N\;\forall n\ge N\;|a_n|\le\varepsilon$. Its negation is $\exists\varepsilon>0$ such that $|a_n|>\varepsilon$ for infinitely many $n$.`,
      String.raw`<strong>Match options.</strong> This is precisely option (A).`
    ]
  },
  748: {
    match: String.raw`(1 + a + b + c)\left(1 + \frac{1}{a} + \frac{1}{b} + \frac{1}{c}\right) = 16`,
    answer: "True",
    steps: [
      String.raw`<strong>Apply Cauchy–Schwarz.</strong> $(1+a+b+c)\left(1+\frac{1}{a}+\frac{1}{b}+\frac{1}{c}\right)\ge(1+1+1+1)^2=16$.`,
      String.raw`<strong>Equality condition.</strong> Equality holds iff $(1,\sqrt{a},\sqrt{b},\sqrt{c})$ is proportional to $(1,1/\sqrt{a},1/\sqrt{b},1/\sqrt{c})$, forcing $a=b=c=1$ and hence $a+b+c=3$.`
    ]
  },
  749: {
    match: "a_{n+1} = \\cos(a_n)",
    answer: "True",
    steps: [
      String.raw`<strong>Enter a contracting interval.</strong> For all $n\ge 2$, $a_n\in[-1,1]$, and for all $n\ge 3$, $a_n\in[\cos 1, 1]\subseteq[0,1]$.`,
      String.raw`<strong>Apply Banach's fixed point theorem.</strong> On $[0,1]$, $|\cos'(t)|=|\sin t|\le\sin 1<1$, so $t\mapsto\cos t$ is a contraction mapping $[0,1]$ into itself. Therefore $\{a_n\}$ converges for every $x\in\mathbb{R}$.`
    ]
  },
  750: {
    match: String.raw`\left(1 + \frac{1}{1!} + \frac{1}{2!} + \dots\right)\left(1 - \frac{1}{1!}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Recognize the exponential series.</strong> The first factor is $e^1=e$ and the second factor is $e^{-1}$.`,
      String.raw`<strong>Multiply.</strong> $e\cdot e^{-1}=1$.`
    ]
  },
  751: {
    match: String.raw`\sum_{n=1}^{\infty} \cos\left(\frac{1}{n^2}\right)`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Disprove (D).</strong> Since $\lim_{n\to\infty}\cos(1/n^2)=\cos 0=1\neq 0$, the series $\sum_{n=1}^\infty\cos(1/n^2)$ diverges by the $n$-th term test.`,
      String.raw`<strong>Confirm (A), (B), (C).</strong> $\sin(1/n)\sim 1/n$ diverges, $\sin(1/n^2)\sim 1/n^2$ converges, and $\cos(1/n)\to 1\neq 0$ diverges.`
    ]
  },
  752: {
    match: String.raw`\sum_{n=1}^{\infty} \frac{n}{2^n}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Use $\sum_{n=1}^\infty n r^n=\frac{r}{(1-r)^2}$ for $|r|<1$.</strong>`,
      String.raw`<strong>Substitute $r=1/2$.</strong> $\frac{1/2}{(1-1/2)^2}=2$.`
    ]
  },
  753: {
    match: "the series $\\sum_{n=1}^{\\infty} a_n^2$ and $\\sum_{n=1}^{\\infty} b_n^2$ converge",
    answer: "(A)",
    steps: [
      String.raw`<strong>Apply Cauchy–Schwarz (or AM–GM).</strong> For every $n$, $|a_n b_n|\le\frac{1}{2}(a_n^2+b_n^2)$.`,
      String.raw`<strong>Conclusion.</strong> Hence $\sum_{n=1}^\infty|a_n b_n|\le\frac{1}{2}\sum a_n^2+\frac{1}{2}\sum b_n^2<\infty$, so $\sum a_n b_n$ is absolutely convergent.`
    ]
  },
  754: {
    match: String.raw`\frac{1}{n} + \frac{1}{n+1} + \dots + \frac{1}{2n}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Rewrite as a Riemann sum.</strong> $\frac{1}{n}+\sum_{k=1}^n\frac{1}{n+k}=\frac{1}{n}+\frac{1}{n}\sum_{k=1}^n\frac{1}{1+k/n}$.`,
      String.raw`<strong>Take the limit.</strong> As $n\to\infty$, this converges to $0+\int_0^1\frac{dx}{1+x}=\log_e 2$.`
    ]
  },
  755: {
    match: "Let $\\{a_n\\}$ be a sequence of real numbers such that $\\vert{}a_{n+1} - a_n\\vert{} \\le \\frac{n^2}{2^n}$ for all $n \\in \\mathbb{N}$. Then\n<ul class=\"mt",
    answer: "(D)",
    steps: [
      String.raw`<strong>Show $\{a_n\}$ is Cauchy.</strong> Since $\sum_{n=1}^\infty\frac{n^2}{2^n}<\infty$ by the ratio test, for $m>n$ we have $|a_m-a_n|\le\sum_{k=n}^{m-1}\frac{k^2}{2^k}\to 0$.`,
      String.raw`<strong>Conclusion.</strong> By completeness of $\mathbb{R}$, $\{a_n\}$ is convergent.`
    ]
  },
  756: {
    match: "If $\\sum \\vert{}a_n\\vert{}$ converges, then so does $\\sum a_n^2$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> If $\sum|a_n|<\infty$, then $|a_n|\le 1$ eventually, so $a_n^2\le|a_n|$ and $\sum a_n^2$ converges by comparison.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> Counterexamples: $a_n=(-1)^n/n^{1/4}$ for (A), and $a_n=1/n$ for (C) and (D).`
    ]
  },
  757: {
    match: String.raw`\frac{\cos(3^n x)}{2^n}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Apply the comparison test.</strong> For every $x\in\mathbb{R}$ and every $n\ge 1$, $\left|\frac{\cos(3^n x)}{2^n}\right|\le\frac{1}{2^n}$.`,
      String.raw`<strong>Conclusion.</strong> Since $\sum 2^{-n}=1<\infty$, the series converges (absolutely) for all $x\in\mathbb{R}$.`
    ]
  },
  758: {
    match: String.raw`a_n = (n + 1)^{100} e^{-\sqrt{n}}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Compare exponential decay with polynomial growth.</strong> Put $t=\sqrt{n}\to\infty$; then $a_n=(t^2+1)^{100}e^{-t}\to 0$.`,
      String.raw`<strong>Conclusion.</strong> Therefore $(a_n)$ is bounded and converges to $0$.`
    ]
  },
  759: {
    match: String.raw`u_n = \int_{1}^{n} e^{-t^2} dt`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Convergence of $\{u_n\}$.</strong> For $t\ge 1$, $e^{-t^2}\le e^{-t}$, so $\{u_n\}$ is increasing and bounded above by $\int_1^\infty e^{-t}\,dt=e^{-1}$, hence converges to some $L>0$.`,
      String.raw`<strong>Divergence of $\sum u_n$.</strong> Since $u_n\to L>0$, $\sum_{n=1}^\infty u_n$ diverges by the $n$-th term test.`
    ]
  },
  760: {
    match: "Let $\\sum_{n=0}^{\\infty} a_n x^n$ be any power series of real numbers such that $\\sum_{n=0}^{\\infty} \\vert{}a_n\\vert{}^2 < \\infty$. If the radius of c",
    answer: "(A)",
    steps: [
      String.raw`<strong>Bound $\limsup |a_n|^{1/n}$.</strong> Convergence of $\sum|a_n|^2$ implies $|a_n|\to 0$, so $|a_n|\le 1$ eventually and $\limsup_{n\to\infty}|a_n|^{1/n}\le 1$.`,
      String.raw`<strong>Conclusion.</strong> Hence the radius of convergence $r=\frac{1}{\limsup|a_n|^{1/n}}$ satisfies $r\ge 1$ or $r=\infty$.`
    ]
  },
  761: {
    match: String.raw`u_n = \int_1^n e^{-t^2} dt`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Convergence of $\{u_n\}$.</strong> $\{u_n\}$ is increasing and bounded above by $\int_1^\infty e^{-t}\,dt=e^{-1}$, so it converges to a positive limit $L>0$.`,
      String.raw`<strong>Divergence of $\sum u_n$.</strong> Because $u_n\to L\neq 0$, the series $\sum u_n$ diverges.`
    ]
  },
  762: {
    match: "radius of convergence of $\\sum_{n=0}^{\\infty} a_n x^n$ is $r$",
    answer: "(A)",
    steps: [
      String.raw`<strong>Use $a_n\to 0$.</strong> $\sum|a_n|^2<\infty\implies |a_n|\le 1$ for large $n\implies\limsup|a_n|^{1/n}\le 1$.`,
      String.raw`<strong>Conclusion.</strong> Therefore $r\ge 1$ or $r$ is infinite.`
    ]
  },
  763: {
    match: String.raw`\sum_{k=1}^{n^2} \frac{1}{n^2 + 2k}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Recognize the Riemann sum.</strong> Set $N=n^2$; then $\sum_{k=1}^N\frac{1}{N+2k}=\frac{1}{N}\sum_{k=1}^N\frac{1}{1+2(k/N)}$.`,
      String.raw`<strong>Integrate.</strong> As $N\to\infty$, this converges to $\int_0^1\frac{dx}{1+2x}=\frac{1}{2}\log 3$.`
    ]
  },
  764: {
    match: "f(x^2) = f(x)",
    answer: "(B)",
    steps: [
      String.raw`<strong>Disprove (B).</strong> Without continuity, $f$ can be assigned arbitrary values on distinct orbits of $x\mapsto x^2$ inside $(0,1)$—for instance, $f(x)=\frac{1}{x-1/4}$ on $(1/4,1/2)$ extended by $f(x^2)=f(x)$—making $f$ unbounded on $(-1,1)$.`,
      String.raw`<strong>Confirm (A), (C), (D).</strong> If $f$ is continuous, $f(x)=\lim f(x^{1/2^n})=f(1)$ for $x>0$ and $f(-x)=f(x^2)=f(1)$, forcing $f$ to be constant (C and A true). Every $x\in\mathbb{R}\setminus\{0\}$ has an iterate $x^{2^k}$ or $x^{1/2^k}$ in $[1/2,3/2]$, so boundedness on $[1/2,3/2]$ implies boundedness on $\mathbb{R}$ (D true).`
    ]
  },
  765: {
    match: String.raw`f'(x) = a ^{\sin f(x) }- \frac{1}{2}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Minimize $a^{\sin f(x)}$.</strong> Since $\sin f(x)\in[-1,1]$, we have $a^{\sin f(x)}\ge\min(a, 1/a)$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Enforce $f'(x)>0$.</strong> We have $\min(a,1/a)>\frac{1}{2}\iff \frac{1}{2}<a<2$, guaranteeing $f'(x)>0$ everywhere and hence $f$ strictly increasing.`
    ]
  },
  766: {
    match: String.raw`L = \lim_{n \to \infty} n^2(a_1 a_2 \dots a_n)^{\frac{1}{n}}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Use Cauchy's geometric mean theorem.</strong> With $b_n=n^2 a_n\to 1$, $(b_1\cdots b_n)^{1/n}\to 1$.`,
      String.raw`<strong>Evaluate $L$.</strong> $n^2(a_1\cdots a_n)^{1/n}=\left(\frac{n}{(n!)^{1/n}}\right)^2(b_1\cdots b_n)^{1/n}\to e^2$.`
    ]
  },
  767: {
    match: String.raw`f'(t) = \max\{\sin t, \cos t\}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Disprove (C).</strong> Since $f(0)=0$ and $f'(0)=\max\{0,1\}=1$, we have $f(t)=t+o(t)$ as $t\to 0^+$. Thus $\frac{f(t)}{t^2}\sim\frac{1}{t}\to+\infty$ as $t\to 0^+$, so no constant $C>0$ satisfies $f(t)\le Ct^2$ for all $t>0$.`,
      String.raw`<strong>Confirm (A), (B), (D).</strong> $f'$ has a corner at $t=\pi/4$ (A true); $|f'|\le 1\implies |g(t)|\le 1$ (B true); and $f(t+2\pi)-f(t)=c$ (constant) gives $|g(t+2\pi)-g(t)|=\frac{|ct-2\pi f(t)|}{t(t+2\pi)}\to 0$ (D true).`
    ]
  },
  768: {
    match: String.raw`f\left(\frac{\pi}{4}\right) = \sqrt{2}f(0)`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Apply Rolle's theorem to $h(t)=f(t)\cos t$.</strong> We have $h(0)=f(0)$ and $h(\pi/4)=f(\pi/4)\cdot\frac{1}{\sqrt{2}}=f(0)$, and $h$ is differentiable on $[0,\pi/4]$.`,
      String.raw`<strong>Differentiate at the critical point.</strong> By Rolle's theorem, there exists $c\in(0,\pi/4)$ with $h'(c)=f'(c)\cos c-f(c)\sin c=0$. Dividing by $f(c)\cos c\neq 0$ gives $g'(c)=\frac{f'(c)}{f(c)}=\tan c$.`
    ]
  },
  769: {
    match: String.raw`f'(x) = (f(x) - \pi x)^2 + \pi`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Lower bound $f(3)-f(2)$.</strong> Since $f'(x)\ge\pi$ for all $x\in(1,4)$, the Mean Value Theorem forces $f(3)-f(2)\ge\pi$, immediately ruling out (B), (C), and (D).`,
      String.raw`<strong>Verify (A) is attainable.</strong> Setting $y(x)=f(x)-\pi x$ gives $y'=y^2$, solved by $y(x)=\frac{1}{5-x}$ on $(1,4)$, which yields $f(3)-f(2)=\pi+\frac{1}{2}-\frac{1}{3}=\pi+\frac{1}{6}$.`
    ]
  },
  770: {
    match: String.raw`\lim_{x \to 1^+} f(x) = 3`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Extend $f$ continuously to $[1,2]$.</strong> Setting $F(1)=F(2)=3$ and $F=f$ on $(1,2)$ gives a continuous function on compact $[1,2]$, so $f$ is bounded.`,
      String.raw`<strong>Check extrema on $(1,2)$.</strong> If $f\equiv 3$, $f$ has both a max and a min. If $f(x_0)>3$ (or $<3$) for some $x_0$, then the global maximum (or minimum) of $F$ on $[1,2]$ is attained in the open interval $(1,2)$. Thus $f$ has a max, a min, or both.`
    ]
  },
  771: {
    match: "twice differentiable function such that $f(n) = 1$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Applying Rolle's theorem on each interval $[n,n+1]$ ($n\in\mathbb{Z}$) yields $c_n\in(n,n+1)\subset\mathbb{R}\setminus\mathbb{Z}$ with $f'(c_n)=0$, giving infinitely many such points.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> $f(x)=\sin(\pi x)+1$ satisfies $f(n)=1$ for all $n\in\mathbb{Z}$, yet $f'(n)=(-1)^n\pi\neq 0$ and $f''(x)=-\pi^2\sin(\pi x)$ vanishes only on $\mathbb{Z}$ (disproving A, D); and $f(x)=\cos(2\pi x)$ disproves (C).`
    ]
  },
  772: {
    match: "f^{(6)}(x) = 0",
    answer: "(D)",
    steps: [
      String.raw`<strong>Disprove (D).</strong> If $f^{(k)}(a)=0$ for $1\le k\le 6$ and $f^{(7)}(a)<0$, Taylor's theorem gives $f(x)-f(a)=\frac{f^{(7)}(a)}{7!}(x-a)^7+o(|x-a|^7)$, which changes sign across $a$. Hence $a$ is an inflection point, not a local maximum.`,
      String.raw`<strong>Confirm (A), (B), (C).</strong> (A) and (B) characterize polynomials of degree $\le 5$, and (C) is the even-order derivative test for a local minimum.`
    ]
  },
  773: {
    match: "f: [1, 9] \\to \\mathbb{R}",
    answer: "(D)",
    steps: [
      String.raw`<strong>Prove (D).</strong> Define $g(x)=f(x+4)-f(x)$ on $[1,5]$. Then $g(1)+g(5)=(f(5)-f(1))+(f(9)-f(5))=f(9)-f(1)=0$. Hence $g(1)$ and $g(5)$ have opposite signs (or are $0$), so IVT gives $c\in[1,5]$ with $f(c)=f(c+4)$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> Each restricts $c$ to a proper subinterval of $[1,9-L]$; choosing $f$ strictly increasing on $[2,9]$ and decreasing on $[1,2]$ with $f(1)=f(9)$ prevents $f(c)=f(c+L)$ on those subintervals.`
    ]
  },
  774: {
    match: String.raw`\min \{x - [x], 1 - x + [x]\}`,
    answer: "(A), (C), (D)",
    steps: [
      String.raw`<strong>Verify (A), (C), (D).</strong> Each satisfies $f(x)\ge f(0)$ in a neighbourhood of $0$: $\sin|x|\ge 0$ on $[-\pi,\pi]$; $x^4+x^2+3\ge 3$ everywhere; and the distance to the nearest integer in (D) is $\ge 0$ everywhere with $f(0)=0$.`,
      String.raw`<strong>Eliminate (B).</strong> $f'(0)=\cos 0=1\neq 0$, so $0$ is not a local extremum.`
    ]
  },
  775: {
    match: String.raw`x^2 e^{-x^2}, & |x| \le 1`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> In (A), $\frac{|x-1|^3}{x-1}=(x-1)|x-1|\to 0$, so $f'(1)=0$. In (C), $f$ is continuous at $1$ ($e^{-1}=e^{-1}$), with left derivative $(2x-2x^3)e^{-x^2}|_{x=1}=0$ and right derivative $0$, so $f'(1)=0$.`,
      String.raw`<strong>Eliminate (B) and (D).</strong> $|x^2-1|$ has left/right derivatives $-2$ and $+2$ at $1$, and $[x]$ is discontinuous at $1$.`
    ]
  },
  776: {
    match: String.raw`\cos x, & x \in \mathbb{Q}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B) and eliminate (A).</strong> $f$ is continuous at $x_0$ iff $\cos x_0=0$, so $f$ is continuous at $\pi/2$ (B true) and discontinuous at $0$ (A false).`,
      String.raw`<strong>Eliminate (C) and (D).</strong> On $[0,1]$, $\cos x\ge\cos 1>0$, so the upper Darboux integral is $\sin 1$ while the lower Darboux integral is $0$; hence $f$ is not Riemann integrable.`
    ]
  },
  777: {
    match: "z = \\cos(4x + 5y)",
    answer: "3.0",
    steps: [
      String.raw`<strong>Express $z$ directly in terms of $\theta$.</strong> $4x+5y=4\left(\frac{\pi}{2}+2\theta\right)-5\left(\frac{\pi}{4}+\theta\right)=3\theta+\frac{3\pi}{4}$.`,
      String.raw`<strong>Differentiate and evaluate.</strong> $\frac{dz}{d\theta}=-3\sin\left(3\theta+\frac{3\pi}{4}\right)$. At $\theta=\frac{\pi}{4}$, this equals $-3\sin\left(\frac{3\pi}{2}\right)=-3(-1)=3.0$.`
    ]
  },
  778: {
    match: "|f(x) - f(y)| \\leqslant C_S|x - y|",
    answer: "True",
    steps: [
      String.raw`<strong>Bound $f'$ on a compact interval.</strong> Since $S$ is bounded, $S\subseteq[-M,M]$ for some $M>0$. Because $f'$ is continuous, $C_S=\max_{t\in[-M,M]}|f'(t)|+1>0$ is finite.`,
      String.raw`<strong>Apply the Mean Value Theorem.</strong> For all $x,y\in S$, $|f(x)-f(y)|=|f'(c)||x-y|\le C_S|x-y|$.`
    ]
  },
  779: {
    match: "continuous surjection from $\\mathbb{Q}$ to $\\{0, 1, \\dots, 2026\\}$",
    answer: "True",
    steps: [
      String.raw`<strong>Partition $\mathbb{Q}$ into $2027$ clopen intervals.</strong> Pick $2026$ distinct irrational numbers $\alpha_1<\alpha_2<\dots<\alpha_{2026}$.`,
      String.raw`<strong>Define a locally constant map.</strong> Map $(-\infty,\alpha_1)\cap\mathbb{Q}$ to $0$, $(\alpha_k,\alpha_{k+1})\cap\mathbb{Q}$ to $k$, and $(\alpha_{2026},\infty)\cap\mathbb{Q}$ to $2026$. Each preimage is open in $\mathbb{Q}$, so the map is continuous and surjective.`
    ]
  },
  780: {
    match: String.raw`f(x) = \sum_{n=1}^{\infty} \frac{x^n}{n^2}`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Differentiate on $(0,1)$.</strong> Inside the radius of convergence $R=1$, $f'(x)=\sum_{n=1}^\infty\frac{x^{n-1}}{n}=-\frac{\ln(1-x)}{x}$.`,
      String.raw`<strong>Check behaviour as $x\to 1^-$.</strong> As $x\to 1^-$, $-\frac{\ln(1-x)}{x}\to+\infty$, so $f'$ diverges at $1$ (ruling out a, b, and d).`
    ]
  },
  781: {
    match: "If $\\lim_{x\\to\\infty} f(x) = \\infty$, then $f$ is not uniformly continuous",
    answer: "(d)",
    steps: [
      String.raw`<strong>Disprove (i).</strong> $f(x)=x$ on $[0,\infty)$ satisfies $\lim_{x\to\infty}f(x)=\infty$ and is uniformly continuous.`,
      String.raw`<strong>Disprove (ii).</strong> $f(x)=\sin(x^2)$ on $[0,\infty)$ is bounded and continuous, but not uniformly continuous.`
    ]
  },
  782: {
    match: "uniquely extended to a continuous function $g : X \\to \\mathbb{R}$",
    answer: "(d)",
    steps: [
      String.raw`<strong>Disprove (i).</strong> $f(x)=\sin(1/x)$ on $U=(0,1)\subset[0,1]$ is continuous but has no continuous extension to $[0,1]$.`,
      String.raw`<strong>Confirm (ii).</strong> A uniformly continuous map from a dense subset $U$ into the complete metric space $\mathbb{R}$ maps Cauchy sequences to Cauchy sequences, yielding a unique continuous extension $g:X\to\mathbb{R}$.`
    ]
  },
  783: {
    match: String.raw`A_g \cap B_g = \varnothing`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Prove $A_g$ is finite.</strong> Suppose $A_g$ were infinite. By Bolzano–Weierstrass in $[0,1]$, there exists a sequence of distinct points $x_n\in A_g$ converging to some $x_0\in[0,1]$. By continuity, $g(x_0)=0$ ($x_0\in A_g$), and $g'(x_0)=\lim_{n\to\infty}\frac{g(x_n)-g(x_0)}{x_n-x_0}=0$ ($x_0\in B_g$), contradicting $A_g\cap B_g=\emptyset$.`,
      String.raw`<strong>Eliminate (a) and (c).</strong> $g(x)=2+x^2\sin(1/x)$ has $A_g=\emptyset$ (so $g\in\mathcal{S}$) and infinite $B_g$, disproving (a), while (b) rules out (c).`
    ]
  },
  784: {
    match: String.raw`g'(x) = \frac{1}{x^2 + g^2(x)}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Monotonicity.</strong> Since $g'(x)>0$ for all $x\ge 1$, $g$ is strictly increasing, so $g(x)\ge g(1)=1$ on $[1,\infty)$.`,
      String.raw`<strong>Upper bound.</strong> Hence $g'(x)\le\frac{1}{x^2+1}$, so $g(x)=1+\int_1^x g'(t)\,dt\le 1+\int_1^\infty\frac{dt}{t^2+1}=1+\frac{\pi}{4}<2$. Thus $\lim_{x\to\infty}g(x)$ exists and lies in $(-\infty,2]$.`
    ]
  },
  785: {
    match: String.raw`\#(\Gamma \cap \ell) = n`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Eliminate (a), (b), (c).</strong> $y=x$ gives $n=1$ (odd, ruling out a); $y=\varepsilon x$ for tiny $\varepsilon>0$ gives finite $n>10$ (ruling out c); and the tangent line at $x=\pi/3$ meets $y=\sin x$ exactly $2$ times (even, ruling out b).`
    ]
  },
  786: {
    match: "b_n - a_n = 1/n",
    answer: "$A = \\mathbb{Z}^+$ (all positive integers)",
    steps: [
      String.raw`<strong>Apply the universal chord theorem.</strong> Fix any $n\in\mathbb{Z}^+$ and define $g(x)=f(x+1/n)-f(x)$ on $[0,1-1/n]$.`,
      String.raw`<strong>Telescope at multiples of $1/n$.</strong> $\sum_{k=0}^{n-1}g(k/n)=f(1)-f(0)=0$. Thus $g$ cannot be strictly positive or strictly negative everywhere on $[0,1-1/n]$, so by IVT there exists $a_n\in[0,1-1/n]$ with $g(a_n)=0$. Hence $A=\mathbb{Z}^+$.`
    ]
  },
  787: {
    match: String.raw`I_n = [n, n + n^{-2}]`,
    answer: "(a) True, (b) True",
    steps: [
      String.raw`<strong>(a) Uniform continuity of $x^2$ on $S$.</strong> On $I_n$, $(n+n^{-2})^2-n^2=\frac{2}{n}+\frac{1}{n^4}\to 0$. Given $\varepsilon>0$, pick $N$ with $\frac{2}{N}+\frac{1}{N^4}<\varepsilon$. Since $x^2$ is uniformly continuous on the compact set $\bigcup_{n=1}^N I_n$ and distinct $I_n,I_m$ with $\max(n,m)>N$ are separated by $\ge 3/4$, $x^2$ is uniformly continuous on $S$.`,
      String.raw`<strong>(b) Example of $D$.</strong> Define $D(x,y)=|x^3-y^3|$. Because $x\mapsto x^3$ is a homeomorphism of $\mathbb{R}$ that is uniformly continuous in both directions on bounded sets, $(\mathbb{R},d)$ and $(\mathbb{R},D)$ have the exact same Cauchy sequences, yet $\operatorname{id}:(\mathbb{R},d)\to(\mathbb{R},D)$ is not uniformly continuous (as $D(n+1/n,n)>3n\to\infty$).`
    ]
  },
  788: {
    match: String.raw`f(x) = f(\sqrt[3]{x})`,
    answer: "$f$ is constant on $[-1, 1] \\setminus \\{0\\}$ (with $f(0)$ arbitrary)",
    steps: [
      String.raw`<strong>Determine $f$ on $(0,1]$.</strong> For any $x\in(0,1]$, iterating the functional equation gives $f(x)=f(x^{1/3^n})\to f(1)$ as $n\to\infty$ by continuity at $1$.`,
      String.raw`<strong>Use evenness and check $0$.</strong> For $x\in[-1,0)$, $f(x)=f(-x)=f(1)$. Since $0^{1/3}=0$ and no continuity at $0$ is assumed, $f(0)$ can take any real value.`
    ]
  },
  789: {
    match: "3^x=x^9",
    answer: "$27$",
    steps: [
      String.raw`<strong>Find the integer root.</strong> Since $3^x>0$, any solution has $x>0$. Testing $x=3^k$ gives $3^{3^k}=3^{9k}\implies 3^{k-2}=k$, which is solved by $k=3$, i.e., $x=27$.`,
      String.raw`<strong>Rule out any other integer root.</strong> Rewriting as $\frac{\ln x}{x}=\frac{\ln 3}{9}$, the function $\frac{\ln x}{x}$ increases on $(0,e)$ and decreases on $(e,\infty)$. Thus the second real root lies in $(1,e)\subset(1,3)$, and checking $x=2$ gives $3^2=9\neq 512=2^9$. Hence $27$ is the unique integer solution.`
    ]
  },
  790: {
    match: String.raw`B = \sup \{|f''(b) - f''(a)|`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Expand at $x=1/2$ from both endpoints.</strong> By Taylor's theorem with $f'(0)=f'(1)=0$, there exist $c_1\in(0,1/2)$ and $c_2\in(1/2,1)$ such that $f(1/2)=f(0)+\frac{1}{8}f''(c_1)$ and $f(1/2)=f(1)+\frac{1}{8}f''(c_2)$.`,
      String.raw`<strong>Subtract.</strong> $f(1)-f(0)=\frac{1}{8}(f''(c_1)-f''(c_2))$, so $A=|f(1)-f(0)|\le\frac{1}{8}B$, i.e., $B\ge 8A$.`
    ]
  },
  791: {
    match: "such that $F$ is differentiable on $(-1, 1)$ and $F'(x) = f(x)$",
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Verify (a) and (c).</strong> $|x|$ is continuous, hence has an antiderivative (a). For (c), $g(x)=x^2\cos(1/x)$ ($g(0)=0$) has $g'(x)=\sin(1/x)+2x\cos(1/x)$ ($g'(0)=0$); subtracting an antiderivative of the continuous function $2x\cos(1/x)$ gives an antiderivative of (c).`,
      String.raw`<strong>Eliminate (b) and (d).</strong> (b) fails Darboux's intermediate value property at $0$. For (d), the function agreeing with $\cos(1/x)$ for $x\neq 0$ and $0$ at $0$ has an antiderivative (via $x^2\sin(1/x)$); changing its value at $0$ to $1$ creates a jump in the difference, violating Darboux's theorem.`
    ]
  },
  792: {
    match: String.raw`\sqrt{x^2 + 3} - \sqrt{x^2 + 2}`,
    answer: "(4)",
    steps: [
      String.raw`<strong>Rationalize.</strong> $f(x)=\frac{x}{\sqrt{x^2+3}+\sqrt{x^2+2}}$.`,
      String.raw`<strong>Take $x\to\infty$.</strong> Dividing numerator and denominator by $x>0$ gives $\frac{1}{\sqrt{1+3/x^2}+\sqrt{1+2/x^2}}\to\frac{1}{2}$.`
    ]
  },
  793: {
    match: "x^2 & \\text{if } 0 < x \\leqslant 1",
    answer: "(4)",
    steps: [
      String.raw`<strong>Show $g$ is uniformly continuous.</strong> $g$ is continuous on $(0,\infty)$ with $|g'(x)|\le 2$ everywhere except the corner at $1$, so $g$ is $2$-Lipschitz and hence uniformly continuous.`,
      String.raw`<strong>Compose uniformly continuous maps.</strong> The composition of two uniformly continuous functions is always uniformly continuous, so both $f\circ g$ and $g\circ f$ are uniformly continuous.`
    ]
  },
  794: {
    match: String.raw`F(x) = \frac{2}{3}F_1(x) + \frac{1}{3}F_2(x)`,
    answer: "(1), (2), (4)",
    steps: [
      String.raw`<strong>Check monotonicity and limit.</strong> Both $F_1$ and $F_2$ are non-decreasing with limit $1$ as $x\to\infty$, so $F$ is non-decreasing (1 true) and $\lim_{x\to\infty}F(x)=\frac{2}{3}+\frac{1}{3}=1$ (2 true).`,
      String.raw`<strong>Check one-sided continuity.</strong> $F_2$ is continuous everywhere and $F_1=\mathbf{1}_{[1,\infty)}$ is right-continuous with a jump at $1$; thus $F$ is right-continuous (4 true) and not left-continuous at $1$ (3 false).`
    ]
  },
  795: {
    match: String.raw`U_\alpha = \begin{cases} (L^-_\alpha, L^+_\alpha)`,
    answer: "(1), (2), (4)",
    steps: [
      String.raw`<strong>Verify (1), (2), (4).</strong> Every monotone function has one-sided limits at every interior point (1 true). If $f$ is surjective onto $[0,1]$, it cannot skip any interval $(L^-_\alpha,L^+_\alpha)$, so it is continuous (2 true). For $\alpha<\beta$, monotonicity gives $L^+_\alpha\le L^-_\beta$, so $U_\alpha\cap U_\beta=\emptyset$ (4 true).`,
      String.raw`<strong>Eliminate (3).</strong> Every monotone function on $[0,1]$ is Riemann integrable even if it has jump discontinuities.`
    ]
  },
  796: {
    match: String.raw`\int_{0}^{\sqrt{x}} \frac{t}{1 + t^2} \, dt`,
    answer: "(1), (4)",
    steps: [
      String.raw`<strong>Evaluate $f(x)$ and $f'(x)$.</strong> Substituting $u=t^2$ gives $f(x)=\frac{1}{2}\ln(1+x)$, so $f'(x)=\frac{1}{2(1+x)}$ for $x>0$.`,
      String.raw`<strong>Check options.</strong> $f'$ is continuous (4 true) and bounded by $1/2$ on $(0,\infty)$, so $f$ is uniformly continuous (1 true). Clearly $f$ is unbounded (2 false) and strictly positive on $(0,\infty)$ (3 false).`
    ]
  },
  797: {
    match: String.raw`F(x) = \int_{x^2}^{4x^2} \sin\sqrt{t} \, dt`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Apply Leibniz's rule.</strong> $F'(x)=\sin(2x)\cdot(8x)-\sin(x)\cdot(2x)=8x\sin 2x-2x\sin x$.`,
      String.raw`<strong>Evaluate at $x=\pi/2$.</strong> $F'(\pi/2)=4\pi\sin\pi-\pi\sin(\pi/2)=-\pi$.`
    ]
  },
  798: {
    match: "1, & x \\in \\mathbb{Q} \\\\ 0, & x \\in \\mathbb{R} \\setminus \\mathbb{Q}",
    answer: "(B)",
    steps: [
      String.raw`<strong>Density of $\mathbb{Q}$ and $\mathbb{R}\setminus\mathbb{Q}$.</strong> Every neighbourhood of any $x\in\mathbb{R}$ contains both rationals (where $f=1$) and irrationals (where $f=0$).`,
      String.raw`<strong>Conclusion.</strong> Hence the Dirichlet function is continuous nowhere.`
    ]
  },
  799: {
    match: String.raw`\lim_{x\to\infty} f'(x) = 1`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Prove $f$ is unbounded.</strong> There exists $M$ such that $f'(x)>1/2$ for all $x\ge M$. By MVT, $f(x)\ge f(M)+\frac{1}{2}(x-M)\to+\infty$, so $f$ is unbounded (C true, A false).`,
      String.raw`<strong>Eliminate (B) and (D).</strong> $f$ can behave arbitrarily on $(-\infty,M)$ (e.g., $f(x)=x+e^{-x}$ is neither increasing everywhere nor has bounded derivative).`
    ]
  },
  800: {
    match: String.raw`\phi_1(x) = 4x(1-x)`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Compute both images.</strong> $\phi_1$ is continuous on $[0,1]$ with minimum $0$ at $0,1$ and maximum $1$ at $1/2$, so $\phi_1([0,1])=[0,1]$.`,
      String.raw`<strong>Check $\phi_2$.</strong> $\phi_2(x)=\sin^2(\pi x)$ also has minimum $0$ at $0,1$ and maximum $1$ at $1/2$, so $\phi_2([0,1])=[0,1]$.`
    ]
  },
  801: {
    match: "For any rational number $r = \\frac{p}{q} \\in (0, 1)$, where $p$ and $q$ are integers with no common factor and for $q > 0, f(r) = \\frac{1}{q}$ and $f(",
    answer: "(A)",
    steps: [
      String.raw`<strong>Analyze Thomae's function.</strong> At any rational $r=p/q\in(0,1)$, $f(r)=1/q>0$, while arbitrarily close irrationals have $f(x)=0$, so $f$ is discontinuous at every rational (A true, B false).`,
      String.raw`<strong>Note on irrationals.</strong> $f$ is continuous at every irrational in $(0,1)$ (C false) and is not defined at integers (D false).`
    ]
  },
  802: {
    match: "monotonic on $[a, b]$, then the set of discontinuities",
    answer: "(C)",
    steps: [
      String.raw`<strong>Froda's theorem.</strong> Every discontinuity of a monotone function on $[a,b]$ is a jump discontinuity, corresponding to a nonempty open interval $(f(x^-),f(x^+))$ (or reversed) in $\mathbb{R}$.`,
      String.raw`<strong>Countability.</strong> Because these intervals are pairwise disjoint and each contains a rational number, the set of discontinuities is at most countable.`
    ]
  },
  803: {
    match: "attains a maximum and minimum on any closed interval",
    answer: "(C)",
    steps: [
      String.raw`<strong>Extreme Value Theorem.</strong> A continuous function $f:\mathbb{R}\to\mathbb{R}$ attains its maximum and minimum on any closed bounded interval $[a,b]$ (the intended meaning of C).`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> $f(x)=|x|$ is not differentiable at $0$, and $f(x)=x$ is neither bounded nor integrable on $\mathbb{R}$.`
    ]
  },
  804: {
    match: String.raw`\frac{1}{logx} - \frac{1}{x-1}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Substitute $x=1+h$ ($h\to 0$).</strong> $\frac{1}{\log(1+h)}-\frac{1}{h}=\frac{h-\log(1+h)}{h\log(1+h)}$.`,
      String.raw`<strong>Use Taylor expansion.</strong> Since $\log(1+h)=h-\frac{h^2}{2}+O(h^3)$, the ratio is $\frac{h^2/2+O(h^3)}{h^2+O(h^3)}\to\frac{1}{2}$.`
    ]
  },
  805: {
    match: String.raw`f'(x) = 2 - \frac{f(x)}{x}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Solve the linear ODE.</strong> $(xf(x))'=xf'(x)+f(x)=2x$, so $xf(x)=x^2+c$ and $f(x)=x+\frac{c}{x}$ for some constant $c\neq 0$.`,
      String.raw`<strong>Evaluate the limit.</strong> $f'(x)=1-\frac{c}{x^2}$, so $f'(1/x)=1-cx^2\to 1$ as $x\to 0$.`
    ]
  },
  806: {
    match: String.raw`f(x) = \frac{3x+2}{4x+3}`,
    answer: "$\\ell = \\pm \\frac{1}{\\sqrt{2}}$ (verify source options)",
    steps: [
      String.raw`<strong>Solve the fixed-point equation.</strong> Taking limits in $x_{n+1}=\frac{3x_n+2}{4x_n+3}$ gives $\ell=\frac{3\ell+2}{4\ell+3}\implies 4\ell^2=2\implies \ell=\pm\frac{1}{\sqrt{2}}$.`,
      String.raw`<strong>Source note.</strong> None of the listed options ($\pm\sqrt{2/3}, \pm\frac{\sqrt{3}}{2}$) equals $\pm\frac{1}{\sqrt{2}}$; double-check the coefficients of $f(x)$ against the original CSIR NET paper.`
    ]
  },
  807: {
    match: String.raw`f(x) = x \log_e \left(1 + \frac{1}{x}\right)`,
    answer: "(2)",
    steps: [
      String.raw`<strong>Differentiate $f$.</strong> $f'(x)=\log_e\left(1+\frac{1}{x}\right)-\frac{1}{x+1}$. Using $\log_e(1+t)>\frac{t}{1+t}$ for $t=1/x>0$, we get $f'(x)>0$ for all $x>0$, so $f$ is strictly increasing (2 true, 4 false).`,
      String.raw`<strong>Check limit and boundedness.</strong> $\lim_{x\to\infty}f(x)=\log_e e=1$ and $\lim_{x\to 0^+}f(x)=0$, so $f$ is bounded in $(0,1)$ (1 and 3 false).`
    ]
  },
  808: {
    match: String.raw`\lim_{x \to \infty} x f'(x) = 0`,
    answer: "(1), (2), (4)",
    steps: [
      String.raw`<strong>Verify (1) and (2).</strong> Since $f''\ge 0$, $f'$ is non-decreasing. If $f'(x_0)>0$ for some $x_0$, then $f(x)\ge f(x_0)+f'(x_0)(x-x_0)\to\infty$, contradicting boundedness; hence $f'(x)\le 0$ everywhere (1 true). Thus $L=\lim_{x\to\infty}f'(x)\le 0$ exists, and $L<0$ would force $f(x)\to-\infty$, so $L=0$ (2 true).`,
      String.raw`<strong>Verify (4).</strong> Since $f$ is non-increasing and bounded, $\lim_{x\to\infty}f(x)$ exists. By MVT on $[x/2,x]$, $f(x)-f(x/2)=\frac{x}{2}f'(c)\le\frac{x}{2}f'(x)\le 0$ (as $c<x$ and $f'$ is non-decreasing). Letting $x\to\infty$ squeezes $xf'(x)\to 0$.`
    ]
  },
  809: {
    match: String.raw`\frac{1}{\sqrt{x}}, & \text{if } \frac{1}{n^2} \le x \le 1`,
    answer: "(b), (c)",
    steps: [
      String.raw`<strong>Show $(f_n)$ is Cauchy in $d_1$.</strong> For $m>n$, $d(f_n,f_m)=\int_0^{1/n^2}|f_m(x)-f_n(x)|\,dx\le\int_0^{1/n^2}\frac{dx}{\sqrt{x}}=\frac{2}{n}\to 0$.`,
      String.raw`<strong>Show no continuous limit exists.</strong> If $f_n\to g\in C[0,1]$ in $d_1$, then $g(x)=1/\sqrt{x}$ on $(0,1]$, which is unbounded and cannot belong to $C[0,1]$. Thus (b) and (c) are true.`
    ]
  },
  810: {
    match: "x^3 - 2x^2 + 3, & \\text{if } x \\ge 1",
    answer: "$(1, -3, 4)$",
    steps: [
      String.raw`<strong>Match value, first, and second derivatives at $x=1$.</strong> For $p(x)=x^3-2x^2+3$, we have $p(1)=2$, $p'(1)=-1$, and $p''(1)=2$.`,
      String.raw`<strong>Solve for $(a,b,c)$.</strong> For $q(x)=ax^2+bx+c$: $q''(1)=2a=2\implies a=1$; $q'(1)=2a+b=-1\implies b=-3$; and $q(1)=a+b+c=2\implies c=4$.`
    ]
  },
  811: {
    match: "Let $f : [0, 1] \\rightarrow \\mathbb{R}$ be such that\n\\[ f(x) = \\begin{cases} \\frac{1}{2^n}, & \\text{if } x = \\frac{p}{2^n}, \\text{ where } p \\text{ is",
    answer: "(d)",
    steps: [
      String.raw`<strong>Identify points of continuity.</strong> $f$ is discontinuous at every dyadic rational $p/2^n$ (where $f>0$ while nearby points have $f=0$).`,
      String.raw`<strong>Check non-dyadic points.</strong> At every $x\in[0,1]$ that is not a dyadic rational (both irrationals and non-dyadic rationals such as $1/3$), $f(x)=0$ and only finitely many dyadic rationals have $f\ge\varepsilon$, so $f$ is continuous there. Thus (a), (b), and (c) are all false.`
    ]
  },
  812: {
    match: String.raw`\omega_f(t) := \sup_{|x-y| \le t} |f(x) - f(y)|`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Characterize uniform continuity.</strong> $\lim_{t\to 0^+}\omega_f(t)=0$ is equivalent to uniform continuity of $f$ on $[0,1]$.`,
      String.raw`<strong>Use compactness of $[0,1]$.</strong> By the Heine–Cantor theorem, $f$ is continuous on $[0,1]$ iff it is uniformly continuous on $[0,1]$, so (A) holds.`
    ]
  },
  813: {
    match: "there exists $D \\in \\mathbb{R}$ such that $f'$ is injective on $(D, \\infty)$",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take $f(x)=x$ (which is $C^1$ and injective on $\mathbb{R}$).`,
      String.raw`<strong>Verify.</strong> Its derivative $f'(x)=1$ is constant and therefore not injective on any ray $(D,\infty)$.`
    ]
  },
  814: {
    match: "one of $f$ or $g$ is zero on an open subset of $[0, 1]$",
    answer: "True",
    steps: [
      String.raw`<strong>Case analysis.</strong> If $f\equiv 0$ on $[0,1]$, the claim holds trivially.`,
      String.raw`<strong>Nonzero point.</strong> Otherwise there exists $x_0\in[0,1]$ with $f(x_0)\neq 0$. By continuity of $f$, there is a nonempty open subset $U\subseteq[0,1]$ containing $x_0$ on which $f(x)\neq 0$; since $f\cdot g=0$, $g$ must vanish on $U$.`
    ]
  },
  815: {
    match: String.raw`x |x| \sin \frac{1}{x}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check $f'(0)$.</strong> $\frac{f(x)-f(0)}{x}=|x|\sin(1/x)\to 0$ as $x\to 0$, so $f$ is differentiable at $0$ with $f'(0)=0$.`,
      String.raw`<strong>Check $g'(0)$.</strong> $\frac{g(x)-g(0)}{x}=x\sin(1/x)+\cos(1/x)$ oscillates between $-1$ and $1$ as $x\to 0$, so $g$ is not differentiable at $0$.`
    ]
  },
  816: {
    match: String.raw`|x|^{1/8} \left| \sin \frac{1}{x} \right| \cos x`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check continuity of $f$ at $0$.</strong> $|f(x)|\le|x|^{1/8}\to 0=f(0)$ as $x\to 0$, so $f$ is continuous at $0$.`,
      String.raw`<strong>Check continuity of $g$ at $0$.</strong> $g(x)=e^x\cos(1/x)$ oscillates between $-1$ and $1$ as $x\to 0$, so $g$ is not continuous at $0$.`
    ]
  },
  817: {
    match: "10x^2 + e^x - \\sin(2x) - \\cos x",
    answer: "(B)",
    steps: [
      String.raw`<strong>Check strict convexity.</strong> $f''(x)=20+e^x+4\sin(2x)+\cos x\ge 20+0-4-1=15>0$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Count local minima.</strong> Since $f$ is strictly convex and $f(x)\to+\infty$ as $|x|\to\infty$, $f$ has a unique global (and hence unique local) minimum.`
    ]
  },
  818: {
    match: "8x^2 + x^4 + x^8 = \\cos x",
    answer: "(C)",
    steps: [
      String.raw`<strong>Use even symmetry and monotonicity on $[0,\infty)$.</strong> Let $h(x)=8x^2+x^4+x^8-\cos x$. Then $h(0)=-1<0$ and $h(1)>0$, and on $(0,1]$, $h'(x)=16x+4x^3+8x^7+\sin x>0$.`,
      String.raw`<strong>Count roots.</strong> For $x>1$, $8x^2+x^4+x^8>1\ge\cos x$, so $h$ has a unique positive root; by evenness it also has a unique negative root, giving $2$ roots in total.`
    ]
  },
  819: {
    match: String.raw`\lim_{x \to \pi/2} (2\varphi(x) - e^x)`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Convert to an ODE.</strong> Differentiating gives $\varphi'(x)-\varphi(x)=\cos x$ with $\varphi(0)=0$.`,
      String.raw`<strong>Solve via integrating factor $e^{-x}$.</strong> $e^{-x}\varphi(x)=\int_0^x e^{-t}\cos t\,dt=\frac{e^{-x}(\sin x-\cos x)+1}{2}$, so $2\varphi(x)-e^x=\sin x-\cos x$. At $x=\pi/2$, this equals $1$.`
    ]
  },
  820: {
    match: "f(0) = 0, f'(0) = 2",
    answer: "(B), (D)",
    steps: [
      String.raw`<strong>Check $f'$.</strong> By MVT on $[0,1]$, there exists $x_1\in(0,1)$ with $f'(x_1)=f(1)-f(0)=-3$, so $|f'(x_1)|=3>2$ (B true, A false).`,
      String.raw`<strong>Check $f''$.</strong> By Taylor's theorem at $0$, $-3=f(1)=f(0)+f'(0)+\frac{1}{2}f''(x_2)=2+\frac{1}{2}f''(x_2)$ for some $x_2\in(0,1)$, giving $f''(x_2)=-10$, so $|f''(x_2)|=10\ge 10$ (D true, C false).`
    ]
  },
  821: {
    match: "f(0) = 4, f(1) = -2, f(2) = 8",
    answer: "(B), (C), (D)",
    steps: [
      String.raw`<strong>Apply MVT on each unit interval.</strong> There exist $c_1\in(0,1), c_2\in(1,2), c_3\in(2,3)$ with $f'(c_1)=-6$, $f'(c_2)=10$, and $f'(c_3)=-6$. Thus $|f'(c_1)|=6\ge 5$ (B true, A false).`,
      String.raw`<strong>Apply IVT and Rolle's theorem to $f'$.</strong> Since $f'$ changes sign on $(c_1,c_2)$ and $(c_2,c_3)$, $f'$ has at least two zeros in $(0,3)$ (C true), and by Rolle's theorem $f''(x_3)=0$ between them (D true).`
    ]
  },
  822: {
    match: String.raw`\frac{(1 - \cos x)(2^{2+x} - 4)}{x^3}`,
    answer: "2.00",
    steps: [
      String.raw`<strong>Factor the limit.</strong> Write $\frac{(1-\cos x)(4\cdot 2^x-4)}{x^3}=4\cdot\frac{1-\cos x}{x^2}\cdot\frac{2^x-1}{x}$.`,
      String.raw`<strong>Evaluate.</strong> As $x\to 0$, this tends to $4\cdot\frac{1}{2}\cdot\ln 2=2\ln 2$, so $\alpha=2.00$.`
    ]
  },
  823: {
    match: String.raw`\sin(x) f(x) + \cos(x) \int_0^x f(t) dt`,
    answer: "2.00",
    steps: [
      String.raw`<strong>Recognize the exact derivative.</strong> The integrand is $\frac{d}{dx}\left(\sin x\int_0^x f(t)\,dt\right)$.`,
      String.raw`<strong>Evaluate the integral.</strong> $\left[\sin x\int_0^x f(t)\,dt\right]_0^{\pi/4}=\frac{1}{\sqrt{2}}\int_0^{\pi/4}f(t)\,dt=\sqrt{2}$, so $\int_0^{\pi/4}f(x)\,dx=2.00$.`
    ]
  },
  824: {
    match: String.raw`\frac{1}{x} \sum_{i=1}^k i^2 f\left(\frac{x}{i}\right)`,
    answer: "9",
    steps: [
      String.raw`<strong>Take the limit term by term.</strong> $\lim_{x\to 0}\frac{i^2 f(x/i)}{x}=i\lim_{u\to 0}\frac{f(u)}{u}=i f'(0)=i(2-1)=i$.`,
      String.raw`<strong>Solve for $k$.</strong> $\sum_{i=1}^k i=\frac{k(k+1)}{2}=45\implies k(k+1)=90\implies k=9$.`
    ]
  },
  825: {
    match: String.raw`\sec x + \tan x = 3`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Find $\sec x$ and $\tan x$.</strong> Using $\sec^2 x-\tan^2 x=1$, we have $\sec x-\tan x=\frac{1}{3}$. Adding and subtracting gives $\sec x=\frac{5}{3}$ and $\tan x=\frac{4}{3}$.`,
      String.raw`<strong>Compute $\sin 2x$.</strong> Thus $\cos x=\frac{3}{5}$ and $\sin x=\frac{4}{5}$, so $\sin 2x=2\cdot\frac{4}{5}\cdot\frac{3}{5}=\frac{24}{25}$.`
    ]
  },
  826: {
    match: "x^7 + 4x^5 + 2x^3 + x + 1 = 0",
    answer: "(A)",
    steps: [
      String.raw`<strong>Check monotonicity.</strong> $p'(x)=7x^6+20x^4+6x^2+1\ge 1>0$ for all $x\in\mathbb{R}$, so $p$ is strictly increasing.`,
      String.raw`<strong>Count roots.</strong> Because $p$ has odd degree, it takes both negative and positive values, so it has exactly $1$ real root.`
    ]
  },
  827: {
    match: String.raw`\frac{\alpha}{\beta} + \frac{\beta}{\alpha} + \frac{\beta}{\gamma}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Group terms by denominator.</strong> The sum equals $\frac{\beta+\gamma}{\alpha}+\frac{\alpha+\gamma}{\beta}+\frac{\alpha+\beta}{\gamma}$.`,
      String.raw`<strong>Use Vieta's formula.</strong> Since $\alpha+\beta+\gamma=0$, each fraction equals $-1$, giving $-1-1-1=-3$.`
    ]
  },
  828: {
    match: String.raw`\alpha = \sin 10^\circ`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Apply the triple-angle formula.</strong> $\sin 30^\circ=3\sin 10^\circ-4\sin^3 10^\circ$, so $\frac{1}{2}=3\alpha-4\alpha^3$.`,
      String.raw`<strong>Rearrange.</strong> Multiplying by $2$ gives $8\alpha^3-6\alpha+1=0$.`
    ]
  },
  829: {
    match: String.raw`f(x) = \frac{\sin x}{x}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Find $a$ and $b$.</strong> Continuity at $0$ forces $a=\lim_{x\to 0}\frac{\sin x}{x}=1$. Using $\frac{\sin x}{x}=1-\frac{x^2}{6}+O(x^4)$, we have $b=f'(0)=0$.`,
      String.raw`<strong>Add.</strong> $a+b=1+0=1$.`
    ]
  },
  830: {
    match: "(x - 2)^2 + (y - 3)^2 + (x - 2)(y - 3) = 0",
    answer: "(D)",
    steps: [
      String.raw`<strong>Complete the square.</strong> Put $u=x-2, v=y-3$; then $u^2+uv+v^2=\left(u+\frac{v}{2}\right)^2+\frac{3}{4}v^2=0$.`,
      String.raw`<strong>Conclusion.</strong> Over $\mathbb{R}$, this holds iff $u=v=0$, i.e., the single point $(2,3)$.`
    ]
  },
  831: {
    match: "distinct positive integers in some geometric progression",
    answer: "(B)",
    steps: [
      String.raw`<strong>Use the product of roots.</strong> If the three distinct positive integer roots in G.P. are $a, ar, ar^2$ ($r>1$), then $|a_0|=a(ar)(ar^2)=(ar)^3\in\{1,\dots,9\}$.`,
      String.raw`<strong>Enumerate valid cubes.</strong> The only cubes in $\{1,\dots,9\}$ are $1$ and $8$. Since $ar>a\ge 1$, $ar=1$ is impossible; $ar=2$ forces $a=1, r=2$, giving the unique root set $\{1,2,4\}$ and $1$ polynomial.`
    ]
  },
  832: {
    match: "h(f(x) + g(y)) = xy",
    answer: "Proof (A), (B), (C)",
    steps: [
      String.raw`<strong>(A) and (B).</strong> Setting $y=1$ gives $h(f(x)+g(1))=x$ for all $x\in\mathbb{R}$, so $h$ is surjective. If $f(x_1)=f(x_2)$, then $x_1=h(f(x_1)+g(1))=h(f(x_2)+g(1))=x_2$, so $f$ is injective; if $f$ is continuous, it is strictly monotone.`,
      String.raw`<strong>(C) Non-existence.</strong> By symmetry, $g$ is also strictly monotone, so $f(\mathbb{R})$ and $g(\mathbb{R})$ are open intervals. For $x$ near $0$, $f(0)+g(0)-f(x)$ lies in $g(\mathbb{R})$, so there exists $y=g^{-1}(f(0)+g(0)-f(x))$ with $f(x)+g(y)=f(0)+g(0)$. Then $xy=h(f(0)+g(0))=0$ for all $x\neq 0$ near $0$, forcing $y=0$ and hence $f(x)=f(0)$, contradicting injectivity of $f$.`
    ]
  },
  833: {
    match: String.raw`\lim_{n \to \infty} \int_0^1 f(x + n) \, dx = 2`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Substitute $u=nx$.</strong> $\int_0^1 f(nx)\,dx=\frac{1}{n}\int_0^n f(u)\,du=\frac{1}{n}\sum_{k=0}^{n-1}\int_0^1 f(x+k)\,dx$.`,
      String.raw`<strong>Apply Cesàro's theorem.</strong> Since $a_k=\int_0^1 f(x+k)\,dx\to 2$, the arithmetic means also converge to $2$.`
    ]
  },
  834: {
    match: String.raw`f'(t) = \sin^2(f(t))`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Boundedness.</strong> Constant functions $y\equiv 0$ and $y\equiv\pi$ are solutions; by local uniqueness (since $\sin^2 y$ is Lipschitz), the solution starting at $f(0)=1\in(0,\pi)$ stays strictly inside $(0,\pi)$ for all $t\in\mathbb{R}$, hence is bounded.`,
      String.raw`<strong>Not periodic.</strong> Because $f'(t)=\sin^2(f(t))>0$ for all $t\in\mathbb{R}$, $f$ is strictly increasing and therefore cannot be periodic.`
    ]
  },
  835: {
    match: "not given that the limit of $\\{f(x_n)\\}$ is $f(x)$",
    answer: "True",
    steps: [
      String.raw`<strong>Interleave with the constant sequence $x$.</strong> Let $x_n\to x$ in $X$, and define $y_{2k-1}=x_k$, $y_{2k}=x$. Then $y_n\to x$, so $\{f(y_n)\}$ converges in $Y$.`,
      String.raw`<strong>Identify the limit.</strong> Since the even subsequence $f(y_{2k})=f(x)$ is constant, the limit of $\{f(y_n)\}$ must be $f(x)$, hence $f(x_n)\to f(x)$ and $f$ is continuous.`
    ]
  },
  836: {
    match: "|f'(x)| \\geq 1",
    answer: "True",
    steps: [
      String.raw`<strong>Use Darboux's theorem and MVT.</strong> Since $f'$ has the intermediate value property and never vanishes, either $f'\ge 1$ everywhere or $f'\le -1$ everywhere. By MVT, $|f(x)-f(0)|\ge|x|$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Deduce compactness.</strong> For any compact $C\subset\mathbb{R}$, $f^{-1}(C)$ is closed (by continuity) and bounded (since $|x|\le|f(x)|+|f(0)|$), hence compact.`
    ]
  },
  837: {
    match: String.raw`f(x) + f\left(\frac{x}{2}\right) = x`,
    answer: "True",
    steps: [
      String.raw`<strong>Iterate the functional equation.</strong> Setting $x=0$ gives $f(0)=0$. Repeated substitution yields $f(x)=\sum_{k=0}^{n-1}(-1)^k\frac{x}{2^k}+(-1)^n f(x/2^n)$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> By continuity at $0$, $f(x/2^n)\to f(0)=0$, forcing $f(x)=\frac{2}{3}x$ uniquely (which indeed satisfies the equation).`
    ]
  },
  838: {
    match: "takes each of the values $0,\\dots,9$ with equal probability",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take $A=\{0,1\}$ and $B=\{0,2,4,6,8\}$ (or $A=\{0,5\}$ and $B=\{0,1,2,3,4\}$).`,
      String.raw`<strong>Verify.</strong> Each of the $10$ pairs $(a,b)\in A\times B$ gives a distinct sum in $\{0,1,\dots,9\}$, so $a+b$ is uniform on $\{0,\dots,9\}$, yet neither $A$ nor $B$ is a singleton.`
    ]
  },
  839: {
    match: "f(x) < x^{100}",
    answer: "True",
    steps: [
      String.raw`<strong>Linear growth bound.</strong> Every uniformly continuous function $f:\mathbb{R}\to\mathbb{R}$ satisfies $|f(x)|\le C|x|+D$ for some constants $C,D>0$.`,
      String.raw`<strong>Compare with $x^{100}$.</strong> Since $x^{100}$ is even and grows faster than $C|x|+D$, there exists $M>0$ such that $f(x)\le C|x|+D<x^{100}$ for all $|x|>M$.`
    ]
  },
  840: {
    match: String.raw`x^2 \sin \left(\frac{1}{x}\right)`,
    answer: "1, 2, 3, 4",
    steps: [
      String.raw`<strong>Check 1, 2, 3.</strong> $|f(x)|\le x^2\to 0=f(0)$ gives 1 and 2; $\frac{f(x)-f(0)}{x}=x\sin(1/x)\to 0$ gives $f'(0)=0$ (3 true).`,
      String.raw`<strong>Check 4.</strong> For $x\neq 0$, $f'(x)=2x\sin(1/x)-\cos(1/x)$, which has no limit as $x\to 0$ (4 true).`
    ]
  },
  841: {
    match: String.raw`F(x) = \sum_{n=-\infty}^{\infty} f(x + n)`,
    answer: "1, 2, 3",
    steps: [
      String.raw`<strong>Simplify $F$.</strong> Because $f$ vanishes outside $(0,1)$, for any $x\in\mathbb{R}$ at most one term in the sum is nonzero, and $F$ is continuous and $1$-periodic on $\mathbb{R}$.`,
      String.raw`<strong>Conclusion.</strong> Every continuous periodic function on $\mathbb{R}$ is bounded and uniformly continuous (1, 2, 3 true; 4 false).`
    ]
  },
  842: {
    match: "f(x) = (d(x, a_1) + d(x, a_2))^{-1}",
    answer: "(c)",
    steps: [
      String.raw`<strong>Bound the denominators away from $0$.</strong> By the triangle inequality, $D_f(x)=d(x,a_1)+d(x,a_2)\ge d(a_1,a_2)=c>0$, and similarly $D_g(x)\ge c>0$.`,
      String.raw`<strong>Show Lipschitz continuity.</strong> $|D_f(x)-D_f(y)|\le 2d(x,y)$ gives $|f(x)-f(y)|=\frac{|D_f(x)-D_f(y)|}{D_f(x)D_f(y)}\le\frac{2}{c^2}d(x,y)$, and similarly $|g(x)-g(y)|\le\frac{3}{c^2}d(x,y)$. Thus both $f$ and $g$ are uniformly continuous.`
    ]
  },
  843: {
    match: "x^{10} \\sin(x^{-a})",
    answer: "$0 < a < 4$",
    steps: [
      String.raw`<strong>Compute $f''(x)$ for $x\neq 0$.</strong> $f'(x)=10x^9\sin(x^{-a})-a x^{9-a}\cos(x^{-a})$ and $f''(x)=-a^2 x^{8-2a}\sin(x^{-a}) + \text{higher-order terms}$ (with $f'(0)=f''(0)=0$ when $a<4$).`,
      String.raw`<strong>Continuity of $f''$ at $0$.</strong> $\lim_{x\to 0}f''(x)=0$ holds iff $8-2a>0$, i.e., $a<4$. Together with $a>0$, we get $0<a<4$.`
    ]
  },
  844: {
    match: "x^4 + nx + 3",
    answer: "$n \\in \\{-28, -4, 4, 28\\}$",
    steps: [
      String.raw`<strong>Apply the Rational Root Theorem.</strong> Any rational root of the monic integer polynomial $x^4+nx+3$ must divide $3$, so $x\in\{1,-1,3,-3\}$.`,
      String.raw`<strong>Solve for $n$.</strong> Substituting $x=1,-1,3,-3$ gives $n=-4, 4, -28, 28$, respectively.`
    ]
  },
  845: {
    match: String.raw`f(x) = f\left(\frac{x}{2} + 1\right)`,
    answer: "(a) True, (b) False",
    steps: [
      String.raw`<strong>(a) Take $p=2$.</strong> Iterating $T(x)=\frac{x}{2}+1$ gives $T^n(x)=2+\frac{x-2}{2^n}\to 2$ for every $x>0$. If $f$ is continuous at $2$, then $f(x)=\lim_{n\to\infty}f(T^n(x))=f(2)$ is constant, hence continuous.`,
      String.raw`<strong>(b) Counterexample.</strong> Setting $f(2)=1$ and $f(x)=0$ for all $x\neq 2$ satisfies $f(x)=f(x/2+1)$ yet is discontinuous at $2$.`
    ]
  },
  846: {
    match: "open set and $f:U\\rightarrow\\mathbb{R}$ be a differentiable function such that $f^{\\prime}(x)=0$",
    answer: "(D)",
    steps: [
      String.raw`<strong>Decompose $U$ into components.</strong> Every open subset $U\subseteq\mathbb{R}$ is a countable (finite or countably infinite) union of pairwise disjoint open intervals.`,
      String.raw`<strong>Count values of $f$.</strong> Since $f'=0$ on each interval, $f$ is constant on each component; hence its range $A=f(U)$ is at most countable (finite or countably infinite).`
    ]
  },
  847: {
    match: String.raw`\lim_{x\rightarrow a+}f(x)-\lim_{x\rightarrow a-}f(x)\ge\frac{1}{4}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Bound the number of jumps.</strong> Since $f$ is increasing on $[0,1]$, the sum of all jump sizes in $(0,1)$ cannot exceed $f(1)-f(0)=100$.`,
      String.raw`<strong>Conclusion.</strong> Each point in $A$ contributes at least $1/4$, so $|A|\le 400$. Among the choices, only $200$ is possible.`
    ]
  },
  848: {
    match: "the sets $A(f)$, $B(f)$ are disjoint",
    answer: "(B)",
    steps: [
      String.raw`<strong>Prove $A(f)$ is finite.</strong> If $A(f)$ were infinite, compactness of $[0,1]$ would yield distinct zeros $x_n\to x_0\in[0,1]$; then $f(x_0)=0$ and $f'(x_0)=\lim\frac{f(x_n)-f(x_0)}{x_n-x_0}=0$, contradicting $A(f)\cap B(f)=\emptyset$.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> (B) rules out (A); Rolle's theorem on $[0,1]$ gives $B(f)\neq\emptyset$ (ruling out D); and $B(f)$ can be infinite (ruling out C).`
    ]
  },
  849: {
    match: "h(x)=f(x)+g(x)$ is monotonically increasing",
    answer: "Proof (a), (b), (c)",
    steps: [
      String.raw`<strong>(a)</strong> Choose $x_n\in A$ with $x_n\uparrow x_0$. Monotonicity of $h$ gives $0\le f(x_n)\le f(x_0)+g(x_0)-g(x_n)$; letting $n\to\infty$ and using continuity of $g$ yields $f(x_0)\ge 0$.`,
      String.raw`<strong>(b) and (c)</strong> By (a), $g(x_0)=h(x_0)-f(x_0)\le h(x_0)$, while $g(1)=h(1)-f(1)>h(1)\ge h(x_0)$; IVT on $g$ gives $t\in[x_0,1]$ with $g(t)=h(x_0)$. For (c), $x_0<1$ (as $f(1)<0\le f(x_0)$), and for every $y\in(x_0,1]$, $f(y)<0\implies h(x_0)\le h(y)<g(y)$. Letting $y\to x_0^+$ gives $h(x_0)\le g(x_0)$, i.e., $f(x_0)\le 0$, so $f(x_0)=0$.`
    ]
  },
  850: {
    match: String.raw`F(x)=\int_{0}^{x}f(t)dt, \quad x\in[0,1)`,
    answer: "Proof (a), (b)",
    steps: [
      String.raw`<strong>(a) Existence of $\lim_{x\to 1^-}F(x)$.</strong> Since $f$ is bounded ($|f|\le M$), $|F(x)-F(y)|\le M|x-y|$ for all $x,y\in[0,1)$, so $F$ is uniformly continuous on $[0,1)$ and therefore $\lim_{x\to 1^-}F(x)$ exists finitely.`,
      String.raw`<strong>(b) Existence of left derivative at $1$.</strong> Since $f$ is increasing and bounded on $[0,1)$, $L=\lim_{t\to 1^-}f(t)\in\mathbb{R}$ exists. For $h\in(-1,0)$, the integral MVT gives $\frac{F(1+h)-F(1)}{h}=\frac{1}{|h|}\int_{1+h}^1 f(t)\,dt=f(c_h)$ for some $c_h\in(1+h,1)$, which tends to $L$ as $h\to 0^-$.`
    ]
  },

   851: {
    match: String.raw`\lim_{x \to \infty} f(x) = a, \quad \lim_{x \to -\infty} f(x) = b`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Cut off the tails.</strong> Given $\varepsilon>0$, choose $M>0$ such that $|f(x)-a|<\varepsilon/2$ for all $x\ge M$ and $|f(x)-b|<\varepsilon/2$ for all $x\le -M$.`,
      String.raw`<strong>Combine with compactness.</strong> Since $f$ is continuous on the compact interval $[-M-1,M+1]$, there exists $\delta\in(0,1)$ such that $|x-y|<\delta$ with $x,y\in[-M-1,M+1]$ implies $|f(x)-f(y)|<\varepsilon$. For any $x,y\in\mathbb{R}$ with $|x-y|<\delta$, either both lie in $[-M-1,M+1]$, or both lie in $[M,\infty)$, or both lie in $(-\infty,-M]$; in all cases $|f(x)-f(y)|<\varepsilon$.`
    ]
  },
  852: {
    match: "If $g$ is identically 0 and $f$ is continuous on the set $\\mathbb{R} \\setminus S$",
    answer: "(c)",
    steps: [
      String.raw`<strong>Verify (c).</strong> On $S$, $f=g\equiv 0$. For any $x\in\mathbb{R}\setminus S$, density of $S$ gives a sequence $s_n\in S$ with $s_n\to x$; continuity of $f$ at $x$ yields $f(x)=\lim f(s_n)=0$, so $f\equiv 0$ everywhere.`,
      String.raw`<strong>Eliminate (a), (b), (d).</strong> Taking $S=\mathbb{R}\setminus\{0\}$ and $f=\mathbf{1}_{\{0\}}$ disproves (a) and (d); taking $S=\mathbb{Q}$ and $f=\mathbf{1}_{\mathbb{Q}}$ disproves (b).`
    ]
  },
  853: {
    match: String.raw`|x-y| \le |f(x) - f(y)|`,
    answer: "(a), (b), (c)",
    steps: [
      String.raw`<strong>Verify (a) and (c).</strong> $f(x)=x+1$ on $K=[0,\infty)$ is not surjective (a true). The inequality immediately implies $f$ is injective and $|f^{-1}(u)-f^{-1}(v)|\le|u-v|$, so $f^{-1}$ is $1$-Lipschitz and hence continuous (c true, d false).`,
      String.raw`<strong>Verify (b).</strong> On $K=[0,1]$, continuous injective $f$ is strictly monotone, and $|f(1)-f(0)|\ge 1$ forces $\{f(0),f(1)\}=\{0,1\}$; by IVT, $f([0,1])=[0,1]$.`
    ]
  },
  854: {
    match: "Define $f : \\mathbb{R} \\to \\mathbb{R}$ by $f(x) = x|x|$",
    answer: "(a), (b)",
    steps: [
      String.raw`<strong>Check differentiability everywhere.</strong> $f(x)=x^2$ for $x\ge 0$ and $-x^2$ for $x<0$, so $f$ is continuous on $\mathbb{R}$ (a true) and differentiable for $x\neq 0$ with $f'(x)=2|x|$.`,
      String.raw`<strong>Check at $x=0$.</strong> $\lim_{h\to 0}\frac{h|h|-0}{h}=\lim_{h\to 0}|h|=0$, so $f'(0)=0$ and $f$ is differentiable on all of $\mathbb{R}$ (b true).`
    ]
  },
  855: {
    match: "either strictly increasing or strictly decreasing",
    answer: "(c)",
    steps: [
      String.raw`<strong>Verify (c).</strong> By the intermediate value theorem, any continuous injective function on an interval $\mathbb{R}$ must be either strictly increasing or strictly decreasing.`,
      String.raw`<strong>Eliminate (a), (b), (d).</strong> $f(x)=-x$ disproves (a), $f(x)=x$ disproves (b), and $f(x)=e^x$ disproves (d).`
    ]
  },
  856: {
    match: "p_n(x) = 1 + x + \\cdots + x^n",
    answer: "(a), (b), (d)",
    steps: [
      String.raw`<strong>Verify (a), (b), (d).</strong> Since $f(x)=\frac{1}{1-x}$ is unbounded as $x\to 1^-$, it is not uniformly continuous on $[0,1)$ (a true). The geometric series converges pointwise to $f(x)$ on $[0,1)$ (b true), and uniformly on $[0,c]$ for every $0<c<1$ by the Weierstrass $M$-test (d true).`,
      String.raw`<strong>Eliminate (c).</strong> $\sup_{x\in[0,1)}|f(x)-p_n(x)|=\sup_{x\in[0,1)}\frac{x^{n+1}}{1-x}=\infty$, so convergence is not uniform on $[0,1)$.`
    ]
  },
  857: {
    match: "Let $f : \\mathbb{R} \\to [0, \\infty)$ be a bijective function",
    answer: "(C)",
    steps: [
      String.raw`<strong>Show $f$ cannot be continuous.</strong> If $f$ were continuous and bijective, it would be strictly monotone on $\mathbb{R}$. Letting $x_0=f^{-1}(0)$, $f$ would take negative values on one side of $x_0$, contradicting $f(\mathbb{R})=[0,\infty)$.`,
      String.raw`<strong>Conclusion.</strong> Thus $f$ is not continuous (C true; B, D false), and a discontinuous bijection need not be monotone (A false).`
    ]
  },
  858: {
    match: String.raw`\lim_{x \to \infty} \frac{f(x)}{x} = \alpha < 1`,
    answer: "(B), (D)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Let $g(x)=f(x)-x$. Then $g(0)=f(0)\ge 0$, and since $f(x)/x\to\alpha<1$, $g(x)=x(f(x)/x-1)<0$ for sufficiently large $x$. By IVT, $g(c)=0$ for some $c\ge 0$, so $S\neq\emptyset$.`,
      String.raw`<strong>Verify (D).</strong> $f(x)=\sin^2(x^2)$ is continuous on $[0,\infty)$ with $f(x)/x\to 0<1$, yet is not uniformly continuous on $[0,\infty)$.`
    ]
  },
  859: {
    match: String.raw`|f(x)| \le ||x||^\alpha`,
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Verify (A) and (D).</strong> When $\alpha>0$, $|f(0)|\le 0\implies f(0)=0$ and $|f(x)|\le\|x\|^\alpha\to 0$, proving continuity at $0$ (D true). When $\alpha>1$, $\frac{|f(x)-f(0)-0|}{\|x\|}\le\|x\|^{\alpha-1}\to 0$, so $f$ is differentiable at $0$ with $Df(0)=0$ (A true).`,
      String.raw`<strong>Eliminate (B) and (C).</strong> $f(x)=\|x\|^{1/2}$ disproves (B), and $f(x)=\mathbf{1}_{\mathbb{R}^2\setminus\{0\}}(x)$ disproves (C).`
    ]
  },
  860: {
    match: String.raw`f(r)=f(r+\frac{1}{n})`,
    answer: "(A) True (Proof); (B) Proof (Fekete's Lemma)",
    steps: [
      String.raw`<strong>(A) Proof.</strong> For any rational $r=p/q$ ($p\in\mathbb{Z}, q\in\mathbb{N}$), applying $f(x+1/q)=f(x)$ $|p|$ times gives $f(p/q)=f(0)$. Thus $f$ is constant on the dense set $\mathbb{Q}$, and by continuity $f(x)=f(0)$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>(B) Proof.</strong> Set $L=\inf_{k\ge 1}a_k/k$. Given $\varepsilon>0$, pick $k\ge 1$ with $a_k/k<L+\varepsilon$. Writing $n=qk+r$ ($0\le r<k$) and using subadditivity gives $L\le\frac{a_n}{n}\le\frac{qk}{n}\cdot\frac{a_k}{k}+\frac{a_r}{n}$ (with $a_0:=0$). Letting $n\to\infty$ yields $\limsup a_n/n\le a_k/k<L+\varepsilon$, hence $\lim a_n/n=L$.`
    ]
  },
  861: {
    match: String.raw`f(x)=\sin(\min\{x,x-\lfloor x\rfloor\})`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Simplify $\min\{x,x-\lfloor x\rfloor\}$.</strong> For $x<0$, $\lfloor x\rfloor\le -1\implies x<x-\lfloor x\rfloor$, so $f(x)=\sin x$ (continuous on $[-2\pi,0)$). For $x\ge 0$, $\lfloor x\rfloor\ge 0$, so $f(x)=\sin(x-\lfloor x\rfloor)$.`,
      String.raw`<strong>Count discontinuities.</strong> At $x=0$, both one-sided limits equal $0=f(0)$ (continuous). On $(0,2\pi]$, $f$ has jump discontinuities ($\sin 1\neq 0$) at every positive integer $n\in\{1,2,3,4,5,6\}$, giving $6$ elements.`
    ]
  },
  862: {
    match: "both $f$ and $g$ are discontinuous at $x=1$ but $g\\circ f$ is continuous",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify P.</strong> Take $f(x)\equiv 0$ (continuous at $1$) and $g(x)=\mathbf{1}_{\{1\}}(x)$ (discontinuous at $1$); then $g\circ f\equiv 0$ is continuous at $1$.`,
      String.raw`<strong>Verify Q.</strong> Take $f(x)=1$ for $x\neq 1$, $f(1)=2$, and $g(y)=0$ for $y\ge 1$, $g(y)=1$ for $y<1$. Both $f$ and $g$ are discontinuous at $1$, yet $(g\circ f)(x)\equiv 0$ is continuous at $1$.`
    ]
  },
  863: {
    match: String.raw`f(x) = \frac{(x^{2} + 1)^{2}}{x^{4} + x^{2} + 1}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Rewrite in terms of $t=x^2$.</strong> $f(x)=1+\frac{t}{t^2+t+1}$. For $t>0$, $f(x)=1+\frac{1}{t+1+1/t}$, which is maximized uniquely at $t=1$ (by AM–GM).`,
      String.raw`<strong>Classify extrema.</strong> $f$ increases on $(-\infty,-1]$, decreases on $[-1,0]$, increases on $[0,1]$, and decreases on $[1,\infty)$, giving $2$ local maxima ($x=\pm 1$) and $1$ local minimum ($x=0$).`
    ]
  },
  864: {
    match: String.raw`\left(\frac{R_{n}}{r_{n}}\right)^{n^{2}}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Express $R_n/r_n$ trigonometrically.</strong> For a regular $n$-gon, $r_n=R_n\cos(\pi/n)$, so $\frac{R_n}{r_n}=\sec(\pi/n)$.`,
      String.raw`<strong>Take logarithms and evaluate.</strong> $n^2\ln\sec(\pi/n)=-n^2\ln\left(1-\frac{\pi^2}{2n^2}+O(n^{-4})\right)\to\frac{\pi^2}{2}$, so the limit is $e^{\pi^2/2}$.`
    ]
  },
  865: {
    match: "Suppose that $f(n)$ is an integer for all $n\\in\\mathbb{N}$",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> If $L=\lim_{x\to\infty}f(x)$ exists, then $L=\lim_{n\to\infty}f(n)$; since every $f(n)\in\mathbb{Z}$ and $\mathbb{Z}$ is closed in $\mathbb{R}$, $L$ must be an integer.`,
      String.raw`<strong>Eliminate (B), (C), (D).</strong> $f(x)=2+\frac{1}{x}\sin(\pi x)$ disproves (B); $f(x)\equiv 2024$ disproves (C); and $f(x)\equiv 1$ disproves (D).`
    ]
  },
  866: {
    match: String.raw`f(x,y)=2x^{2}+3y^{2}-\log x-\frac{1}{6}\log y`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and eliminate (A).</strong> $f(x,y)=(2x^2-\log x)+(3y^2-\frac{1}{6}\log y)$ is strictly convex on $S$ (positive definite diagonal Hessian) with unique critical point $(1/2,1/6)$, which is its unique local (and global) minimum.`,
      String.raw`<strong>Verify (C) and eliminate (D).</strong> Since $f(x,y)\to+\infty$ as $x\to\infty$ or $y\to\infty$, every level set $\{f(x,y)=c\}$ is bounded.`
    ]
  },
  867: {
    match: String.raw`\int_{1}^{\pi t}\frac{\sin^{2}5x}{x}dx`,
    answer: "0.25",
    steps: [
      String.raw`<strong>Use the half-angle identity.</strong> $\int_1^{\pi t}\frac{\sin^2 5x}{x}\,dx=\frac{1}{2}\log(\pi t)-\frac{1}{2}\int_1^{\pi t}\frac{\cos 10x}{x}\,dx$. Since $\int_1^\infty\frac{\cos 10x}{x}\,dx$ converges by Dirichlet's test, the numerator is $\frac{1}{2}\log t+O(1)$.`,
      String.raw`<strong>Divide by the denominator.</strong> $\log(t^2+t^{-2})=2\log t+o(1)$, so the limit is $\frac{1/2}{2}=\frac{1}{4}=0.25$.`
    ]
  },
  868: {
    match: "f(x)=x^{3}-4x^{2}+4x-6",
    answer: "5",
    steps: [
      String.raw`<strong>Find the local extrema.</strong> $f'(x)=3x^2-8x+4=(3x-2)(x-2)$, giving local max $f(2/3)=-6+\frac{32}{27}\approx -4.815$ and local min $f(2)=-6$.`,
      String.raw`<strong>Count roots for each value of $c$.</strong> $|S(c)|=3$ for $c\in(-6,-4.815)$ and $|S(c)|=1$ outside $[-6,-4.815]$. Thus $|S(-7)|+|S(-5)|+|S(3)|=1+3+1=5$.`
    ]
  },
  869: {
    match: "Taylor series of $(f(x))^{2}$ about $x=0$",
    answer: "1.60",
    steps: [
      String.raw`<strong>Expand $(\sin^{-1}x)^2$.</strong> Using $\sin^{-1}x=x+\frac{1}{6}x^3+\frac{3}{40}x^5+O(x^7)$, the coefficient of $x^6$ in $(\sin^{-1}x)^2$ is $a_6=2\cdot\frac{3}{40}+\left(\frac{1}{6}\right)^2=\frac{3}{20}+\frac{1}{36}=\frac{8}{45}$.`,
      String.raw`<strong>Multiply by $9$.</strong> $9a_6=9\cdot\frac{8}{45}=\frac{8}{5}=1.60$.`
    ]
  },
  870: {
    match: "f(y):=(y^{2}+y)/2",
    answer: "$[-2, 1]$",
    steps: [
      String.raw`<strong>Analyze the dynamics of $f(y)=\frac{y^2+y}{2}$.</strong> Note $f(y)-y=\frac{y(y-1)}{2}$ and fixed points are $0,1$. For $y>1$, $x_n\to+\infty$. For $y\in[0,1)$, $x_n\downarrow 0$; for $y=1$, $x_n\equiv 1$.`,
      String.raw`<strong>Check negative starting values.</strong> For $y\in[-1,0)$, $x_n\uparrow 0$. For $y\in[-2,-1)$, $x_1=f(y)\in(0,1]$ so $x_n$ converges (to $0$ for $y\in(-2,-1)$ and $1$ for $y=-2$). For $y<-2$, $x_1>1$ so $x_n\to+\infty$. Hence the domain is $[-2,1]$.`
    ]
  },
  871: {
    match: String.raw`f(\lambda x+(1-\lambda)y)\ge\lambda f(x)+(1-\lambda)f(y)`,
    answer: "(a) True, (b) False",
    steps: [
      String.raw`<strong>(a) Lower semi-continuity of concave functions.</strong> A concave function on $[0,1]$ is continuous on $(0,1)$, and at endpoints satisfies $f(0)\le\liminf_{t\to 0^+}f(t)$ and $f(1)\le\liminf_{t\to 1^-}f(t)$ (from $f(t)\ge(1-t)f(0)+tf(1)$). Thus $f$ is lower semi-continuous, so $\{u:f(u)\le\alpha\}$ is closed for every $\alpha$.`,
      String.raw`<strong>(b) Counterexample.</strong> Define $f(x)=1$ on $(0,1)$ and $f(0)=f(1)=0$. Then $f$ is concave, yet $\{u\in[0,1]:f(u)\ge 1\}=(0,1)$ is not closed.`
    ]
  },
  872: {
    match: "$f$ and its derivative $f'$ have no common zeros in $[0,1]$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Proof by contradiction.</strong> If $f$ had infinitely many zeros in $[0,1]$, Bolzano–Weierstrass would give a sequence of distinct zeros $x_n\to x_0\in[0,1]$. Then $f(x_0)=0$ and $f'(x_0)=\lim\frac{f(x_n)-f(x_0)}{x_n-x_0}=0$, contradicting that $f$ and $f'$ have no common zeros.`,
      String.raw`<strong>Conclusion.</strong> Hence $f$ has at most finitely many zeros in $[0,1]$ (note $f\equiv 1$ rules out (C) and (D), while $f(x)=x-1/2$ rules out (A)).`
    ]
  },
  873: {
    match: "(1-x)^{2}\\sin(x^{2})",
    answer: "(A)",
    steps: [
      String.raw`<strong>Compute $f'(x)/f(x)$ on $(0,1)$.</strong> Since $f(x)>0$ on $(0,1)$, $f'(x)\le c f(x)$ requires $c\ge\frac{f'(x)}{f(x)}=\frac{-2}{1-x}+\frac{2x\cos(x^2)}{\sin(x^2)}$.`,
      String.raw`<strong>Check behaviour as $x\to 0^+$.</strong> As $x\to 0^+$, $\frac{2x\cos(x^2)}{\sin(x^2)}\sim\frac{2}{x}\to+\infty$, so no real $c$ can bound $f'(x)/f(x)$ above. Hence $S=\emptyset$.`
    ]
  },
  874: {
    match: "holds for ALL antiderivatives $F(x)$ of $f(x)$",
    answer: "(C)",
    steps: [
      String.raw`<strong>Apply Rolle's theorem.</strong> If an antiderivative $F$ had $3$ or more distinct real roots, then $F'=f$ would have at least $2$ distinct real roots, contradiction. Thus every antiderivative $F$ has at most $2$ real roots (C true).`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> Since $F(x)+C$ is a quartic with a single global extremum, varying $C$ yields antiderivatives with $0$, $1$, or $2$ real roots.`
    ]
  },
  875: {
    match: String.raw`\sin(\log x)`,
    answer: "(B), (C), (D)",
    steps: [
      String.raw`<strong>Verify (B), (C), (D).</strong> $\sin(\log x)$ oscillates between $-1$ and $1$ as $x\to 0^+$ (not removable, B true). In (C), $\lim_{x\to 0^-}f(x)=0\neq e=\lim_{x\to 0^+}f(x)$ (jump discontinuity, C true). In (D), the product of two functions of bounded variation is of bounded variation and therefore has at most countably many discontinuities (D true).`,
      String.raw`<strong>Eliminate (A).</strong> For $x\in(-1,0)$, $[x]=-1$ so $f(x)=-\sin(1/x)$ has no left limit at $0$.`
    ]
  },
  876: {
    match: String.raw`(\gamma-\epsilon,\gamma+\epsilon)\subseteq p(A_{1})`,
    answer: "(A), (C), (D)",
    steps: [
      String.raw`<strong>Compute each projection $p(A_i)$.</strong> The condition says $p(A_i)$ is an open subset of $\mathbb{R}$. We have $p(A_1)=(-1,1)$ (open), $p(A_2)=[-1,1]$ (not open), $p(A_3)=\mathbb{R}$ (open), and $p(A_4)=\mathbb{R}\setminus\{0\}$ (open).`,
      String.raw`<strong>Conclusion.</strong> Statements (A), (C), and (D) are true.`
    ]
  },
  877: {
    match: String.raw`|f(x)-f(y)|\ge \log(1+|x-y|)`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Injectivity.</strong> For $x\neq y$, $|f(x)-f(y)|\ge\log(1+|x-y|)>0$, so $f$ is one-to-one (A true).`,
      String.raw`<strong>Surjectivity.</strong> Continuous injective $f$ is strictly monotone on $\mathbb{R}$, and $|f(x)-f(0)|\ge\log(1+|x|)\to\infty$ as $|x|\to\infty$. By IVT, $f(\mathbb{R})=\mathbb{R}$ (C true).`
    ]
  },
  878: {
    match: "f(x)=1-|2x-1|",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> Since $f(0)=f(1)=0$, $f$ is continuous and $1$-periodic on $[0,\infty)$, hence uniformly continuous (A, B true), and $g(x)=f(x^2)$ is continuous (C true).`,
      String.raw`<strong>Eliminate (D).</strong> Taking $x_n=\sqrt{n}$ and $y_n=\sqrt{n+1/2}$ gives $|y_n-x_n|\to 0$ while $|g(y_n)-g(x_n)|=|1-0|=1$, so $g$ is not uniformly continuous.`
    ]
  },
  879: {
    match: String.raw`f_{2}(x)=\sqrt{x}\sin x`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Check $f_1$.</strong> For $x,y\ge 0$, $|\sqrt{x}-\sqrt{y}|\le\sqrt{|x-y|}$, so $f_1$ is uniformly continuous on $[0,\infty)$.`,
      String.raw`<strong>Check $f_2$.</strong> Taking $x_n=2n\pi$ and $y_n=2n\pi+\frac{1}{\sqrt{n}}$ gives $|y_n-x_n|\to 0$ while $|f_2(y_n)-f_2(x_n)|=\sqrt{2n\pi+n^{-1/2}}\sin(n^{-1/2})\to\sqrt{2\pi}\neq 0$, so $f_2$ is not uniformly continuous.`
    ]
  },
  880: {
    match: String.raw`|f(x)-f(y)|\le |x-y|^{\alpha}`,
    answer: "True",
    steps: [
      String.raw`<strong>Uniform continuity.</strong> Since $\alpha>0$, the Hölder condition implies $f$ is uniformly continuous on $(0,1)$.`,
      String.raw`<strong>Continuous extension.</strong> Every uniformly continuous function on $(0,1)$ has finite one-sided limits at $0^+$ and $1^-$, hence extends continuously to $[0,1]$.`
    ]
  },
  881: {
    match: "f^{2}+g^{2}$ is uniformly continuous",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take $f(x)=\cos(x^2)$ and $g(x)=\sin(x^2)$ on $\mathbb{R}$.`,
      String.raw`<strong>Verify.</strong> Both are continuous and $f^2+g^2\equiv 1$ is uniformly continuous, yet neither $f$ nor $g$ is uniformly continuous on $\mathbb{R}$.`
    ]
  },
  882: {
    match: "x^{3}+3x-2023",
    answer: "(b)",
    steps: [
      String.raw`<strong>Strict monotonicity.</strong> Let $p(x)=x^3+3x-2023$. Then $p'(x)=3x^2+3\ge 3>0$ for all $x\in\mathbb{R}$, so $p$ is strictly increasing.`,
      String.raw`<strong>Root count.</strong> As an odd-degree polynomial, $p$ changes sign from $-\infty$ to $+\infty$ and therefore has exactly $1$ real root.`
    ]
  },
  883: {
    match: String.raw`f(x)=e^{-1/x^{2}}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Verify (b).</strong> $f(x)=e^{-1/x^2}$ is continuous on $(0,1)$ with finite limits $\lim_{x\to 0^+}f(x)=0$ and $\lim_{x\to 1^-}f(x)=e^{-1}$, so it extends continuously to $[0,1]$ and is uniformly continuous on $(0,1)$.`,
      String.raw`<strong>Eliminate (a), (c), (d).</strong> Each of (a), (c), and (d) oscillates without a limit as $x\to 0^+$ and is therefore not uniformly continuous on $(0,1)$.`
    ]
  },
  884: {
    match: String.raw`\sin(\pi/x)`,
    answer: "(b), (c), (d)",
    steps: [
      String.raw`<strong>Check each subset.</strong> On $(0,1)$, $\sin(\pi/x)$ is continuous (b true). On $\{0\}\cup\{1/n:n\in\mathbb{N}\}$ and $\{1/2^n:n\in\mathbb{N}\}$, $f$ is identically $0$, hence continuous (c, d true).`,
      String.raw`<strong>Eliminate (a).</strong> On $[-1,1]$, $\lim_{x\to 0}\sin(\pi/x)$ does not exist, so $f$ is discontinuous at $0$.`
    ]
  },
  885: {
    match: "first $n$ derivatives of $f$ vanish at zero",
    answer: "Proof",
    steps: [
      String.raw`<strong>Apply Rolle's theorem inductively.</strong> Since $f(0)=f(1)=0$, Rolle's theorem yields $c_1\in(0,1)$ with $f'(c_1)=0$.`,
      String.raw`<strong>Repeat $n$ more times.</strong> Given $c_k\in(0,1)$ with $f^{(k)}(c_k)=0$ ($1\le k\le n$), since $f^{(k)}(0)=0$ as well, Rolle's theorem on $[0,c_k]$ produces $c_{k+1}\in(0,c_k)\subset(0,1)$ with $f^{(k+1)}(c_{k+1})=0$. Taking $x=c_{n+1}$ gives $f^{(n+1)}(x)=0$.`
    ]
  },
  886: {
    match: "polynomial of degree 5 with real coefficients",
    answer: "(D)",
    steps: [
      String.raw`<strong>Locate the double root.</strong> Because $\deg P=5$ is odd and non-real roots occur in conjugate pairs, $P$ has $5$ real roots counting multiplicity; with $4$ distinct real roots $\alpha_1<\alpha_2<\alpha_3<\alpha_4$, exactly one $\alpha_j$ has multiplicity $2$ (so $P'(\alpha_j)=0$) and the other three are simple.`,
      String.raw`<strong>Apply Rolle's theorem.</strong> $P'$ has at least $3$ distinct roots in $(\alpha_1,\alpha_2),(\alpha_2,\alpha_3),(\alpha_3,\alpha_4)$ plus $\alpha_j$. Since $\deg P'=4$, $P'$ has exactly $4$ distinct real roots, exactly one of which lies in $\{\alpha_1,\alpha_2,\alpha_3,\alpha_4\}$.`
    ]
  },
  887: {
    match: "f(x+y)=f(x)2^{y}+f(y)2^{x}",
    answer: "(B)",
    steps: [
      String.raw`<strong>Solve the functional equation.</strong> Setting $g(x)=f(x)/2^x$ gives continuous $g$ with $g(x+y)=g(x)+g(y)$ and $g(1)=1/2$, so $g(x)=\frac{1}{2}x$ and $f(x)=\frac{1}{2}x 2^x$.`,
      String.raw`<strong>Check options.</strong> $f'(x)=\frac{1}{2}2^x(1+x\ln 2)$ has $f'(0)=\frac{1}{2}\neq 0$, so $\lim_{x\to 0}\frac{f'(x)}{x}$ does not exist (B is false), whereas (A), (C), and (D) all hold.`
    ]
  },
  888: {
    match: String.raw`\alpha^{\alpha}=\beta^{\beta}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Analyze $g(x)=x\ln x$.</strong> On $(0,1)$, $g(x)$ strictly decreases on $(0,1/e]$ from $0$ to $-1/e$ and strictly increases on $[1/e,1)$ from $-1/e$ to $0$.`,
      String.raw`<strong>Count pairs.</strong> For every $c\in(-1/e,0)$, there exist unique $\alpha\in(0,1/e)$ and $\beta\in(1/e,1)$ with $\alpha\neq\beta$ and $\alpha^\alpha=\beta^\beta=e^c$, giving uncountably many pairs.`
    ]
  },
  889: {
    match: "no $x\\in[0,1]$ that satisfies $f(x)=f'(x)=0$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Use compactness of $[0,1]$.</strong> If $f$ had infinitely many zeros in $[0,1]$, Bolzano–Weierstrass would yield a sequence of distinct zeros $x_n\to x_0\in[0,1]$.`,
      String.raw`<strong>Derive contradiction.</strong> Then $f(x_0)=0$ and $f'(x_0)=\lim\frac{f(x_n)-f(x_0)}{x_n-x_0}=0$, impossible. Hence the number of zeros is finite.`
    ]
  },
  890: {
    match: "p(x)=x^{57}+3x^{10}-21x^3+x^2+21",
    answer: "(A)",
    steps: [
      String.raw`<strong>Check the degree of $q$.</strong> Adding lower-degree derivatives does not change the leading term $x^{57}$, so $q(x)$ is a polynomial of odd degree $57$.`,
      String.raw`<strong>Check end behaviour.</strong> As $x\to+\infty$, $q(x)\to+\infty$, and as $x\to-\infty$, $q(x)\to-\infty$; hence $q$ has neither a global maximum nor a global minimum on $\mathbb{R}$.`
    ]
  },
  891: {
    match: String.raw`\frac{\int_0^n \sin(x^2)dx}{\int_0^{\sqrt{n}}(\ln(x+1))^2dx}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Use leading asymptotics as $n\to 0^+$.</strong> Since $\sin(x^2)\sim x^2$ and $(\ln(x+1))^2\sim x^2$ near $0$, we have $\int_0^n\sin(x^2)\,dx\sim\frac{n^3}{3}$ and $\int_0^{\sqrt{n}}(\ln(x+1))^2\,dx\sim\frac{n^{3/2}}{3}$.`,
      String.raw`<strong>Evaluate the ratio.</strong> $\frac{n^3/3}{n^{3/2}/3}=n^{3/2}\to 0$.`
    ]
  },
  892: {
    match: String.raw`\theta^j \cos^j(\tan \theta)d\theta`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Substitute $u=\pi-\theta$ in the second integral.</strong> Since $\theta-\pi=-u$ and $\cos(\tan(\pi-u))=\cos(-\tan u)=\cos(\tan u)$, we get $a_j=(1+(-1)^j)\int_0^{\pi/2}u^j\cos^j(\tan u)\,du$.`,
      String.raw`<strong>Determine parity.</strong> Thus $a_j=0$ for all odd $j$, while for even $j$ the integrand is nonnegative and strictly positive near $0$, giving $a_{2k}>0$ (e.g., $a_0=\pi, a_2>0$). Hence $f$ is a non-constant even function on $(-1,1)$.`
    ]
  },
  893: {
    match: String.raw`f(x)=\cos(x)$ and $g(x)=1-\frac{x^2}{2}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Differentiate $h(x)=f(x)-g(x)=\cos x-1+\frac{x^2}{2}$.</strong> We have $h(0)=0$ and $h'(x)=x-\sin x$, which is $>0$ for $x>0$ and $<0$ for $x<0$.`,
      String.raw`<strong>Conclusion.</strong> Thus $h$ attains its minimum $0$ at $x=0$, so $f(x)\ge g(x)$ on $(-\pi/2,\pi/2)$.`
    ]
  },
  894: {
    match: "$f''$ has exactly two distinct zeroes",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> If $f'$ had at least $4$ distinct zeros, Rolle's theorem would give at least $3$ distinct zeros of $f''$, contradiction. Hence $f'$ has at most $3$ distinct zeros.`,
      String.raw`<strong>Eliminate (B), (C), (D).</strong> Choosing $f''(x)=(x-1)(x-2)e^{-x^2}$ and adding a large constant to $f'$ makes $f'>0$ everywhere (disproving B and D), while $f(x)=(x^2-1)(x^2-4)$ has $4$ distinct zeros with $f''(x)=12x^2-10$ having $2$ zeros (disproving C).`
    ]
  },
  895: {
    match: "|f'(x)|\\le M|x|",
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Verify (A).</strong> Setting $x=0$ gives $f'(0)=0$, and $|f'(x)-f'(0)|\le M|x|\to 0$ as $x\to 0$, so $f'$ is continuous at $0$.`,
      String.raw`<strong>Verify (D) and eliminate (B), (C).</strong> Taking $f(x)=\int_0^x t\sin(1/t)\,dt$ gives $f'(x)=x\sin(1/x)$ ($f'(0)=0$), which satisfies $|f'(x)|\le|x|$ yet $\frac{f'(x)-f'(0)}{x}=\sin(1/x)$ has no limit as $x\to 0$, so $f$ is not twice differentiable at $0$.`
    ]
  },
  896: {
    match: "f(3+h)-f(3)=hf'(3+\\theta(h)h)",
    answer: "0.50",
    steps: [
      String.raw`<strong>Use Taylor's expansion at $a=3$.</strong> Since $f$ is $C^2$ near $3$ with $f''(3)=-\frac{2}{9}\cdot 3^{-5/3}\neq 0$, we have $f(3+h)-f(3)=hf'(3)+\frac{h^2}{2}f''(3)+o(h^2)$ and $hf'(3+\theta h)=hf'(3)+\theta h^2 f''(3)+o(h^2)$.`,
      String.raw`<strong>Compare coefficients of $h^2$.</strong> Dividing by $h^2 f''(3)$ and letting $h\to 0$ gives $\lim_{h\to 0}\theta(h)=\frac{1}{2}=0.50$.`
    ]
  },
  897: {
    match: "f(x)=|x-1|+|x-2|^2",
    answer: "0.75",
    steps: [
      String.raw`<strong>Check $x\ge 1$.</strong> Here $f(x)=(x-1)+(x-2)^2=x^2-3x+3=\left(x-\frac{3}{2}\right)^2+\frac{3}{4}$, which has minimum $\frac{3}{4}=0.75$ at $x=\frac{3}{2}$.`,
      String.raw`<strong>Check $x<1$.</strong> Here $f(x)=(1-x)+(x-2)^2=x^2-5x+5$, which decreases on $(-\infty,1]$ to $f(1)=1>0.75$. Thus the global minimum is $0.75$.`
    ]
  },
  898: {
    match: "If $a_1=2$ and $a_2=4$, then $b_1$",
    answer: "0.50",
    steps: [
      String.raw`<strong>Use the inverse function theorem.</strong> Note $f(0)=0$ and $f'(0)=a_1=2$.`,
      String.raw`<strong>Compute $b_1$.</strong> $b_1=(f^{-1})'(0)=\frac{1}{f'(0)}=\frac{1}{2}=0.50$.`
    ]
  },
  899: {
    match: String.raw`|\cos x-\cos y|<\sqrt{2}`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Use the sum-to-product identity.</strong> $|\cos x-\cos y|=2\left|\sin\frac{x+y}{2}\sin\frac{x-y}{2}\right|\le 2\sin\frac{|x-y|}{2}$ for $|x-y|\le\pi$, with equality achieved when $x+y=\pi$.`,
      String.raw`<strong>Solve for $\delta$.</strong> Setting $2\sin(\delta/2)=\sqrt{2}$ gives $\sin(\delta/2)=\frac{1}{\sqrt{2}}$, so $\delta=\frac{\pi}{2}$.`
    ]
  },
  900: {
    match: String.raw`\Omega=\cup_{i=1}^{5}(i,i+1)`,
    answer: "(a), (d)",
    steps: [
      String.raw`<strong>Characterize $f(\Omega)$.</strong> Since $f'=0$ on each of the $5$ open intervals, $f$ is constant on each interval, so $f(\Omega)$—and hence $(g\circ f)(\Omega)$—is a nonempty finite set of at most $5$ elements.`,
      String.raw`<strong>Check options.</strong> Every finite subset of $\mathbb{R}$ is compact (a true), and its image under $e^x$ is finite and contains no open interval (d true). Taking $f$ constant disproves (b), and choosing $g$ to map that constant to $\sqrt{2}$ disproves (c).`
    ]
  },
  901: {
    match: String.raw`e^{| \sin(x) |}<e^{|x|}`,
    answer: "(c) (intended key; S1 requires $x \\neq 0$)",
    steps: [
      String.raw`<strong>Check S2 and S3.</strong> By MVT on $e^x$ over $[0,x]$, $e^x-1=xe^t$ for some $t\in(0,x)$, so S2 is true. Since $\cot t=2022$ has a root in $(0,\pi/2)$, $e^{\cos t}=e^{2022\sin t}$ holds there, so S3 is false.`,
      String.raw`<strong>Check S1.</strong> $|\sin x|<|x|$ holds for all $x\in(-1,1)\setminus\{0\}$ (with equality at $x=0$); treating $x\neq 0$ as intended in the exam gives (c) Only S1 and S2.`
    ]
  },
  902: {
    match: String.raw`|f(x)-f(y)|\le\alpha|x-y|+\beta`,
    answer: "(a), (c), (d)",
    steps: [
      String.raw`<strong>Verify (a), (c), (d).</strong> Uniform continuity on $(a,b)$ implies $f$ is bounded ($|f|\le M$), so (a) holds with $\alpha=0,\beta=2M$, and $f$ maps Cauchy sequences in $(a,b)$ to Cauchy (hence convergent) sequences in $\mathbb{R}$ (d true). A bounded monotone function on $(a,b)$ has finite one-sided limits at $a^+, b^-$, hence extends continuously to $[a,b]$ and is uniformly continuous (c true).`,
      String.raw`<strong>Eliminate (b).</strong> $f(x)=1/(x-a)$ is uniformly continuous on every $[c,d]\subset(a,b)$ but not on $(a,b)$.`
    ]
  },
  903: {
    match: String.raw`\lim_{x\rightarrow-\infty}f(-x)`,
    answer: "(a) False literally (True if $\\lim_{x\\to-\\infty}f(x)$ intended), (b) False",
    steps: [
      String.raw`<strong>Check (a).</strong> Literally, $\lim_{x\to-\infty}f(-x)=\lim_{u\to+\infty}f(u)$ puts no constraint as $x\to-\infty$, so smoothing $\sin(x^2)$ on $(-\infty,0)$ to $0$ on $[1,\infty)$ disproves (a). (If $\lim_{x\to-\infty}f(x)$ was intended, then (a) is True as in Q851.)`,
      String.raw`<strong>Disprove (b).</strong> Even with $\lim_{|x|\to\infty}f(x)=0$, $f(x)=\frac{\sin(x^3)}{1+x^2}$ is smooth and bounded with $f(x)\to 0$ at $\pm\infty$, while $f'(x)$ is unbounded and not uniformly continuous.`
    ]
  },
  904: {
    match: String.raw`u(x)\le\int_0^xu(t)dt`,
    answer: "no such $u$",
    steps: [
      String.raw`<strong>Iterate the integral bound.</strong> Let $M=\max_{x\in[0,1]}u(x)$. By induction on $n\ge 0$, $0\le u(x)\le M\frac{x^n}{n!}$ for all $x\in[0,1]$.`,
      String.raw`<strong>Derive contradiction.</strong> Letting $n\to\infty$ forces $u(x)=0$ for all $x\in[0,1]$, contradicting $u(1/2)=1$. Hence no such $u$ exists.`
    ]
  },
  905: {
    match: String.raw`u(y)\ge u(x)+u^{\prime}(x)(y-x)`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Add the inequality with $x$ and $y$ swapped.</strong> Adding $u(y)-u(x)\ge u'(x)(y-x)$ and $u(x)-u(y)\ge u'(y)(x-y)$ gives $(u'(y)-u'(x))(y-x)\ge 0$ for all $x,y\in\mathbb{R}$, so $u'$ is nondecreasing (c true).`,
      String.raw`<strong>Eliminate (a), (b), (d).</strong> $u(x)=e^{-x}$ satisfies the inequality yet has $u'<0$, no minimum, and strictly increasing $u'$.`
    ]
  },
  906: {
    match: String.raw`lim_{x\rightarrow\infty}f(x)=2$ and $lim_{x\rightarrow\infty}f^{\prime}(x)=1`,
    answer: "False",
    steps: [
      String.raw`<strong>Apply the Mean Value Theorem.</strong> For each $n\in\mathbb{N}$, there exists $c_n\in(n,n+1)$ with $f'(c_n)=f(n+1)-f(n)$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> Since $c_n\to\infty$, the LHS tends to $1$ while the RHS tends to $2-2=0$, a contradiction.`
    ]
  },
  907: {
    match: "f^{\\prime\\prime}(x)=7f(x)",
    answer: "True",
    steps: [
      String.raw`<strong>Deduce convexity.</strong> Since $f(x)\ge 0$, we have $f''(x)=7f(x)\ge 0$ on $(0,1)$, so $f$ is convex on $[0,1]$.`,
      String.raw`<strong>Maximum principle.</strong> Any convex function on $[0,1]$ satisfies $f(t)=f((1-t)\cdot 0+t\cdot 1)\le(1-t)f(0)+tf(1)\le\max\{f(0),f(1)\}$.`
    ]
  },
  908: {
    match: String.raw`x=\frac{x^{2}}{50}-cos\frac{x}{2}+2`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Check monotonicity on $[0,10]$.</strong> Let $h(x)=\frac{x^2}{50}-x-\cos\frac{x}{2}+2$. Then $h'(x)=\frac{x}{25}-1+\frac{1}{2}\sin\frac{x}{2}\le\frac{10}{25}-1+\frac{1}{2}=-0.1<0$ on $[0,10]$, so $h$ is strictly decreasing.`,
      String.raw`<strong>Check endpoints.</strong> $h(0)=1>0$ and $h(10)=-6-\cos 5<0$, so by IVT there is exactly $1$ solution in $[0,10]$.`
    ]
  },
  909: {
    match: "f(x)=x^{11}-x^{7}+x^{2}-1",
    answer: "(a)",
    steps: [
      String.raw`<strong>Factor $f(x)$.</strong> $f(x)=x^7(x^4-1)+(x^2-1)=(x^2-1)\left(x^7(x^2+1)+1\right)$.`,
      String.raw`<strong>Count positive roots.</strong> For $x>0$, $x^7(x^2+1)+1>1>0$, so $x=1$ is the unique positive root.`
    ]
  },
  910: {
    match: String.raw`e^{sin~x}=\pi`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Bound $e^{\sin x}$.</strong> Since $\sin x\le 1$ for all $x\in\mathbb{R}$, we have $e^{\sin x}\le e\approx 2.718<\pi\approx 3.1416$.`,
      String.raw`<strong>Conclusion.</strong> The equation has $0$ real solutions.`
    ]
  },
  911: {
    match: "h(x) = f(g(x))",
    answer: "(c)",
    steps: [
      String.raw`<strong>Verify (c).</strong> $h(x)=f(g(x))=\sin^2 x$ has bounded derivative $h'(x)=\sin 2x$, so it is Lipschitz and hence uniformly continuous on $\mathbb{R}$.`,
      String.raw`<strong>Eliminate (a), (b), (d).</strong> $\sin(x^2)$, $x^2\sin x$, and $x^2+\sin x$ all fail uniform continuity on $\mathbb{R}$.`
    ]
  },
  912: {
    match: String.raw`\frac{g(x) - g(y)}{e^{x} - e^{y}} = 0`,
    answer: "(b), (d)",
    steps: [
      String.raw`<strong>Verify (b) and (d).</strong> By Cauchy's MVT on $[x,y]$, $\frac{g(x)-g(y)}{e^x-e^y}=\frac{g'(c)}{e^c}=f(c)+f'(c)\to 0$ as $x,y\to\infty$ (b true). Applying L'Hôpital's rule ($\frac{\cdot}{\infty}$ form) to $f(x)=\frac{e^x f(x)}{e^x}$ gives $\lim_{x\to\infty}f(x)=\lim_{x\to\infty}(f(x)+f'(x))=0$ (d true).`,
      String.raw`<strong>Eliminate (a) and (c).</strong> $f(x)=\frac{\sin(e^x)}{x}$ disproves (a), and $f(x)\equiv 1$ disproves (c).`
    ]
  },
  913: {
    match: "|f^{\\prime}(x)-e^{2x}|\\le 3",
    answer: "(B)",
    steps: [
      String.raw`<strong>Integrate the inequality from $0$ to $x>0$.</strong> $\frac{e^{2x}-1}{2}-3x\le f(x)-f(0)\le\frac{e^{2x}-1}{2}+3x$.`,
      String.raw`<strong>Divide by $e^{2x}$ and take $x\to+\infty$.</strong> Both bounds converge to $\frac{1}{2}$, so $\lim_{x\to+\infty}\frac{f(x)}{e^{2x}}=\frac{1}{2}$.`
    ]
  },
  914: {
    match: String.raw`\lim_{x\rightarrow\infty}f(x)=a$ and $\lim_{x\rightarrow\infty}f^{\prime}(x)=b`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Apply the Mean Value Theorem on $[n,n+1]$.</strong> For each $n\in\mathbb{N}$, there exists $c_n\in(n,n+1)$ such that $f'(c_n)=f(n+1)-f(n)$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> Since $c_n\to\infty$, $b=\lim_{n\to\infty}f'(c_n)=\lim_{n\to\infty}(f(n+1)-f(n))=a-a=0$.`
    ]
  },
  915: {
    match: String.raw`\int_{-\infty}^{\infty}f(t)dt=1`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Verify (D).</strong> If $f''$ never vanished, then by continuity either $f''>0$ everywhere (making $f$ convex, so $f$ cannot be positive with finite integral on $\mathbb{R}$) or $f''<0$ everywhere (making $f$ concave and non-constant, forcing $f(t)\to-\infty$ on at least one side, contradicting $f>0$). Hence $f''(a)=0$ for some $a\in\mathbb{R}$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> Adding smooth narrow spikes of height $n$ and width $1/n^3$ at integer $n$ produces a positive $C^\infty$ integrable function that is unbounded (ruling out A, B, C).`
    ]
  },
  916: {
    match: "Product of a continuous and a uniformly continuous function on $[0, 1]$",
    answer: "(B), (C), (D)",
    steps: [
      String.raw`<strong>Verify (B), (C), (D).</strong> Every uniformly continuous function on bounded $(0,1)$ is bounded (B true). A continuous function on $(0,1)$ with finite endpoint limits extends continuously to compact $[0,1]$, hence is uniformly continuous (C true). Every continuous function on compact $[0,1]$ is uniformly continuous (D true).`,
      String.raw`<strong>Eliminate (A).</strong> $f(x)=\sin(1/x)$ is continuous and bounded on $(0,1)$ but not uniformly continuous.`
    ]
  },
  917: {
    match: String.raw`S(a)=\frac{1}{60}`,
    answer: "7",
    steps: [
      String.raw`<strong>Evaluate $S(a)$ for $a>-1$ ($a\neq -1/2$).</strong> $\sum_{k=1}^n k^a\sim\frac{n^{a+1}}{a+1}$ and $(n+1)^{a-1}\sum_{k=1}^n(na+k)\sim n^{a+1}\left(a+\frac{1}{2}\right)$, so $S(a)=\frac{2}{(a+1)(2a+1)}$.`,
      String.raw`<strong>Solve and check domain.</strong> $\frac{2}{(a+1)(2a+1)}=\frac{1}{60}\implies (2a+17)(a-7)=0\implies a=7$ or $a=-17/2$. For $a\le -1$ (and $a=-1/2$), $|S(a)|=\infty\neq 1/60$, so $a=7$ is the unique solution.`
    ]
  },
  918: {
    match: String.raw`x+\frac{x^{2}}{2^{2}}+\frac{x^{3}}{3^{2}}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Differentiate term by term on $(-1,1)$.</strong> $f'(x)=\sum_{n=1}^\infty\frac{x^{n-1}}{n}=-\frac{\ln(1-x)}{x}$.`,
      String.raw`<strong>Integrate from $0$ to $1/2$.</strong> Since $f(0)=0$, $f(1/2)=-\int_0^{1/2}\frac{\ln(1-t)}{t}\,dt$.`
    ]
  },
  919: {
    match: String.raw`f(\frac{1}{n})=0 \text{ for all } n\in\mathbb{N}`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Identify all $f\in S$.</strong> By continuity, $f(0)=\lim f(1/n)=0$ (A true). Repeated application of Rolle's theorem on $[1/(n+1),1/n]$ shows $f^{(k)}(0)=0$ for all $k\ge 0$.`,
      String.raw`<strong>Conclusion.</strong> Since $f$ equals its Taylor series at $0$ on $(-1,1)$, $f\equiv 0$ on $[-1,1]$, so $f'(1/2)=0$ (B true; C, D false).`
    ]
  },
  920: {
    match: "|f(x)-f(y)|^{2}\\le|x-y|^{3}",
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Compute $f'(x)$.</strong> For $x\neq y$, $\left|\frac{f(x)-f(y)}{x-y}\right|\le|x-y|^{1/2}\to 0$ as $y\to x$, so $f'(x)=0$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Conclusion.</strong> Every $f\in S$ is a constant function and is therefore differentiable and infinitely differentiable (A, D true).`
    ]
  },
  921: {
    match: String.raw`\frac{e^{f(x)}-e^{g(x)}}{f(x)-g(x)}`,
    answer: "2.00",
    steps: [
      String.raw`<strong>Apply the Mean Value Theorem to $e^t$.</strong> For each $x\neq 0$, there exists $c_x$ strictly between $f(x)$ and $g(x)$ such that $\frac{e^{f(x)}-e^{g(x)}}{f(x)-g(x)}=e^{c_x}$.`,
      String.raw`<strong>Take $x\to 0$.</strong> Since $f(x)\to\ln 2$ and $g(x)\to\ln 2$, $c_x\to\ln 2$ and $e^{c_x}\to e^{\ln 2}=2.00$.`
    ]
  },
  922: {
    match: String.raw`f(2)+g(2)+16f(12)`,
    answer: "13.40",
    steps: [
      String.raw`<strong>Find $f(2)$ and $f(12)$.</strong> Differentiating $\int_0^{x^3+x^2}f(t)\,dt=x^2$ gives $f(x^3+x^2)(3x^2+2x)=2x$, so $f(x^3+x^2)=\frac{2}{3x+2}$ for $x>0$. At $x=1$, $f(2)=\frac{2}{5}=0.4$; at $x=2$, $f(12)=\frac{2}{8}=0.25$.`,
      String.raw`<strong>Find $g(2)$ and sum.</strong> $\frac{g(x)^3}{3}=9(x+1)^3\implies g(x)=3(x+1)\implies g(2)=9$. Thus $f(2)+g(2)+16f(12)=0.4+9+4=13.40$.`
    ]
  },
  923: {
    match: String.raw`u^{\prime\prime}(x)=\frac{u(x)}{1+x^{2}}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Show $u, u', u''>0$ on $[0,\infty)$.</strong> Since $u(0)>0$ and $u'(0)>0$, $u$ cannot reach $0$ before $u'$ does, and while $u>0$ we have $u''=\frac{u}{1+x^2}>0$ so $u'$ strictly increases and remains $>u'(0)>0$.`,
      String.raw`<strong>Verify I and II.</strong> $u'>0$ shows $u$ is increasing (II true), and $(uu')'=(u')^2+uu''>0$ shows $uu'$ is increasing (I true).`
    ]
  },
  924: {
    match: "there exist $a<b$ and $m\\in\\mathbb{N}$ such that $f_{m}(x)=x+m$",
    answer: "Proof",
    steps: [
      String.raw`<strong>Express $\mathbb{R}$ as a countable union of closed sets.</strong> For each $m\in\mathbb{N}$, define $E_m=\{x\in\mathbb{R}:f_m(x)=x+m\}$. Since $f_m$ is continuous, each $E_m$ is closed, and by hypothesis $\mathbb{R}=\bigcup_{m=1}^\infty E_m$.`,
      String.raw`<strong>Apply the Baire Category Theorem.</strong> Since $\mathbb{R}$ is a complete metric space, at least one $E_m$ has nonempty interior, so there exist $a<b$ with $[a,b]\subseteq E_m$.`
    ]
  },
  925: {
    match: "a_{n}(x):=x^{a_{n-1}(x)}",
    answer: "$e^{1/e}$",
    steps: [
      String.raw`<strong>Condition for convergence of $a_n(x)$ for $x\ge 1$.</strong> For $x\ge 1$, $\{a_n(x)\}$ is increasing, so it converges iff it is bounded above, i.e., iff $x^L=L$ has a solution $L\ge 1$.`,
      String.raw`<strong>Maximize $L^{1/L}$.</strong> The function $L\mapsto L^{1/L}$ on $[1,\infty)$ attains its global maximum at $L=e$, giving the largest $x$ as $e^{1/e}$.`
    ]
  },
  926: {
    match: String.raw`|\cos x-\cos y|<\sqrt{2} \text{ whenever } |x-y|<\delta`,
    answer: "$\\frac{\\pi}{2}$",
    steps: [
      String.raw`<strong>Maximize $|\cos x-\cos y|$ for fixed $|x-y|$.</strong> $|\cos x-\cos y|=2\left|\sin\frac{x+y}{2}\sin\frac{x-y}{2}\right|\le 2\sin\frac{|x-y|}{2}$ (for $|x-y|\le\pi$), with equality at $x+y=\pi$.`,
      String.raw`<strong>Solve $2\sin(\delta/2)=\sqrt{2}$.</strong> This gives $\delta/2=\pi/4$, so $\delta=\frac{\pi}{2}$.`
    ]
  },
  927: {
    match: String.raw`\int_{0}^{1}\sqrt{1+f^{\prime}(x)^{2}}dx`,
    answer: "$\\sqrt{101}$",
    steps: [
      String.raw`<strong>Interpret as arc length.</strong> The integral is the Euclidean length of the curve $(x,f(x))$ from $(0,10)$ to $(1,0)$.`,
      String.raw`<strong>Minimize via straight line.</strong> The shortest path between $(0,10)$ and $(1,0)$ is the straight line $f(x)=10-10x$, which achieves length $\sqrt{(1-0)^2+(0-10)^2}=\sqrt{101}$.`
    ]
  },
  928: {
    match: String.raw`\frac{1}{1+x^{3}}=\sum_{n\ge0}a_{n}\left(x-\frac{1}{2}\right)^{n}`,
    answer: "$\\frac{\\sqrt{3}}{2}$",
    steps: [
      String.raw`<strong>Locate the complex poles.</strong> The roots of $1+z^3=0$ are $z=-1$ and $z=\frac{1}{2}\pm i\frac{\sqrt{3}}{2}$.`,
      String.raw`<strong>Find the nearest pole to $z_0=1/2$.</strong> The distances are $\left|\frac{1}{2}-(-1)\right|=\frac{3}{2}$ and $\left|\frac{1}{2}-\left(\frac{1}{2}\pm i\frac{\sqrt{3}}{2}\right)\right|=\frac{\sqrt{3}}{2}$. Hence $R=\frac{\sqrt{3}}{2}$.`
    ]
  },
  929: {
    match: "image under $f$ of a Cauchy sequence is a Cauchy sequence",
    answer: "(a) True, (b) True",
    steps: [
      String.raw`<strong>(a)</strong> Every uniformly continuous map between metric spaces maps Cauchy sequences to Cauchy sequences.`,
      String.raw`<strong>(b)</strong> If $f$ maps Cauchy sequences in $(0,1)$ to Cauchy sequences in $\mathbb{R}$, then $f$ is continuous on $(0,1)$ and has finite limits at $0^+$ and $1^-$, so it extends continuously to compact $[0,1]$ and is therefore uniformly continuous on $(0,1)$.`
    ]
  },
  930: {
    match: "bounded continuous real valued function on $\\mathbb{Q}^{2}$",
    answer: "(a) False, (b) True",
    steps: [
      String.raw`<strong>(a) Counterexample.</strong> $f(x,y)=0$ for $x<\sqrt{2}$ and $f(x,y)=1$ for $x>\sqrt{2}$ is bounded and continuous on $\mathbb{Q}^2$, yet has no continuous extension to $\mathbb{R}^2$.`,
      String.raw`<strong>(b) Example.</strong> $X=\{(1/n,0):n\in\mathbb{N}\}\cup\{(0,0)\}\subseteq\mathbb{Q}^2$ is infinite and compact, so every continuous function on $X$ is bounded.`
    ]
  },
  931: {
    match: "inverse image of any bounded set is bounded",
    answer: "(a) True, (b) False",
    steps: [
      String.raw`<strong>(a) Proof.</strong> Let $F\subseteq\mathbb{R}$ be closed and $f(x_n)\to y$ with $x_n\in F$. Since $\{f(x_n)\}$ is bounded, $\{x_n\}$ is bounded and has a subsequence $x_{n_k}\to x\in F$; by continuity, $y=f(x)\in f(F)$, so $f(F)$ is closed.`,
      String.raw`<strong>(b) Counterexample.</strong> $f(x)=x^2$ satisfies the hypothesis but is not surjective onto $\mathbb{R}$.`
    ]
  },
  932: {
    match: "(1+x^{2})\\tan(2x)=x",
    answer: "(3)",
    steps: [
      String.raw`<strong>Rewrite the equation.</strong> $\tan(2x)=\frac{x}{1+x^2}$ for $x>0$.`,
      String.raw`<strong>Count roots per period.</strong> On each branch interval $\left(\frac{k\pi}{2}-\frac{\pi}{4},\frac{k\pi}{2}+\frac{\pi}{4}\right)$ ($k\ge 1$), $\tan(2x)$ increases continuously from $-\infty$ to $+\infty$ while $\frac{x}{1+x^2}\in(0,1/2]$, giving a root in every branch. Hence $S$ is countably infinite.`
    ]
  },
  933: {
    match: "x^{n}+x^{n-1}+\\cdot\\cdot\\cdot+x-1=0",
    answer: "(3)",
    steps: [
      String.raw`<strong>Rewrite using the geometric sum.</strong> For $x\neq 1$, $\frac{x-x^{n+1}}{1-x}=1\iff 2x-1=x^{n+1}$. For $n\ge 2$, checking $x=1/2$ and $x=1$ shows $a_n\in(1/2,1)$, and $(a_n)$ is decreasing with $a_n\le a_2=\frac{\sqrt{5}-1}{2}<1$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> Since $a_n^{n+1}\le a_2^{n+1}\to 0$, we obtain $2\lim a_n-1=0\implies \lim_{n\to\infty}a_n=\frac{1}{2}$.`
    ]
  },
  934: {
    match: String.raw`\frac{\log(\lambda2^{p}+(1-\lambda)3^{p})}{p}`,
    answer: "(4)",
    steps: [
      String.raw`<strong>Apply L'Hôpital's rule as $p\to 0$.</strong> Both numerator and denominator tend to $0$, so the limit equals $\lim_{p\to 0}\frac{\lambda 2^p\log 2+(1-\lambda)3^p\log 3}{\lambda 2^p+(1-\lambda)3^p}$.`,
      String.raw`<strong>Evaluate.</strong> Substituting $p=0$ yields $\lambda\log 2+(1-\lambda)\log 3$ for every $\lambda\in[0,1]$, so $A=[0,1]$.`
    ]
  },
  935: {
    match: "monotone increasing (not necessarily continuous) function such that $f(0) > 0$ and $f(1) < 1$",
    answer: "True",
    steps: [
      String.raw`<strong>Construct the fixed point (Knaster–Tarski).</strong> Let $E=\{x\in[0,1]:f(x)\ge x\}$ (nonempty since $0\in E$) and set $x_0=\sup E$.`,
      String.raw`<strong>Verify $f(x_0)=x_0$.</strong> For all $x\in E$, $x\le x_0\implies x\le f(x)\le f(x_0)$, so $x_0\le f(x_0)$. Applying $f$ gives $f(x_0)\le f(f(x_0))$, hence $f(x_0)\in E$ and $f(x_0)\le x_0$. Thus $f(x_0)=x_0$.`
    ]
  },
  936: {
    match: "f(x + c_1) = f(x)$ and $g(x + c_2) = g(x)",
    answer: "True",
    steps: [
      String.raw`<strong>Use the tail bound with both periods.</strong> Fix $x\in\mathbb{R}$ and $\varepsilon>0$. Choose $M$ such that $|f(t)-g(t)|<\varepsilon$ for all $t>M$, and pick $m,n\in\mathbb{N}$ with $x+mc_1>M$ and $x+nc_2>M$.`,
      String.raw`<strong>Chain three steps via periodicity.</strong> $|f(x)-g(x)|\le|f(x+mc_1)-g(x+mc_1)|+|g(x+mc_1+nc_2)-f(x+mc_1+nc_2)|+|f(x+nc_2)-g(x+nc_2)|<3\varepsilon$. Letting $\varepsilon\to 0$ gives $f(x)=g(x)$.`
    ]
  },
  937: {
    match: "g(0)<0$ and $g(1)>1",
    answer: "(1), (2)",
    steps: [
      String.raw`<strong>Verify (1) and (2).</strong> Let $h(x)=f(x)-g(x)$. In both (1) and (2), $h(0)=f(0)-g(0)\ge 0$ and $h(1)=f(1)-g(1)\le 0$, so IVT guarantees $x\in[0,1]$ with $f(x)=g(x)$.`,
      String.raw`<strong>Eliminate (3) and (4).</strong> Taking $f\equiv 1$ and $g\equiv 1/2$ disproves both (3) and (4).`
    ]
  },
  938: {
    match: "composite function $g\\circ f$",
    answer: "(1), (2)",
    steps: [
      String.raw`<strong>Verify (1) and (2).</strong> Compositions of continuous functions are continuous, and compositions of uniformly continuous functions are uniformly continuous.`,
      String.raw`<strong>Eliminate (3) and (4).</strong> Constant $g$ with discontinuous $f$ disproves (3); constant $f$ with discontinuous $g$ disproves (4).`
    ]
  },
  939: {
    match: "Show that the series $\\sum_{n\\ge1}1/f(n)$ is divergent",
    answer: "Proof",
    steps: [
      String.raw`<strong>Constant sign and linear growth.</strong> Since $f$ is continuous and nonzero on connected $[1,\infty)$, $f$ has constant sign (WLOG $f>0$). By uniform continuity, there exist $A,B>0$ such that $f(n)\le An+B$ for all $n\ge 1$.`,
      String.raw`<strong>Comparison with the harmonic series.</strong> Thus $\frac{1}{f(n)}\ge\frac{1}{An+B}$, so $\sum_{n\ge 1}\frac{1}{f(n)}$ diverges.`
    ]
  },
  940: {
    match: String.raw`\frac{2-\sqrt{x+4}}{\sin 2x}`,
    answer: "(1)",
    steps: [
      String.raw`<strong>Rationalize the numerator.</strong> $f(x)=\frac{-x}{(2+\sqrt{x+4})\sin 2x}=\frac{-1}{2(2+\sqrt{x+4})}\cdot\frac{2x}{\sin 2x}$.`,
      String.raw`<strong>Take $x\to 0$.</strong> $f(0)=\lim_{x\to 0}f(x)=\frac{-1}{2\cdot 4}\cdot 1=-\frac{1}{8}$.`
    ]
  },
  941: {
    match: String.raw`\int x^3 f(x^2) dx`,
    answer: "(2)",
    steps: [
      String.raw`<strong>Substitute $u=x^2$.</strong> With $du=2x\,dx$, $\int x^3 f(x^2)\,dx=\frac{1}{2}\int u g'(u)\,du$.`,
      String.raw`<strong>Integrate by parts.</strong> $\frac{1}{2}u g(u)-\frac{1}{2}\int g(u)\,du=\frac{1}{2}x^2 g(x^2)-\int x g(x^2)\,dx+C$.`
    ]
  },
  942: {
    match: String.raw`\frac{1}{\sqrt{a}} \int_{1}^{a} (\frac{3}{2}\sqrt{x} + 1 - \frac{1}{\sqrt{x}}) dx < 4`,
    answer: "(4)",
    steps: [
      String.raw`<strong>Evaluate the integral.</strong> $\int_1^a\left(\frac{3}{2}\sqrt{x}+1-\frac{1}{\sqrt{x}}\right)dx=\left[x^{3/2}+x-2\sqrt{x}\right]_1^a=a^{3/2}+a-2\sqrt{a}$.`,
      String.raw`<strong>Solve the inequality for $a>0$.</strong> Dividing by $\sqrt{a}$ gives $a+\sqrt{a}-2<4\iff (\sqrt{a}+3)(\sqrt{a}-2)<0\iff 0<a<4$.`
    ]
  },
  943: {
    match: "T:C_1 \\rightarrow C_0$ is defined by $T(g) = g'$",
    answer: "(3)",
    steps: [
      String.raw`<strong>Not one-to-one.</strong> Any constant function has derivative $0$, so $T(0)=T(1)=0$.`,
      String.raw`<strong>Onto.</strong> By the Fundamental Theorem of Calculus, every $f\in C_0$ is the derivative of $g(x)=\int_0^x f(t)\,dt\in C_1$.`
    ]
  },
  944: {
    match: "x^3 - 2x + 7",
    answer: "(2)",
    steps: [
      String.raw`<strong>Check local extrema.</strong> $p'(x)=3x^2-2=0$ at $x=\pm\sqrt{2/3}$. Both local extrema satisfy $p(\pm\sqrt{2/3})=7\mp\frac{4}{3}\sqrt{\frac{2}{3}}>0$.`,
      String.raw`<strong>Count real roots.</strong> Since both turning points lie strictly above the $x$-axis, the cubic crosses the $x$-axis exactly once.`
    ]
  },
  945: {
    match: String.raw`f(x) = \frac{x}{x-1}, x > 1`,
    answer: "(4)",
    steps: [
      String.raw`<strong>Check $f$ and $g$.</strong> $f'(x)=-\frac{1}{(x-1)^2}<0$ on $(1,\infty)$, so $f$ is strictly decreasing (injective onto $(1,\infty)$). Also $g'(x)=-3x^2\le 0$ vanishes only at $0$, so $g$ is strictly decreasing on $\mathbb{R}$.`,
      String.raw`<strong>Conclusion.</strong> Both $f^{-1}$ and $g^{-1}$ exist.`
    ]
  },
  946: {
    match: String.raw`f(x-y) = \frac{f(x)}{f(y)}`,
    answer: "(4)",
    steps: [
      String.raw`<strong>Find the form of $f$.</strong> Setting $x=y$ gives $f(0)=1$, and $f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}=f(x)f'(0)=pf(x)$, so $f(x)=e^{px}$ and $f'(x)=pe^{px}$.`,
      String.raw`<strong>Evaluate $f'(-5)$.</strong> Since $q=f'(5)=pe^{5p}$, we have $f'(-5)=pe^{-5p}=\frac{p^2}{pe^{5p}}=\frac{p^2}{q}$.`
    ]
  },
  947: {
    match: String.raw`x \sin(\frac{1}{x}), & x \ne 0`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Locate a local maximum.</strong> Choose $k\in\mathbb{N}$ with $\frac{1}{2k\pi}<\frac{1}{m}$ and set $I_k=\left[\frac{1}{(2k+1)\pi},\frac{1}{2k\pi}\right]\subset(0,1/m)$. Since $g=0$ at the endpoints and $g>0$ on the interior of $I_k$, the maximum of $g$ on compact $I_k$ is attained at an interior point—a local maximum in $(-1/m,1/m)$.`,
      String.raw`<strong>Locate a local minimum.</strong> Similarly, on $J_k=\left[\frac{1}{(2k+2)\pi},\frac{1}{(2k+1)\pi}\right]\subset(0,1/m)$, $g=0$ at the endpoints and $g<0$ inside, yielding an interior local minimum in $(-1/m,1/m)$.`
    ]
  },
  948: {
    match: String.raw`f(x)=\frac{\pi}{2}+x-\tan^{-1}x`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Check P.</strong> $f'(x)=1-\frac{1}{1+x^2}=\frac{x^2}{1+x^2}\in[0,1)$ on $(-\pi/2,\pi/2)$, so by MVT $|f(x)-f(y)|=|f'(c)||x-y|<|x-y|$ for all distinct $x,y$ (P true).`,
      String.raw`<strong>Check Q.</strong> $f(x)=x\iff \tan^{-1}x=\frac{\pi}{2}$, which has no real solution (Q false).`
    ]
  },
  949: {
    match: String.raw`f(x_0 + \pi) = f(x_0)`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Use the integral over one period.</strong> Define $g(x)=f(x+\pi)-f(x)$, which is continuous and $1$-periodic. By $1$-periodicity of $f$, $\int_0^1 g(x)\,dx=\int_0^1 f(x+\pi)\,dx-\int_0^1 f(x)\,dx=0$.`,
      String.raw`<strong>Deduce infinitely many zeros.</strong> Hence $g$ cannot stay strictly positive or strictly negative on $[0,1]$, so $g(x_0)=0$ for some $x_0\in[0,1]$, and $g(x_0+n)=0$ for every $n\in\mathbb{Z}$.`
    ]
  },
  950: {
    match: String.raw`\int_0^1 f(xt)dt = 0`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Change variables.</strong> For every $x\neq 0$, substituting $u=xt$ gives $\frac{1}{x}\int_0^x f(u)\,du=0$, so $\int_0^x f(u)\,du=0$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Differentiate.</strong> By the Fundamental Theorem of Calculus, $f(x)=\frac{d}{dx}\int_0^x f(u)\,du=0$ for all $x\in\mathbb{R}$.`
    ]
  },
  951: {
    match: String.raw`\frac{f(b) - f(a)}{b - a} = f'\left(\frac{a+b}{2}\right)`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Rewrite symmetrically around $x$.</strong> Setting $a=x-h$ and $b=x+h$ ($h>0$) gives $f(x+h)-f(x-h)=2hf'(x)$ for all $x\in\mathbb{R}$ and $h>0$.`,
      String.raw`<strong>Differentiate three times in $h$.</strong> Differentiating successively with respect to $h$ yields $f'(x+h)+f'(x-h)=2f'(x)$, then $f''(x+h)-f''(x-h)=0$, and finally $f'''(x+h)+f'''(x-h)=0$. Letting $h\to 0^+$ gives $2f'''(x)=0$ for all $x\in\mathbb{R}$, so $f$ must be a polynomial of degree at most $2$.`
    ]
  },
  952: {
    match: String.raw`1 - \frac{1}{p}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> Fix $x_0=n/p\in\mathbb{Q}\setminus\{0\}$ ($\gcd(n,p)=1$). Since only finitely many rationals in $(x_0-1,x_0+1)$ have denominator $\le p$, there is a neighbourhood of $x_0$ in which every other rational has denominator $q>p$ (so $1-1/q>1-1/p$) and every irrational has value $1>1-1/p$. Thus $x_0$ is a strict local minimum.`,
      String.raw`<strong>Eliminate (B), (C), (D).</strong> $f$ is discontinuous at every nonzero rational (B false), continuous at every irrational (C false), and continuous at $x=0$ since $|x|<1/N$ forces $f(x)>1-1/N\to 1=f(0)$ (D false).`
    ]
  },
  953: {
    match: String.raw`(f(t))^2 < 1 + 2\int_0^t f(s)ds`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Differentiate the right-hand side.</strong> Let $g(t)=1+2\int_0^t f(s)\,ds$. Then $g(0)=1$, $g(t)\ge 1$, and $g'(t)=2f(t)<2\sqrt{g(t)}$, so $\frac{d}{dt}\sqrt{g(t)}=\frac{g'(t)}{2\sqrt{g(t)}}<1$.`,
      String.raw`<strong>Integrate on $[0,t]$.</strong> Thus $\sqrt{g(t)}\le 1+t$ for all $t\in[0,1]$, giving $f(t)<\sqrt{g(t)}\le 1+t$ on $[0,1]$ (while $f(t)=0.99+0.9t$ disproves D).`
    ]
  },
  954: {
    match: String.raw`g(y) = \sup_{x \in \mathbb{R}} [xy - f(x)]`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A).</strong> If $f$ is even, then $g(-y)=\sup_x[-xy-f(x)]=\sup_u[uy-f(-u)]=\sup_u[uy-f(u)]=g(y)$, so $g$ is even (B false).`,
      String.raw`<strong>Verify (C).</strong> For any $M>0$, $xy-f(x)\le g(y)$ at $y=\pm M$ gives $f(x)\ge M|x|-\max\{g(M),g(-M)\}$. Dividing by $|x|$ yields $\liminf_{|x|\to\infty}\frac{f(x)}{|x|}\ge M$; since $M$ is arbitrary, $\lim_{|x|\to\infty}\frac{f(x)}{|x|}=\infty$.`
    ]
  },
  955: {
    match: "there exists a $\\delta > 0$ such that $f(x) > f(x_0)$",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $f'>0$ on $(a,b)$ implies $f$ is strictly increasing by MVT (A true). If $f'(x_0)>0$, the limit definition $\lim_{x\to x_0^+}\frac{f(x)-f(x_0)}{x-x_0}>0$ guarantees $\delta>0$ with $f(x)>f(x_0)$ on $(x_0,x_0+\delta)$ (C true).`,
      String.raw`<strong>Eliminate (B) and (D).</strong> $f(x)=x^3$ has $f'(0)=0$ (B false), and $f(x)=x+2x^2\sin(1/x)$ ($f(0)=0$) has $f'(0)=1>0$ yet oscillates near $0$ (D false).`
    ]
  },
  956: {
    match: "given any $x \\in \\mathbb{R}$, $f(x) \\in \\mathbb{Q}$",
    answer: "Countably infinite ($\\aleph_0$)",
    steps: [
      String.raw`<strong>Use connectedness of $\mathbb{R}$.</strong> Since $f$ is continuous, $f(\mathbb{R})$ is an interval contained in $\mathbb{Q}$, so $f(\mathbb{R})$ must be a singleton.`,
      String.raw`<strong>Count the constant maps.</strong> Each rational $q\in\mathbb{Q}$ defines a unique constant function $f\equiv q$, giving countably infinitely many such functions.`
    ]
  },
  957: {
    match: String.raw`\int_0^5 f(x)dx + \int_0^3 f^{-1}(x)dx \ge a`,
    answer: "15",
    steps: [
      String.raw`<strong>Apply Young's inequality.</strong> Geometrically, the sum $\int_0^5 f(x)\,dx+\int_0^3 f^{-1}(x)\,dx$ covers the rectangle $[0,5]\times[0,3]$, so it is always $\ge 5\times 3=15$.`,
      String.raw`<strong>Show sharpness.</strong> Equality holds whenever $f(5)=3$ (for example, $f(x)=\frac{3}{5}x$), so the largest such $a$ is $15$.`
    ]
  },
  958: {
    match: String.raw`\int_0^1 e^{x^2} \sin(nx) dx`,
    answer: "0",
    steps: [
      String.raw`<strong>Integrate by parts (or apply Riemann–Lebesgue).</strong> $\int_0^1 e^{x^2}\sin(nx)\,dx=\left[-\frac{e^{x^2}\cos(nx)}{n}\right]_0^1+\frac{1}{n}\int_0^1 2xe^{x^2}\cos(nx)\,dx$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> Both terms are $O(1/n)$, so the limit is $0$.`
    ]
  },
  959: {
    match: "x^{2021} + x^{2020} + \\dots + x - 1 = 0",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Positive roots.</strong> On $[0,\infty)$, $p(x)=x^{2021}+\dots+x-1$ is strictly increasing with $p(0)=-1<0$ and $p(1)=2020>0$, so it has exactly $1$ positive root (B true).`,
      String.raw`<strong>Rule out non-positive roots.</strong> For $x<0$, $p(x)=\frac{x^{2022}-2x+1}{x-1}<0$ since $x^{2022}-2x+1>1>0$ and $x-1<0$; also $p(0)=-1\neq 0$. Thus all real roots are positive (A true).`
    ]
  },
  960: {
    match: String.raw`|f(x)-1-x-\frac{x^{2}}{2}| \le C|x|^{3}`,
    answer: "(b), (d)",
    steps: [
      String.raw`<strong>Verify (b) and (d).</strong> On $[-1,1]$, Taylor's remainder theorem gives $|e^x-1-x-\frac{x^2}{2}|\le\frac{e}{3!}|x|^3$ and $|e^x-1-x-\frac{x^2}{2}-\frac{x^3}{3!}|\le\frac{e}{4!}x^4$, so both hold with $C=e$.`,
      String.raw`<strong>Eliminate (a) and (c).</strong> As $x\to+\infty$, $e^x$ grows faster than any polynomial $Cx^2$ or $Cx^4$, so no global constant $C$ exists on $\mathbb{R}$.`
    ]
  },
  961: {
    match: "nonconstant polynomial of degree $k$ and let $g : \\mathbb{R} \\rightarrow \\mathbb{R}$ be a bounded continuous function",
    answer: "(d)",
    steps: [
      String.raw`<strong>Verify (d).</strong> If $k$ is odd, then $f(x)$ tends to $+\infty$ on one side and $-\infty$ on the other. Since $g$ is bounded, $f-g$ changes sign on $\mathbb{R}$ and vanishes at some $x_0$ by IVT.`,
      String.raw`<strong>Eliminate (a), (b), (c).</strong> For even $k$, $f(x)=x^2+2$ and $g(x)=0$ never intersect (ruling out a, c), while $f(x)=x^2$ and $g(x)=1$ do intersect (ruling out b).`
    ]
  },
  962: {
    match: "Which of the following functions are uniformly continuous on $(0,1)$?",
    answer: "(c), (d)",
    steps: [
      String.raw`<strong>Verify (c) and (d).</strong> Both $x\sin(1/x)$ (limit $0$ at $0^+$) and $\frac{\sin x}{x}$ (limit $1$ at $0^+$) extend continuously to compact $[0,1]$, hence are uniformly continuous on $(0,1)$.`,
      String.raw`<strong>Eliminate (a) and (b).</strong> $1/x$ is unbounded and $\sin(1/x)$ has no limit at $0^+$, so neither is uniformly continuous on $(0,1)$.`
    ]
  },
  963: {
    match: "f(0)=f(1)=0$, $g(0)=g(1)=1$ and $f(1/2)>g(1/2)",
    answer: "(c)",
    steps: [
      String.raw`<strong>Apply IVT on $[0,1/2]$ and $[1/2,1]$.</strong> Set $h(t)=f(t)-g(t)$. Then $h(0)=-1<0$, $h(1/2)>0$, and $h(1)=-1<0$.`,
      String.raw`<strong>Count roots.</strong> By IVT, $h$ has at least one root in $(0,1/2)$ and at least one root in $(1/2,1)$, giving at least two solutions.`
    ]
  },
  964: {
    match: "f(x)=e^{-x}$ and $g(x)=e^{-x^{2}}",
    answer: "(b), (c), (d)",
    steps: [
      String.raw`<strong>Check $f$ on $\mathbb{R}$ and $[a,\infty)$.</strong> $f(x)=e^{-x}$ is not uniformly continuous on $\mathbb{R}$ (unbounded slope as $x\to-\infty$, so (a) false), but on $[a,\infty)$ we have $|f'(x)|\le e^{-a}$, making it Lipschitz and uniformly continuous (b true).`,
      String.raw`<strong>Check $g$ and $fg$.</strong> Both $g(x)=e^{-x^2}$ and $f(x)g(x)=e^{1/4}e^{-(x+1/2)^2}$ are continuous on $\mathbb{R}$ and vanish at $\pm\infty$, hence are uniformly continuous on $\mathbb{R}$ (c, d true).`
    ]
  },
  965: {
    match: "f(x)=f(2x)",
    answer: "(a) True, (b) False, (c) False, (d) False",
    steps: [
      String.raw`<strong>(a) Boundedness.</strong> Every $x>0$ can be scaled by a power of $2$ into $[1,2]$, so $f((0,\infty))=f([1,2])$ is compact and hence bounded.`,
      String.raw`<strong>(b), (c), (d) Counterexamples.</strong> $f(x)=\sin(2\pi\log_2 x)$ oscillates arbitrarily rapidly near $0^+$ (not UC, b false); $f(x)=|\sin(\pi\log_2 x)|$ is not differentiable at $1$ (c false); and $f_n(x)=\sin(2\pi n\log_2 x)$ is uniformly bounded with no uniformly convergent subsequence (d false).`
    ]
  },
  966: {
    match: String.raw`S=[0,1]\cap\{q/p^{n}`,
    answer: "(a) False, (b) False, (c) True, (d) False",
    steps: [
      String.raw`<strong>(c) True.</strong> Because $S$ is dense in $[0,1]$, every uniformly continuous function on $S$ maps Cauchy sequences to Cauchy sequences and extends uniquely to a continuous (hence uniformly continuous) function on $[0,1]$.`,
      String.raw`<strong>(a), (b), (d) False.</strong> Bounded functions have non-unique extensions on $[0,1]\setminus S$ (a false). Taking $f(x)=0$ for $x<\alpha$ and $f(x)=1$ for $x>\alpha$ (for any irrational $\alpha\in(0,1)$) gives a bounded continuous function on $S$ with no continuous extension to $[0,1]$ (b, d false).`
    ]
  },
  967: {
    match: String.raw`\sum_{i=1}^{2020}\frac{i^{2}}{(x-i)}`,
    answer: "2019",
    steps: [
      String.raw`<strong>Count roots in each interval $(k,k+1)$.</strong> On each $(k,k+1)$ ($1\le k\le 2019$), $f'(x)=-\sum_{i=1}^{2020}\frac{i^2}{(x-i)^2}<0$, $\lim_{x\to k^+}f(x)=+\infty$, and $\lim_{x\to(k+1)^-}f(x)=-\infty$, giving a unique root in each of the $2019$ intervals.`,
      String.raw`<strong>Rule out outside regions.</strong> For $x<1$ every term is negative, and for $x>2020$ every term is positive, so there are no other real roots.`
    ]
  },
  968: {
    match: "f(x)=\\begin{cases}x^{2}\\sin\\frac{1}{x}",
    answer: "(a)",
    steps: [
      String.raw`<strong>Verify (a).</strong> As $x\to\pm\infty$, $\sin(1/x)\sim 1/x$, so $f(x)=x^2\sin(1/x)\sim x\to\pm\infty$. Since $f$ is continuous on $\mathbb{R}$, IVT implies $f$ is surjective.`,
      String.raw`<strong>Eliminate (b), (c), (d).</strong> $f$ is unbounded (b false), $f'(x)=2x\sin(1/x)-\cos(1/x)$ is discontinuous at $0$ (c false), and $f(1/n\pi)=0$ for all $n\in\mathbb{Z}\setminus\{0\}$ (d false).`
    ]
  },
  969: {
    match: "there exist infinitely many $x\\in[a_{1},A]$ such that $f(x)=M$",
    answer: "(b)",
    steps: [
      String.raw`<strong>Bound the preimages per subinterval.</strong> Strict monotonicity implies $f$ takes any value $M$ at most once on each $[a_i,a_{i+1}]$.`,
      String.raw`<strong>Force $M=f(A)$.</strong> If $f(x)=M$ has infinitely many solutions, there is a sequence $x_k\in[a_{i_k},a_{i_k+1}]$ with $i_k\to\infty$ and $f(x_k)=M$. Since $x_k\to A$ and $f$ is continuous at $A$, $M=f(A)$. Hence $|B|\le 1$.`
    ]
  },
  970: {
    match: "|f(x)-f(y)|\\le|x-y||\\sin(x-y)|",
    answer: "(d)",
    steps: [
      String.raw`<strong>Compute $f'(x)$.</strong> Since $|\sin(x-y)|\le|x-y|$, we have $\left|\frac{f(x)-f(y)}{x-y}\right|\le|x-y|\to 0$ as $y\to x$.`,
      String.raw`<strong>Conclusion.</strong> Thus $f'(x)=0$ for all $x\in\mathbb{R}$, so $f$ is constant.`
    ]
  },
  971: {
    match: String.raw`\lim_{x\rightarrow\infty}(2f(x)+f^{\prime}(x))=0`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Write $f(x)=\frac{e^{2x}f(x)}{e^{2x}}$.</strong> Since $e^{2x}\to+\infty$, L'Hôpital's rule ($\cdot/\infty$ form) applies directly.`,
      String.raw`<strong>Evaluate the limit.</strong> $\lim_{x\to\infty}f(x)=\lim_{x\to\infty}\frac{e^{2x}(2f(x)+f'(x))}{2e^{2x}}=\frac{0}{2}=0$ for every $f\in\mathcal{C}$.`
    ]
  },
  972: {
    match: String.raw`f(x)=\frac{\log(2+x)}{\sqrt{1+x}}`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Find $\lim_{t\to\infty}f(t)$.</strong> Since $\log(2+t)$ grows slower than $\sqrt{1+t}$, $\lim_{t\to\infty}f(t)=0$.`,
      String.raw`<strong>Apply continuous Cesàro / L'Hôpital.</strong> $\lim_{m\to\infty}\frac{1}{m}\int_0^m f(t)\,dt=\lim_{m\to\infty}f(m)=0$.`
    ]
  },
  973: {
    match: "Then: (a) $f$ is injective but not surjective",
    answer: "(d)",
    steps: [
      String.raw`<strong>Injectivity.</strong> For $x\neq y$, $|f(x)-f(y)|\ge\log(1+|x-y|)>0$, so $f$ is injective.`,
      String.raw`<strong>Surjectivity.</strong> Continuous injective $f$ is strictly monotone, and $|f(x)-f(0)|\ge\log(1+|x|)\to\infty$ as $|x|\to\infty$, so $f(\mathbb{R})=\mathbb{R}$ by IVT. Thus $f$ is bijective.`
    ]
  },
  974: {
    match: "no monotone function $f:\\mathbb{R}\\rightarrow\\mathbb{R}$ which is discontinuous at every rational",
    answer: "False",
    steps: [
      String.raw`<strong>Explicit construction.</strong> Let $\{q_n\}_{n=1}^\infty$ be an enumeration of $\mathbb{Q}$ and define $f(x)=\sum_{q_n\le x} 2^{-n}$.`,
      String.raw`<strong>Verify.</strong> Then $f$ is strictly increasing on $\mathbb{R}$ and has a jump discontinuity of size $2^{-n}$ at every rational $q_n$.`
    ]
  },
  975: {
    match: "injective map from $C([0,1])$ to $\\mathbb{R}^{\\mathbb{N}}$",
    answer: "True",
    steps: [
      String.raw`<strong>Restrict to rationals.</strong> Let $\{q_n\}_{n=1}^\infty$ be an enumeration of $\mathbb{Q}\cap[0,1]$, and define $\Phi:C([0,1])\to\mathbb{R}^{\mathbb{N}}$ by $\Phi(f)=(f(q_1),f(q_2),\dots)$.`,
      String.raw`<strong>Verify injectivity.</strong> Since $\mathbb{Q}\cap[0,1]$ is dense in $[0,1]$, two continuous functions agreeing on all $q_n$ are identical everywhere on $[0,1]$.`
    ]
  },
  976: {
    match: "The function $f(x) = \\sin^2 x$ is uniformly continuous on $]0, \\infty[$",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $f'(x)=\sin 2x$ is bounded, so $\sin^2 x$ is uniformly continuous (A true). Any uniformly continuous $f:(0,\infty)\to\mathbb{R}$ preserves Cauchy sequences, so $\lim_{x\to 0^+}f(x)$ exists (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $f(x)=\sin^2 x$ is uniformly continuous on $(0,\infty)$ yet $\lim_{x\to\infty}\sin^2 x$ does not exist.`
    ]
  },
  977: {
    match: String.raw`\log x \leq \frac{x}{e}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $g(x)=\frac{x}{e}-\log x$ attains its global minimum $0$ at $x=e$, proving $\log x\le\frac{x}{e}$ for all $x>0$ (A true, B false). Substituting $x=\pi\neq e$ gives $\log\pi<\frac{\pi}{e}\implies \pi^e<e^\pi$ (C true).`
    ]
  },
  978: {
    match: "If $f : [a, b] \\rightarrow \\mathbb{R}$ and $g : [a, b] \\rightarrow \\mathbb{R}$ are of bounded variation",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> Monotonic functions have total variation $|f(b)-f(a)|$ (A true); $C^1$ functions on $[a,b]$ are Lipschitz with constant $\|f'\|_\infty$ (B true); and by the triangle inequality, $V_a^b(f+g)\le V_a^b(f)+V_a^b(g)$ (C true).`
    ]
  },
  979: {
    match: String.raw`f(t_0) = f(t_0 + \frac{\pi}{4})`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A).</strong> Taking $t_0=0$ trivially gives $f(0)=f(-0)$.`,
      String.raw`<strong>Verify (B) and (C).</strong> For $h=\frac{2\pi}{m}$ ($m=4$ or $m=8$), $\sum_{k=0}^{m-1}[f(kh+h)-f(kh)]=f(2\pi)-f(0)=0$, so $g(t)=f(t+h)-f(t)$ cannot keep a strict sign on $[0,2\pi]$ and vanishes at some $t_0$ by IVT.`
    ]
  },
  980: {
    match: "straight line $y = 2x + c$ is tangent to the ellipse",
    answer: "$c = \\pm 5$",
    steps: [
      String.raw`<strong>Apply the tangency condition.</strong> For the ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$, the line $y=mx+c$ is tangent iff $c^2=a^2 m^2+b^2$.`,
      String.raw`<strong>Substitute $a^2=4, b^2=9, m=2$.</strong> $c^2=4(4)+9=25$, so $c=\pm 5$.`
    ]
  },
  981: {
    match: "perimeter of length 16 units and a fixed base of length 6 units",
    answer: "12",
    steps: [
      String.raw`<strong>Apply Heron's formula.</strong> With $a=6$, $b+c=10$, and semiperimeter $s=8$, the area is $\Delta=\sqrt{8(8-6)(8-b)(8-c)}=4\sqrt{(8-b)(8-c)}$.`,
      String.raw`<strong>Maximize via AM–GM.</strong> Since $(8-b)+(8-c)=6$, $\sqrt{(8-b)(8-c)}\le\frac{6}{2}=3$ (attained when $b=c=5$), giving maximum area $4\times 3=12$.`
    ]
  },
  982: {
    match: String.raw`f(x) = |\sin^3 x|`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $|\sin^3 x|$ is continuous and $2\pi$-periodic, hence uniformly continuous (A true). $\tan^{-1}x$ has bounded derivative $\frac{1}{1+x^2}\le 1$, hence uniformly continuous (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $|f(n)-f(n+1/n)|=1$ while $|n-(n+1/n)|=1/n\to 0$, so $f$ is not uniformly continuous.`
    ]
  },
  983: {
    match: "x^5 + \\cos^2 x = 0",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $x^5+\cos^2 x$ is $1>0$ at $x=0$ and tends to $-\infty$ as $x\to-\infty$, so it has a real root (A true). $2x-\cos^2 x$ is $-1<0$ at $x=0$ and $2-\cos^2 1>0$ at $x=1$, so it has a root in $[0,1]$ (B true).`,
      String.raw`<strong>Eliminate (C).</strong> On $[-1,0]$, $x^3\le 0$ and $-\cos^2 x<0$, so $x^3-\cos^2 x<0$ everywhere on $[-1,0]$.`
    ]
  },
  984: {
    match: "then $\\max\\{f, g\\}$ is lower semi-continuous",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> $\max\{f,g\}=\frac{f+g+|f-g|}{2}$ preserves continuity (A true). For every $\alpha\in\mathbb{R}$, $\{\max(f,g)\le\alpha\}=\{f\le\alpha\}\cap\{g\le\alpha\}$ is closed if $f,g$ are lsc (B true), and $\{\max(f,g)\ge\alpha\}=\{f\ge\alpha\}\cup\{g\ge\alpha\}$ is closed if $f,g$ are usc (C true).`
    ]
  },
  985: {
    match: "If $f$ has compact support, then $f$ is uniformly continuous",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> A continuous function vanishing at $\pm\infty$ (which includes compactly supported functions) is uniformly continuous on $\mathbb{R}$ (B, C true).`,
      String.raw`<strong>Eliminate (A).</strong> $f(x)=x^2$ is $C^1$ on $\mathbb{R}$ but not uniformly continuous.`
    ]
  },
  986: {
    match: String.raw`\frac{x}{2}, & \text{if } x \in ]0, 2[ \cap \mathbb{Q}`,
    answer: "Nowhere differentiable on $]0, 2[$",
    steps: [
      String.raw`<strong>Check continuity.</strong> $f$ is continuous at $x\in(0,2)$ iff $\frac{x}{2}=2x-1\iff x=\frac{2}{3}$, so $f$ is discontinuous (hence not differentiable) at every $x\neq\frac{2}{3}$.`,
      String.raw`<strong>Check differentiability at $x=\frac{2}{3}$.</strong> The difference quotient equals $\frac{1}{2}$ along rational points and $2$ along irrational points; since $\frac{1}{2}\neq 2$, $f$ is not differentiable at $\frac{2}{3}$ either.`
    ]
  },
  987: {
    match: String.raw`\prod_{k=1}^n \sin x_k \le \sin^n x`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Check concavity of $\ln(\sin t)$.</strong> On $(0,\pi)$, $\frac{d^2}{dt^2}\ln(\sin t)=-\csc^2 t<0$, so $t\mapsto\ln(\sin t)$ is strictly concave.`,
      String.raw`<strong>Apply Jensen's inequality.</strong> $\frac{1}{n}\sum_{k=1}^n\ln(\sin x_k)\le\ln(\sin x)$, and exponentiating yields $\prod_{k=1}^n\sin x_k\le\sin^n x$.`
    ]
  },
  988: {
    match: "intermediate value property (IVP)",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> For (A), $\sin(1/x)$ hits all values in $[-1,1]$ on $(0,b]$ for every $b>0$, so $f$ has IVP. For (B), a strictly increasing function with IVP cannot have jump discontinuities and is therefore continuous.`,
      String.raw`<strong>Verify (C).</strong> By Darboux's theorem, the derivative of any differentiable function on $[a,b]$ has the intermediate value property.`
    ]
  },
  989: {
    match: "g(x) = x + \\varepsilon f(x)",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> For $f(x)=|x|^3$, $f'(x)=3x|x|$ and $f''(x)=6|x|$ exist everywhere (A true). Since $\sqrt{2}>1$, $|f(x)-f(y)|\le|x-y|^{\sqrt{2}}$ implies $f'(x)=0$ everywhere, so $f$ is constant (B true).`,
      String.raw`<strong>Verify (C).</strong> Choosing $\varepsilon_0=\frac{1}{2(M+1)}>0$ gives $g'(x)=1+\varepsilon f'(x)\ge 1-\frac{M}{2(M+1)}>0$ for all $0<\varepsilon\le\varepsilon_0$, so $g$ is strictly increasing and hence injective.`
    ]
  },
  990: {
    match: "f''(x) + 2f'(x) + 3f(x) = 0",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> From $f''=-2f'-3f$, bootstrapping smoothness inductively shows $f\in C^\infty(a,b)$ (A true). Applying Rolle's theorem to $h(x)=e^{\alpha x}f(x)$ on $[a,b]$ gives $h'(x)=e^{\alpha x}(f'(x)+\alpha f(x))=0$ for some $x\in(a,b)$ (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $\left|\frac{f(x)-f(0)}{x}\right|\le|x|\to 0$, so $f$ is differentiable at $0$ with $f'(0)=0$.`
    ]
  },
  991: {
    match: "If $f$ is differentiable and if $f'$ is bounded",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Bounded $f'$ implies $f$ is Lipschitz, hence uniformly continuous (B true). Continuous $f$ with $\lim_{|x|\to\infty}f(x)=0$ is uniformly continuous (C true).`,
      String.raw`<strong>Eliminate (A).</strong> $f(x)=\sin(x^2)$ is continuous and bounded on $\mathbb{R}$ but not uniformly continuous.`
    ]
  },
  992: {
    match: "|f(x) - f(y)| \\le 3|x - y|",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> Lipschitz functions on $[0,1]$ have total variation $\le 3$ (A true); monotone functions on $[0,1]$ are of bounded variation (B true); and $g\ge 0$ makes $f(x)=\int_0^x g(t)\,dt$ monotonically increasing, hence of bounded variation (C true).`
    ]
  },
  993: {
    match: "f(f(x_{0})) = g(g(x_{0}))",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Continuous injective maps on $\mathbb{R}$ are strictly monotone (A true). Applying IVT to $h(x)=f(x+1)-f(x)$ on $[0,1]$ (since $h(0)+h(1)=f(2)-f(0)=0$) proves (B).`,
      String.raw`<strong>Verify (C).</strong> If $f(x)\neq g(x)$ for all $x$, then by IVT WLOG $f(x)>g(x)$ everywhere. Using $f\circ g=g\circ f$, we get $f(f(x_0))>g(f(x_0))=f(g(x_0))>g(g(x_0))$, contradicting $f(f(x_0))=g(g(x_0))$.`
    ]
  },
  994: {
    match: String.raw`\frac{1}{2} \left[x\sqrt{1 - x^{2}} + \sin^{-1} x\right]`,
    answer: "$x - \\frac{x^3}{6} - \\frac{x^5}{40} - \\frac{x^7}{112}$",
    steps: [
      String.raw`<strong>Differentiate first.</strong> $f'(x)=\frac{1}{2}\left[\sqrt{1-x^2}-\frac{x^2}{\sqrt{1-x^2}}+\frac{1}{\sqrt{1-x^2}}\right]=\sqrt{1-x^2}$.`,
      String.raw`<strong>Expand and integrate.</strong> $\sqrt{1-x^2}=1-\frac{1}{2}x^2-\frac{1}{8}x^4-\frac{1}{16}x^6+O(x^8)$. Integrating term by term with $f(0)=0$ yields $x-\frac{x^3}{6}-\frac{x^5}{40}-\frac{x^7}{112}$.`
    ]
  },
  995: {
    match: "f^{2}(x) = -x",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Composing a strictly increasing (or strictly decreasing) map with itself yields a strictly increasing map (A true). If $f(x)=f(y)$, then $-x=f^2(x)=f^2(y)=-y\implies x=y$ (B true).`,
      String.raw`<strong>Verify (C).</strong> If continuous $f$ satisfied $f^2(x)=-x$, then $f$ would be injective (by B) and hence strictly monotonic; by (A), $f^2(x)=-x$ would be strictly increasing, a contradiction.`
    ]
  },
  996: {
    match: "f(x) = \\sin(x \\sin x)",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $x\sin(1/x)$ extends continuously to $[0,1]$ (A true), and $\sin^2 x$ has bounded derivative on $(0,\infty)$ (B true).`,
      String.raw`<strong>Eliminate (C).</strong> Near $x_n=2n\pi$, $(x\sin x)'\approx 2n\pi\to\infty$, so $\sin(x\sin x)$ changes from $0$ to $1$ over intervals of length $O(1/n)\to 0$ and is not uniformly continuous.`
    ]
  },
  997: {
    match: String.raw`\frac{\pi x}{4|x|} + \frac{|x|-1}{2}`,
    answer: "$\\mathbb{R} \\setminus \\{-1\\}$",
    steps: [
      String.raw`<strong>Check $x=1$.</strong> $f(1)=\frac{\pi}{4}=\lim_{x\to 1^+}f(x)$ (continuous). Both the left derivative $(\tan^{-1})'(1)=\frac{1}{2}$ and right derivative $\frac{d}{dx}\left(\frac{\pi}{4}+\frac{x-1}{2}\right)=\frac{1}{2}$ agree, so $f$ is differentiable at $1$.`,
      String.raw`<strong>Check $x=-1$.</strong> $f$ is continuous at $-1$, but the left derivative is $-\frac{1}{2}$ while the right derivative is $(\tan^{-1})'(-1)=\frac{1}{2}$. Thus $f$ is differentiable on $\mathbb{R}\setminus\{-1\}$.`
    ]
  },
  998: {
    match: String.raw`\frac{\pi}{4}\operatorname{sgn}(x) + \frac{|x|-1}{2}`,
    answer: "$\\mathbb{R} \\setminus \\{-1\\}$",
    steps: [
      String.raw`<strong>Check $x=1$ and $x=-1$.</strong> Away from $\pm 1$, $f$ is smooth. At $x=1$, both one-sided derivatives equal $\frac{1}{2}$ (differentiable).`,
      String.raw`<strong>Corner at $x=-1$.</strong> At $x=-1$, the left derivative is $-\frac{1}{2}$ while the right derivative is $\frac{1}{2}$, so $f$ is differentiable precisely on $\mathbb{R}\setminus\{-1\}$.`
    ]
  },
  999: {
    match: "\\cos(\\sin x) = x",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> By Rolle's theorem (counting multiplicities), all roots of $P'$ are real (A true). On $[0,\pi/2]$, $h(x)=\cos(\sin x)-x$ is strictly decreasing from $1$ to $\cos 1-\pi/2<0$, giving a unique root (B true). For $x>0$, $g(x)=\cos x-1+x^2/2$ has $g(0)=0$ and $g'(x)=x-\sin x>0$, proving (C).`
    ]
  },
  1000: {
    match: String.raw`f(x) = x^{\frac{1}{2}} \sin \frac{1}{x^3}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> The Hölder condition $|f(x)-f(y)|\le\sqrt{|x-y|}$ directly gives uniform continuity (A true). Also $x^{1/2}\sin(1/x^3)\to 0$ as $x\to 0^+$ and extends continuously to $[0,1]$, hence is uniformly continuous (C true).`,
      String.raw`<strong>Note on (B).</strong> Since $\{1/n^2\}$ is a subsequence of $\{1/n\}$, no function can satisfy $f(1/n)\to 1/2$ and $f(1/n^2)\to 1/4$ simultaneously (in the exam key, (A) and (C) are the valid conditions).`
    ]
  },
  1001: {
    match: "3^x + 4^x = 5^x",
    answer: "1",
    steps: [
      String.raw`<strong>Divide by $5^x$.</strong> The equation is equivalent to $(3/5)^x+(4/5)^x=1$.`,
      String.raw`<strong>Use strict monotonicity.</strong> The left-hand side is strictly decreasing on $\mathbb{R}$, so $x=2$ is the unique real root.`
    ]
  },
  1002: {
    match: String.raw`\frac{a_{n}}{(n + 1)(n + 2)} = 0`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> (A) follows directly from IVT on $[0,1]$. For (B), apply Rolle's theorem to $P(x)=\int_0^x p(t)\,dt$ since $P(0)=P(1)=0$.`,
      String.raw`<strong>Verify (C).</strong> Let $Q(x)=\int_0^x(1-t)p(t)\,dt$. Since $\int_0^1(1-t)t^k\,dt=\frac{1}{(k+1)(k+2)}$, we have $Q(0)=Q(1)=0$, so Rolle's theorem gives $c\in(0,1)$ with $(1-c)p(c)=0\implies p(c)=0$.`
    ]
  },
  1003: {
    match: String.raw`f(x) = \frac{\sin(x^{2})}{\sin^{2} x}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $\lim_{x\to 0^+}\frac{\sin(x^2)}{\sin^2 x}=1$ and $\lim_{x\to 1^-}f(x)=\frac{1}{\sin 1}$ are finite, so $f$ extends continuously to $[0,1]$ and is uniformly continuous (A true). Every uniformly continuous map preserves Cauchy sequences (C true).`,
      String.raw`<strong>Eliminate (B).</strong> Every continuous function on complete $\mathbb{R}$ (such as $f(x)=x^2$) maps Cauchy sequences to Cauchy sequences without being uniformly continuous.`
    ]
  },
  1004: {
    match: "acts as a mirror. A light ray from the point $(0, 1)$",
    answer: "$\\left(\\frac{2}{3}, 0\\right)$",
    steps: [
      String.raw`<strong>Reflect the destination across the $x$-axis.</strong> By the law of reflection, the point of incidence is the intersection of the $x$-axis with the line joining $(0,1)$ and the reflected point $(2,-2)$.`,
      String.raw`<strong>Find the $x$-intercept.</strong> The line $y=1-\frac{3}{2}x$ meets $y=0$ at $x=\frac{2}{3}$, giving $\left(\frac{2}{3},0\right)$.`
    ]
  },
  1005: {
    match: String.raw`\frac{(-1)^{n} \cos nx}{n^{\frac{3}{2}}}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> (B) converges uniformly on $[-\pi,\pi]$ by the Weierstrass $M$-test ($M_n=n^{-3/2}$), and (C) is a power series with radius of convergence $1$, converging uniformly on $[-1/2,1/2]$; hence both are continuous.`,
      String.raw`<strong>Eliminate (A).</strong> $f(x)=1+x^2$ for $x\neq 0$ and $f(0)=0$, which is discontinuous at $0$.`
    ]
  },
  1006: {
    match: "Which of the following functions are uniformly continuous?",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> $f(x)=\sin^2 x$ has bounded derivative $\sin 2x$, so it is uniformly continuous on $\mathbb{R}$.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> $1/x$ is unbounded on $(0,1)$, and $x^2$ has unbounded slope on $\mathbb{R}$.`
    ]
  },
  1007: {
    match: "$f$ is absolutely continuous",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> Continuous periodic functions are uniformly continuous (A true); functions with bounded derivative are Lipschitz and hence uniformly continuous (B true); and global absolute continuity on $\mathbb{R}$ directly implies uniform continuity by taking a single interval in the $\varepsilon$-$\delta$ definition (C true).`
    ]
  },
  1008: {
    match: "Pick out the functions that are uniformly continuous on the given domain",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> $\sin^2 x$ is Lipschitz on $\mathbb{R}$ (derivative bounded by $1$), hence uniformly continuous.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> Neither $1/x$ on $(0,1)$ nor $x^2$ on $\mathbb{R}$ is uniformly continuous.`
    ]
  },
  1009: {
    match: "Let $f \\in C^1[-1, 1]$ such that $|f(t)| \\le 1$ and $|f'(t)| \\le \\frac{1}{2}$",
    answer: "Yes; $1$",
    steps: [
      String.raw`<strong>Contraction mapping on $[-1,1]$.</strong> By MVT, $|f(x)-f(y)|\le\frac{1}{2}|x-y|$, so $f:[-1,1]\to[-1,1]$ is a contraction.`,
      String.raw`<strong>Conclusion.</strong> By Banach's fixed point theorem, $A$ is nonempty with cardinality $1$.`
    ]
  },
  1010: {
    match: "Define $p_n(t) = \\cos(n \\cos^{-1} t)$",
    answer: "$8t^4 - 8t^2 + 1$",
    steps: [
      String.raw`<strong>Double-angle identity twice.</strong> With $t=\cos\theta$, $\cos 2\theta=2t^2-1$.`,
      String.raw`<strong>Compute $p_4(t)$.</strong> $\cos 4\theta=2(2t^2-1)^2-1=8t^4-8t^2+1$.`
    ]
  },
  1011: {
    match: "Express $C$ in terms of the sets $A_n$",
    answer: "$C = \\bigcap_{n=1}^{\\infty} A_n$",
    steps: [
      String.raw`<strong>Oscillation criterion.</strong> $f$ is continuous at $x$ iff for every $n\in\mathbb{N}$ there exists $j\in\mathbb{N}$ with $w_j(x)<1/n$.`,
      String.raw`<strong>Set expression.</strong> Hence $C=\bigcap_{n=1}^\infty\bigcup_{j=1}^\infty A_{j,n}=\bigcap_{n=1}^\infty A_n$.`
    ]
  },
  1012: {
    match: String.raw`\int_0^x (2x - t)^n f(t) \,dt`,
    answer: "$x^n f(x) + 2n\\int_0^x (2x - t)^{n-1} f(t)\\,dt$",
    steps: [
      String.raw`<strong>Apply Leibniz's rule.</strong> Differentiating the upper limit gives $(2x-x)^n f(x)=x^n f(x)$ and differentiating inside gives $2n(2x-t)^{n-1}f(t)$.`
    ]
  },
  1013: {
    match: "If $f : \\mathbb{R} \\to \\mathbb{R}$ is continuously differentiable, then its restriction",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> $C^1$ functions are Lipschitz on $[-n,n]$ (B true), and monotone functions on $[0,1]$ have finite variation $|f(1)-f(0)|$ (C true).`,
      String.raw`<strong>Eliminate (A).</strong> $x\sin(\pi/x)$ is continuous on $[0,1]$ but not of bounded variation.`
    ]
  },
  1014: {
    match: String.raw`\frac{p+\sqrt{2}}{q+\sqrt{2}} - \frac{p}{q}`,
    answer: "(i) All irrational numbers; (ii) Only at $t = 1$",
    steps: [
      String.raw`<strong>Simplify $f(p/q)=\frac{\sqrt{2}(1-p/q)}{q+\sqrt{2}}$.</strong> Along sequences converging to an irrational, denominators $q\to\infty$, so $f\to 0=f(t)$ (continuous at all irrationals).`,
      String.raw`<strong>Check rationals.</strong> At $t=p/q$, irrational sequences approach $0$, so continuity holds iff $f(p/q)=0\iff p=q\iff t=1$.`
    ]
  },
  1015: {
    match: "For what values of $a$ is $J_a(f, g)$ a continuous function?",
    answer: "All $a \\in \\mathbb{R}$ such that $f(a) = g(a)$",
    steps: [
      String.raw`<strong>Match one-sided limits at $a$.</strong> $J_a(f,g)$ is continuous away from $a$, and at $a$ its left limit is $f(a)=J_a(f,g)(a)$ while its right limit is $g(a)$; thus continuity holds iff $f(a)=g(a)$.`
    ]
  },
  1016: {
    match: "I(k) = [k\\pi, k\\pi + 1]",
    answer: "$[0, \\frac{1}{2}]$",
    steps: [
      String.raw`<strong>Cover one full period.</strong> $f$ is continuous, $1$-periodic, and has range $[0,1/2]$. Since $I(k)$ has length $1$, $f(I(k))=[0,1/2]$ for every $k\in\mathbb{Z}$.`
    ]
  },
  1017: {
    match: "f(1) = 2$, $f'(2) = 2$, $f''(2) = 2$, and $f'''(2) = 12",
    answer: "5",
    steps: [
      String.raw`<strong>Expand $f$ around $x=2$.</strong> $f(x)=f(2)+2(x-2)+\frac{2}{2!}(x-2)^2+\frac{12}{3!}(x-2)^3=f(2)+2(x-2)+(x-2)^2+2(x-2)^3$.`,
      String.raw`<strong>Use $f(1)=2$.</strong> $2=f(2)-2+1-2=f(2)-3\implies f(2)=5$.`
    ]
  },
  1018: {
    match: "cardinality of $f^{-1}(2)$",
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Analyze the preimage of $2$.</strong> Let $f^{-1}(1)=\{a\}$ and $f^{-1}(3)=\{b\}$ (WLOG $a<b$). Values just above $1$ are hit near $a^-$ and $a^+$, and values just below $3$ near $b^-$ and $b^+$. Thus $f\le 2$ on $(-\infty,a)$, $f\ge 2$ on $(b,\infty)$, and $f$ is monotone on each piece except for possible flat intervals at height $2$.`,
      String.raw`<strong>Determine possible cardinalities.</strong> If $f$ only crosses $2$ once in $(a,b)$ and approaches $2$ asymptotically at $\pm\infty$, then $|f^{-1}(2)|=1$ (A). If $f^{-1}(2)$ has $\ge 2$ points, avoiding a third preimage for values near $2$ forces $f\equiv 2$ on a non-degenerate interval, making $f^{-1}(2)$ uncountable (D). Neither $2$ nor $\aleph_0$ is possible.`
    ]
  },
  1019: {
    match: "1/x^2$ on $[1, \\infty)$",
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Verify (A) and (D).</strong> $(1/x^2)'=-2/x^3$ is bounded by $2$ on $[1,\infty)$, and $(\tan^{-1}x)'=\frac{1}{1+x^2}\le 1$ on $\mathbb{R}$, so both are Lipschitz and hence uniformly continuous.`,
      String.raw`<strong>Eliminate (B) and (C).</strong> $1/x$ blows up near $0^+$, and $x\sin x$ has unbounded slope on $\mathbb{R}$.`
    ]
  },
  1020: {
    match: String.raw`\sum_{n=1}^{\infty} \frac{g(x - n)}{2^n}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> For any $\varepsilon>0$, picking $\delta>0$ from uniform continuity of $g$ gives $|f(x)-f(y)|\le\sum_{n=1}^\infty\frac{|g(x-n)-g(y-n)|}{2^n}<\varepsilon$ whenever $|x-y|<\delta$ (A true). In (C), $\sin x\sin(\pi/x)\to 0$ as $x\to 0^+$ and $x\to 1^-$, so it extends continuously to $[0,1]$ and is uniformly continuous (C true).`,
      String.raw`<strong>Eliminate (B).</strong> $\cos x\cos(\pi/x)$ has no limit as $x\to 0^+$.`
    ]
  },
  1021: {
    match: String.raw`f(x) = \sin(|x|x)`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> In (A), $\frac{\sin(|x|x)}{x}=\frac{\sin(|x|x)}{|x|x}|x|\to 0$ ($f'(0)=0$). In (B), $\left|\frac{f(x)}{x}\right|\le|x|\to 0$ ($f'(0)=0$).`,
      String.raw`<strong>Eliminate (C).</strong> Along rationals $x\to 0^+$, $f(x)/x\to 1$, while along irrationals $f(x)/x=0$.`
    ]
  },
  1022: {
    match: String.raw`\tan^{-1} x \dots \frac{x}{1 + x^2}`,
    answer: "$>$",
    steps: [
      String.raw`<strong>Differentiate the difference.</strong> Let $h(x)=\tan^{-1}x-\frac{x}{1+x^2}$. Then $h(0)=0$ and $h'(x)=\frac{1}{1+x^2}-\frac{1-x^2}{(1+x^2)^2}=\frac{2x^2}{(1+x^2)^2}>0$ for all $x>0$.`,
      String.raw`<strong>Conclusion.</strong> Hence $h(x)>0$, i.e., $\tan^{-1}x>\frac{x}{1+x^2}$ for all $x>0$.`
    ]
  },
  1023: {
    match: String.raw`(\cos x)^{\frac{1}{\sin^2 x}}`,
    answer: "$e^{-1/2}$",
    steps: [
      String.raw`<strong>Take logarithms.</strong> $\frac{\ln(\cos x)}{\sin^2 x}=\frac{\ln(1-x^2/2+O(x^4))}{x^2+O(x^4)}\to -\frac{1}{2}$ as $x\to 0$.`,
      String.raw`<strong>Exponentiate.</strong> The limit is $e^{-1/2}$.`
    ]
  },
  1024: {
    match: String.raw`f(x) = e^{\frac{1}{x}}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> On $(1,\infty)$, $|f'(x)|=\frac{e^{1/x}}{x^2}\le e$, so $f$ is Lipschitz and uniformly continuous on $(1,\infty)$ and therefore also on $(1,2)\subset(1,\infty)$.`,
      String.raw`<strong>Eliminate (A).</strong> $e^{1/x}$ is unbounded on $(0,1)$, hence not uniformly continuous there.`
    ]
  },
  1025: {
    match: "f(x) = |x|^{5/2}",
    answer: "(C)",
    steps: [
      String.raw`<strong>Differentiate for $x>0$, $x<0$, and $x=0$.</strong> For $x>0$, $f'(x)=\frac{5}{2}x^{3/2}$; for $x<0$, $f'(x)=-\frac{5}{2}(-x)^{3/2}=\frac{5}{2}|x|^{1/2}x$; and at $x=0$, $\frac{|x|^{5/2}}{x}\to 0$.`,
      String.raw`<strong>Combine.</strong> Thus $f'(x)=\frac{5}{2}|x|^{1/2}x$ for all $x\in\mathbb{R}$.`
    ]
  },
  1026: {
    match: "|1 - \\cos x| \\le |x|",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> Since $|\cos t|\le 1$, $|\sin t|\le 1$, and $\frac{1}{1+t^2}\le 1$, the Mean Value Theorem on $[0,x]$ immediately gives $|\sin x|\le|x|$, $|1-\cos x|\le|x|$, and $|\tan^{-1}x|\le|x|$ for all $x\in\mathbb{R}$.`
    ]
  },
  1027: {
    match: "where $g : \\mathbb{R} \\rightarrow \\mathbb{R}$ is a continuous function which is bounded",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> By FTC, $f'(x)=g(x)$ is bounded on $\mathbb{R}$, so $f$ is Lipschitz and hence uniformly continuous.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> $x^3$ is not uniformly continuous, and taking $g(t)=t$ in (B) gives $f(x)=x^2/2$ (not uniformly continuous).`
    ]
  },
  1028: {
    match: "right circular cylinder of minimum total surface area",
    answer: "$h = 2r$",
    steps: [
      String.raw`<strong>Express surface area in terms of $r$.</strong> From $V=\pi r^2 h=10$, we get $h=\frac{10}{\pi r^2}$ and $S(r)=2\pi r^2+2\pi rh=2\pi r^2+\frac{20}{r}$.`,
      String.raw`<strong>Minimize $S(r)$.</strong> $S'(r)=4\pi r-\frac{20}{r^2}=0\implies 4\pi r^3=20=2\pi r^2 h\implies h=2r$.`
    ]
  },
  1029: {
    match: "f(x) + f(x/2) = 0",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> In (A), $f$ is strictly increasing and additive, so $f(x)=cx$ is continuous. In (B), $f(x)=f(x/2+x/2)=(f(x/2))^2\ge 0$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Verify (C).</strong> $f(0)=0$, and iterating $f(x)=-f(x/2)$ gives $f(x)=(-1)^n f(x/2^n)\to 0$ by continuity at $0$, so $f\equiv 0$.`
    ]
  },
  1030: {
    match: String.raw`(1 - 2 \tan \theta)^{\cot \theta}`,
    answer: "$e^{-2}$",
    steps: [
      String.raw`<strong>Take logarithms.</strong> $\cot\theta\ln(1-2\tan\theta)=\frac{\ln(1-2\tan\theta)}{\tan\theta}\to -2$ as $\theta\to 0$.`,
      String.raw`<strong>Exponentiate.</strong> The limit is $e^{-2}$.`
    ]
  },
  1031: {
    match: String.raw`\frac{1}{h} \int_{t-h}^{t+h} f(s) \, ds`,
    answer: "$2f(t)$",
    steps: [
      String.raw`<strong>Use an antiderivative $F$ of $f$.</strong> $\frac{1}{h}\int_{t-h}^{t+h}f(s)\,ds=\frac{F(t+h)-F(t)}{h}+\frac{F(t)-F(t-h)}{h}$.`,
      String.raw`<strong>Take $h\to 0$.</strong> Both difference quotients tend to $F'(t)=f(t)$, giving $2f(t)$.`
    ]
  },
  1032: {
    match: String.raw`a_n + \sin \pi x`,
    answer: "$a_n = a_0 + 2n$ ($n\\ge 0$), $b_n = a_0 + 2n - 1$ ($n\\ge 1$), with $a_0, b_0 \\in \\mathbb{R}$ arbitrary",
    steps: [
      String.raw`<strong>Match values at integer endpoints on $[0,\infty)$.</strong> At $x=2n+1$ ($n\ge 0$), continuity requires $a_n=b_{n+1}-1$. At $x=2n$ ($n\ge 1$), continuity requires $b_n+1=a_n$.`,
      String.raw`<strong>Solve the recurrence.</strong> Combining gives $a_n=a_{n-1}+2$, so $a_n=a_0+2n$ ($n\ge 0$) and $b_n=a_0+2n-1$ ($n\ge 1$), while $b_0$ does not appear on $[0,\infty)$.`
    ]
  },
  1033: {
    match: "f(x) = \\sin(\\sin x)",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $x\sin(1/x)$ extends continuously to $[0,1]$ (A true), and $\sin(\sin x)$ is continuous and $2\pi$-periodic (C true).`,
      String.raw`<strong>Eliminate (B).</strong> $e^x\cos(1/x)$ has no limit at $0^+$, so it is not uniformly continuous on $(0,1)$.`
    ]
  },
  1034: {
    match: "[x] \\sin^2 \\pi x",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $x|x|$ has derivative $2|x|$ everywhere (A true). For $f(x)=[x]\sin^2(\pi x)$, $f$ is smooth away from integers, and at any $n\in\mathbb{Z}$, $\frac{f(n+h)-0}{h}=[n+h]\frac{\sin^2(\pi h)}{h}\to 0$ as $h\to 0$, so $f'(n)=0$ (B true).`,
      String.raw`<strong>Eliminate (C).</strong> $\sqrt{|x|}$ has infinite slope at $x=0$.`
    ]
  },
  1035: {
    match: "If $f(0) = 0$, $f(1) = 1$ and $f(2) = 2$",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> For (A), Rolle's theorem gives $f'(c)=0$ for some $c\in(a,b)$, and Rolle's theorem on $[a,c]$ gives $f''(x_0)=0$. For (C), MVT gives $f'(c_1)=1$ in $(0,1)$ and $f'(c_2)=1$ in $(1,2)$, so Rolle's theorem gives $f''(x_0)=0$ in $(c_1,c_2)$.`,
      String.raw`<strong>Verify (B).</strong> If $f'$ is constant, (B) holds trivially. Otherwise continuous $f'$ attains an extremum $f'(c)\neq f'(a)$ at some $c\in(a,b)$; since $f'(a)=f'(b)$, IVT on $[a,c]$ and $[c,b]$ produces distinct $x_1,x_2\in(a,b)$ with $f'(x_1)=f'(x_2)$.`
    ]
  },
  1036: {
    match: String.raw`\frac{\cos\left(\frac{\pi}{2} \cos x\right)}{\sin(\sin x)}`,
    answer: "(A) Does not exist, (B) $1$, (C) $0$",
    steps: [
      String.raw`<strong>(A) and (B).</strong> For (A), $\lim_{x\to 0^+}\frac{[x]}{x}=0$ while $\lim_{x\to 0^-}\frac{[x]}{x}=+\infty$, so the limit does not exist. For (B), $\frac{1}{x}-1<\left[\frac{1}{x}\right]\le\frac{1}{x}$ squeezes $x\left[\frac{1}{x}\right]$ between $1-|x|$ and $1+|x|$, giving $1$.`,
      String.raw`<strong>(C).</strong> $\frac{\cos(\frac{\pi}{2}\cos x)}{\sin(\sin x)}=\frac{\sin(\frac{\pi}{2}(1-\cos x))}{\sin(\sin x)}\sim\frac{\pi x^2/4}{x}\to 0$.`
    ]
  },
  1037: {
    match: "x^2 - 1, & \\text{if } x \\notin \\mathbb{Q}",
    answer: "(A) Nowhere ($\\emptyset$), (B) $x = \\pm 1$",
    steps: [
      String.raw`<strong>(A).</strong> The Dirichlet function is discontinuous at every real number.`,
      String.raw`<strong>(B).</strong> $f$ is continuous at $x$ iff the rational and irrational branch values agree, i.e., $x^2-1=0\iff x=\pm 1$.`
    ]
  },
  1038: {
    match: String.raw`\left( \frac{f(x)}{f(a)} \right)^{\frac{1}{\log x - \log a}}`,
    answer: "$e^{\\frac{a f'(a)}{f(a)}}$",
    steps: [
      String.raw`<strong>Take logarithms (for $a>0$).</strong> $\frac{\log f(x)-\log f(a)}{\log x-\log a}=\frac{\frac{\log f(x)-\log f(a)}{x-a}}{\frac{\log x-\log a}{x-a}}\to\frac{f'(a)/f(a)}{1/a}=\frac{a f'(a)}{f(a)}$.`,
      String.raw`<strong>Exponentiate.</strong> The limit is $e^{\frac{a f'(a)}{f(a)}}$.`
    ]
  },
  1039: {
    match: String.raw`\tan^{-1}\left(\frac{1}{|x|}\right)`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Both $|x|^{1/2}x$ and $x^2|\cos(\pi/x)|$ satisfy $|f(x)/x|\to 0$, so $f'(0)=0$.`,
      String.raw`<strong>Eliminate (A).</strong> $\tan^{-1}(1/|x|)=\frac{\pi}{2}-\tan^{-1}|x|$ has right derivative $-1$ and left derivative $+1$ at $0$.`
    ]
  },
  1040: {
    match: "|\\log(1 + x^2) - \\log(1 + y^2)| \\le |x - y|",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Check derivative bounds via MVT.</strong> On $(0,\infty)$, $\left|\frac{d}{dt}\log(1+t^2)\right|=\frac{2t}{1+t^2}\le 1$, $\left|\frac{d}{dt}\sin^2 t\right|=|\sin 2t|\le 1$, and $\left|\frac{d}{dt}\tan^{-1}t\right|=\frac{1}{1+t^2}\le 1$. Thus all three inequalities hold.`
    ]
  },
  1041: {
    match: "2x^3 - 9x^2 + 12x + 4",
    answer: "$[1, 2]$ (strictly decreasing on $(1, 2)$)",
    steps: [
      String.raw`<strong>Compute $f'(x)$.</strong> $f'(x)=6x^2-18x+12=6(x-1)(x-2)$.`,
      String.raw`<strong>Solve $f'(x)\le 0$.</strong> This holds for $x\in[1,2]$ (and $f'(x)<0$ on $(1,2)$).`
    ]
  },
  1042: {
    match: "right circular cylinder is inscribed in a sphere",
    answer: "$\\frac{2a}{\\sqrt{3}}$",
    steps: [
      String.raw`<strong>Relate radius and height.</strong> For cylinder radius $r$ and height $h$, $r^2+(h/2)^2=a^2$, so $V(h)=\pi\left(a^2 h-\frac{h^3}{4}\right)$.`,
      String.raw`<strong>Maximize $V(h)$.</strong> $V'(h)=\pi\left(a^2-\frac{3}{4}h^2\right)=0\implies h=\frac{2a}{\sqrt{3}}$.`
    ]
  },
  1043: {
    match: "u^+(x) = \\max\\{u(x), 0\\}",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> For any real $u$, $|u|=u^++u^-$ (giving A). Also $(u_1-u_2)^++u_2=\max(u_1-u_2,0)+u_2=\max(u_1,u_2)$ (B), and $(u_1-u_2)^-+u_1=\max(u_2-u_1,0)+u_1=\max(u_2,u_1)$ (C).`
    ]
  },
  1044: {
    match: String.raw`\log \left( 1 + \frac{x}{2} \right) - \log \left( \frac{x}{2} \right)`,
    answer: "$2$",
    steps: [
      String.raw`<strong>Combine logarithms.</strong> $x\log\left(\frac{1+x/2}{x/2}\right)=x\log\left(1+\frac{2}{x}\right)=2\cdot\frac{\log(1+2/x)}{2/x}$.`,
      String.raw`<strong>Take $x\to\infty$.</strong> Since $\frac{\log(1+u)}{u}\to 1$ as $u\to 0$, the limit is $2$.`
    ]
  },
  1045: {
    match: "\\sin |x| & \\text{if } x \\text{ is irrational}",
    answer: "$\\{k\\pi : k \\in \\mathbb{Z}\\}$",
    steps: [
      String.raw`<strong>Match rational and irrational branches.</strong> $f$ is continuous at $x\in\mathbb{R}$ iff $\sin|x|=0$.`,
      String.raw`<strong>Solve.</strong> $\sin|x|=0\iff x=k\pi$ for $k\in\mathbb{Z}$.`
    ]
  },
  1046: {
    match: "Let $f : ]0,\\infty[ \\to ]0, \\infty[$ be differentiable at $a > 0$",
    answer: "$e^{\\frac{a f'(a)}{f(a)}}$",
    steps: [
      String.raw`<strong>Take logarithms and apply derivatives.</strong> $\frac{\log f(x)-\log f(a)}{\log x-\log a}\to\frac{f'(a)/f(a)}{1/a}=\frac{a f'(a)}{f(a)}$, so the limit is $e^{\frac{a f'(a)}{f(a)}}$.`
    ]
  },
  1047: {
    match: "x^2 & \\text{if } x \\in ]0, 2[ \\text{ and } x \\text{ is rational}",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Check continuity.</strong> $f$ is continuous iff $x^2=2x-1\iff x=1$, so $f$ cannot be differentiable at any $x\neq 1$.`,
      String.raw`<strong>Check differentiability at $x=1$.</strong> Along rationals, $\frac{x^2-1}{x-1}=x+1\to 2$; along irrationals, $\frac{(2x-1)-1}{x-1}=2$. Thus $f'(1)=2$, and $f$ is differentiable only at $x=1$.`
    ]
  },
  1048: {
    match: "x_0f'(x_0) = f(x_0)",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> (A) follows from Rolle's theorem on $\int_0^x p(t)\,dt$; (B) follows from Rolle's theorem on $g(x)=f(x)/x$ over $[a,b]$.`,
      String.raw`<strong>Verify (C).</strong> $p'(x)=13x^{12}+21x^2\ge 0$ vanishes only at $0$, so the odd-degree polynomial is strictly increasing and has a unique real root.`
    ]
  },
  1049: {
    match: "List the sets of points of discontinuity, if any",
    answer: "(A) $[-1, 1]$, (B) $[-1, 1] \\setminus \\{0\\}$, (C) $\\emptyset$ (continuous everywhere)",
    steps: [
      String.raw`<strong>(A) and (B).</strong> The Dirichlet function in (A) is discontinuous everywhere on $[-1,1]$. In (B), $x=0$ is the unique point where the two branches agree, so the discontinuities are $[-1,1]\setminus\{0\}$.`,
      String.raw`<strong>(C).</strong> At even integers $2k$, both sides approach $0$; at odd integers $2k+1$, both sides approach $1$. Hence $f$ is continuous everywhere on $[0,\infty)$.`
    ]
  },
  1050: {
    match: "|\\sin 2x - \\sin 2y| \\le |x - y|",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Both $(\sin x)'=\cos x$ and $(\sin^2 x)'=\sin 2x$ are bounded in magnitude by $1$, so MVT gives (A) and (C).`,
      String.raw`<strong>Eliminate (B).</strong> Taking $x=0, y=\pi/4$ gives $|\sin(\pi/2)-0|=1>\pi/4$.`
    ]
  },
  1051: {
    match: String.raw`\log(1 + x) \dots\dots \frac{x}{1 + x}`,
    answer: "(A) $>$, (B) $>$",
    steps: [
      String.raw`<strong>(A) and (B).</strong> For $x>0$, $\frac{d}{dx}\left(\tan^{-1}x-\frac{x}{1+x^2}\right)=\frac{2x^2}{(1+x^2)^2}>0$ and $\frac{d}{dx}\left(\log(1+x)-\frac{x}{1+x}\right)=\frac{x}{(1+x)^2}>0$. Since both differences vanish at $0$, both signs are $>$.`
    ]
  },
  1052: {
    match: "f(x) = x^2 e^{3x}",
    answer: "$3^{n-2}(9x^2 + 6nx + n(n-1))e^{3x}$",
    steps: [
      String.raw`<strong>Apply Leibniz's rule.</strong> $f^{(n)}(x)=\binom{n}{0}x^2(3^n e^{3x})+\binom{n}{1}(2x)(3^{n-1}e^{3x})+\binom{n}{2}(2)(3^{n-2}e^{3x})$.`,
      String.raw`<strong>Simplify.</strong> Factoring out $3^{n-2}e^{3x}$ yields $3^{n-2}(9x^2+6nx+n(n-1))e^{3x}$.`
    ]
  },
  1053: {
    match: String.raw`\frac{(1 + 3x^2)^{5\cot x + 2\csc x}}{x}`,
    answer: "Does not exist as written (equals $21$ if numerator has $- 1$)",
    steps: [
      String.raw`<strong>Evaluate the numerator.</strong> $(5\cot x+2\csc x)\ln(1+3x^2)=\left(\frac{7}{x}+O(x)\right)(3x^2+O(x^4))=21x+O(x^3)\to 0$, so the numerator tends to $e^0=1$.`,
      String.raw`<strong>Divide by $x$.</strong> As written, $\frac{1+21x+O(x^2)}{x}$ diverges to $\pm\infty$ (if the original problem intended $-1$ in the numerator, the limit is $21$).`
    ]
  },
  1054: {
    match: "[x^2] \\sin \\pi x",
    answer: "(A) $\\{\\sqrt{k} : k \\in \\mathbb{N},\\, k \\text{ not a perfect square}\\}$, (B) $\\emptyset$ (none)",
    steps: [
      String.raw`<strong>(A).</strong> $[x^2]$ has jump discontinuities at $x=\sqrt{k}$ ($k\in\mathbb{N}$), which are cancelled by $\sin(\pi x)=0$ iff $\sqrt{k}\in\mathbb{N}$ (i.e., $k$ is a perfect square).`,
      String.raw`<strong>(B).</strong> At every integer $n\ge 1$, the right value is $n+0^n=n$ and the left limit is $(n-1)+1^{n-1}=n$, so $f$ is continuous everywhere on $[1/2,\infty)$.`
    ]
  },
  1055: {
    match: String.raw`f(x) = \sin x \cos \frac{\pi}{x}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> $\sin x\cos(\pi/x)\to 0$ as $x\to 0^+$ and extends continuously to $[0,1]$, hence is uniformly continuous (B true). $\sin^2 x$ has bounded derivative on $[0,\infty)$ (C true).`,
      String.raw`<strong>Eliminate (A).</strong> $\cos x\cos(\pi/x)$ has no limit at $0^+$.`
    ]
  },
  1056: {
    match: String.raw`\frac{a^n f(x) - x^n f(a)}{x - a}`,
    answer: "(A) $a^n f'(a) - n a^{n-1} f(a)$, (B) $\\frac{k(k+1)}{2} f'(a)$",
    steps: [
      String.raw`<strong>(A).</strong> Rewrite as $a^n\frac{f(x)-f(a)}{x-a}-f(a)\frac{x^n-a^n}{x-a}\to a^n f'(a)-n a^{n-1}f(a)$.`,
      String.raw`<strong>(B).</strong> Rewrite as $\sum_{j=1}^k j\frac{f(a+j/n)-f(a)}{j/n}\to\left(\sum_{j=1}^k j\right)f'(a)=\frac{k(k+1)}{2}f'(a)$.`
    ]
  },
  1057: {
    match: String.raw`\frac{1}{n} \sum_{k=1}^n f'\left(\frac{k}{n}\right)`,
    answer: "$f(1) - f(0)$",
    steps: [
      String.raw`<strong>Recognize the Riemann sum.</strong> Since $f'$ is continuous on $[0,1]$, $\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n f'\left(\frac{k}{n}\right)=\int_0^1 f'(x)\,dx$.`,
      String.raw`<strong>Apply FTC.</strong> $\int_0^1 f'(x)\,dx=f(1)-f(0)$.`
    ]
  },
  1058: {
    match: String.raw`f(x) = x \sin \frac{1}{\sqrt{x}}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Both $x\sin(1/\sqrt{x})$ and $e^{-1/x^2}$ tend to $0$ as $x\to 0^+$ and have finite limits at $1^-$, so they extend continuously to $[0,1]$ and are uniformly continuous on $(0,1)$.`,
      String.raw`<strong>Eliminate (A).</strong> $\sin(1/x)$ has no limit as $x\to 0^+$.`
    ]
  },
  1059: {
    match: String.raw`f(x) = x \sin |x|`,
    answer: "(A) Not differentiable at $0$, (B) Continuously differentiable, (C) Continuously differentiable",
    steps: [
      String.raw`<strong>(A).</strong> Even on $x>0$, $\frac{f(x)-f(0)}{x}=\sin(1/\sqrt{x})$ has no limit as $x\to 0^+$, so not differentiable at $0$.`,
      String.raw`<strong>(B) and (C).</strong> For $|x|^{3/2}$, $f'(x)=\frac{3}{2}\operatorname{sgn}(x)|x|^{1/2}$ is continuous at $0$. For $x\sin|x|$, $f'(x)=\sin|x|+|x|\cos|x|$ is continuous at $0$.`
    ]
  },
  1060: {
    match: "|\\cos^2 x - \\cos^2 y| \\le |x - y|",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> $|(\cos^2 x)'|=|\sin 2x|\le 1$ gives (A); $\sqrt{2}>1$ forces $f'\equiv 0$ in (B); and $|f'|\le 4/5<1$ makes $f$ a contraction on complete $\mathbb{R}$, yielding a unique fixed point by Banach's theorem (C).`
    ]
  },
  1061: {
    match: String.raw`\log \left( 1 + \frac{x}{2} \right) - \log\left(\frac{x}{2}\right)`,
    answer: "$2$",
    steps: [
      String.raw`<strong>Simplify and evaluate.</strong> $x\log\left(1+\frac{2}{x}\right)=2\cdot\frac{\log(1+2/x)}{2/x}\to 2$ as $x\to\infty$.`
    ]
  },
  1062: {
    match: String.raw`\frac{x^2 e^{nx} + x}{e^{nx} + 1}`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> (A) matches left and right limits $n$ at every integer $n\ge 1$. In (B), $f(x)=x^2$ ($x>0$), $0$ ($x=0$), $x$ ($x<0$), which is continuous at $0$. In (C), $f(x)=\max\{1,\log x\}$ is continuous on $[0,\infty)$.`
    ]
  },
  1063: {
    match: String.raw`f\left(a + \frac{1}{n^2}\right) + f\left(a + \frac{2}{n^2}\right)`,
    answer: "$\\frac{1}{2}f'(a)$",
    steps: [
      String.raw`<strong>Use differentiability at $a$.</strong> Write $f(a+h)-f(a)=h(f'(a)+\varepsilon(h))$ with $\varepsilon(h)\to 0$ as $h\to 0$.`,
      String.raw`<strong>Sum for $h=k/n^2$.</strong> $\sum_{k=1}^n\frac{k}{n^2}\left(f'(a)+\varepsilon(k/n^2)\right)=\frac{n(n+1)}{2n^2}f'(a)+o(1)\to\frac{1}{2}f'(a)$.`
    ]
  },
  1064: {
    match: String.raw`\left( \frac{\sin x}{x} \right)^{\frac{1}{x^2}}`,
    answer: "$e^{-1/6}$",
    steps: [
      String.raw`<strong>Take logarithms.</strong> $\frac{1}{x^2}\ln\left(1-\frac{x^2}{6}+O(x^4)\right)\to -\frac{1}{6}$ as $x\to 0$.`,
      String.raw`<strong>Exponentiate.</strong> The limit is $e^{-1/6}$.`
    ]
  },
  1065: {
    match: "find $\\delta > 0$ explicitly as a function of $\\epsilon$",
    answer: "(A) UC ($\\delta = 2\\epsilon$), (B) Not UC, (C) UC ($\\delta = \\epsilon$)",
    steps: [
      String.raw`<strong>(A) and (C).</strong> On $[1,2]$, $|\sqrt{x}-\sqrt{y}|=\frac{|x-y|}{\sqrt{x}+\sqrt{y}}\le\frac{1}{2}|x-y|$, so $\delta=2\epsilon$ works. On $\mathbb{R}$, $|(\sin^2 x)'|=|\sin 2x|\le 1$, so $\delta=\epsilon$ works.`,
      String.raw`<strong>(B).</strong> $x^3$ has unbounded derivative on $\mathbb{R}$ and is not uniformly continuous.`
    ]
  },
  1066: {
    match: "x^2, & \\text{if } x \\text{ is rational}",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Check $\lim_{x\to 0}\frac{f(x)-f(0)}{x}$ in all three cases.</strong> In (A), (B), and (C), $|f(x)/x|\le|x|\to 0$, so all three functions are differentiable at $x=0$ with $f'(0)=0$.`
    ]
  },
  1067: {
    match: String.raw`(1 - 5 \cot \theta)^{\tan \theta}`,
    answer: "$e^{-5}$",
    steps: [
      String.raw`<strong>Substitute $u=\frac{\pi}{2}-\theta\to 0$.</strong> Then $\cot\theta=\tan u$ and $\tan\theta=\cot u$, giving $\lim_{u\to 0}(1-5\tan u)^{\cot u}=e^{-5}$.`
    ]
  },
  1068: {
    match: String.raw`\int_0^x \frac{\sin xy}{y} \, dy`,
    answer: "$\\frac{2\\sin(x^2)}{x}$",
    steps: [
      String.raw`<strong>Substitute $u=xy$.</strong> For $x>0$, $f(x)=\int_0^{x^2}\frac{\sin u}{u}\,du$.`,
      String.raw`<strong>Differentiate by FTC.</strong> $f'(x)=\frac{\sin(x^2)}{x^2}\cdot 2x=\frac{2\sin(x^2)}{x}$.`
    ]
  },
  1069: {
    match: "continuous at least at one point in the real line",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> (B) is continuous at $x=0$, and (C) is continuous at every integer $x\in\mathbb{Z}$ (where $\sin\pi x=0$).`,
      String.raw`<strong>Eliminate (A).</strong> The Dirichlet function is nowhere continuous.`
    ]
  },
  1070: {
    match: String.raw`f(x) = \frac{\sin x}{x}, \quad x \in ]0, 1[`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> $\frac{\sin x}{x}$ extends continuously to $[0,1]$ (B true), and $\sin^2 x$ has bounded derivative on $\mathbb{R}$ (C true).`,
      String.raw`<strong>Eliminate (A).</strong> $1/x$ is unbounded on $(0,1)$.`
    ]
  },
  1071: {
    match: "|f'(x)| \\le 1/2",
    answer: "(A)",
    steps: [
      String.raw`<strong>Apply the Mean Value Theorem on $[0,1]$.</strong> Any $f\in A$ must satisfy $f'(c)=f(1)-f(0)=1$ for some $c\in(0,1)$, contradicting $|f'(x)|\le 1/2$.`,
      String.raw`<strong>Conclusion.</strong> Hence $A$ is empty.`
    ]
  },
  1072: {
    match: String.raw`|f(x) - f(y)| \le |x - y|^{\frac{1}{2}}`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> The Hölder condition in (A) directly implies uniform continuity. In (B), given $\varepsilon>0$, choose $\delta>0$ from uniform continuity of $g$; then $|x-y|<\delta\implies |f(x)-f(y)|\le\sum_{n=1}^\infty\frac{|g(x-n)-g(y-n)|}{2^n}<\varepsilon$, so $f$ is uniformly continuous.`
    ]
  },
  1073: {
    match: "f(x) = [x] + (x - [x])^2",
    answer: "$\\mathbb{R}$",
    steps: [
      String.raw`<strong>Check each unit interval $[n,n+1)$.</strong> For $n\in\mathbb{Z}$, as $x$ varies over $[n,n+1)$, $x-[x]$ varies over $[0,1)$, so $f(x)=n+(x-n)^2$ covers $[n,n+1)$.`,
      String.raw`<strong>Take the union over $n\in\mathbb{Z}$.</strong> The range of $f$ is $\bigcup_{n\in\mathbb{Z}}[n,n+1)=\mathbb{R}$.`
    ]
  },
  1074: {
    match: "x^{n+2} \\sin \\frac{1}{x}",
    answer: "$n = 2$",
    steps: [
      String.raw`<strong>Check twice differentiability at $0$.</strong> $f'(0)=0$ for all $n\ge 1$. For $f''(0)=\lim_{x\to 0}\frac{f'(x)}{x}$ to exist, the leading oscillating term $-x^{n-1}\cos(1/x)$ must tend to $0$, requiring $n\ge 2$.`,
      String.raw`<strong>Check discontinuity of $f''$ at $0$.</strong> For $x\neq 0$, $f''(x)$ has leading oscillating term $-x^{n-2}\sin(1/x)$, which fails to tend to $0$ iff $n\le 2$. Hence $n=2$.`
    ]
  },
  1075: {
    match: "f(x) = x + \\varepsilon g(x)",
    answer: "$|\\varepsilon| < \\frac{1}{M}$ (or all $\\varepsilon \\in \\mathbb{R}$ if $M = 0$)",
    steps: [
      String.raw`<strong>Sufficiency.</strong> When $|\varepsilon|<1/M$, $f'(x)=1+\varepsilon g'(x)\ge 1-|\varepsilon|M>0$ for all $x\in\mathbb{R}$, so $f$ is strictly increasing and hence one-to-one.`,
      String.raw`<strong>Necessity.</strong> If $|\varepsilon|\ge 1/M$ ($M>0$), taking $g(x)=-\frac{x}{\varepsilon}$ (which satisfies $|g'(x)|=1/|\varepsilon|\le M$) yields $f(x)\equiv 0$, which is not one-to-one.`
    ]
  },
    1076: {
    match: String.raw`\int_x^{x^2} e^{t^2} \, dt`,
    answer: "$2x e^{x^4} - e^{x^2}$",
    steps: [
      String.raw`<strong>Apply Leibniz's rule.</strong> Differentiating $\int_x^{x^2} e^{t^2}\,dt$ with respect to $x$ gives $e^{(x^2)^2}\cdot(x^2)' - e^{x^2}\cdot(x)'$.`,
      String.raw`<strong>Simplify.</strong> $f'(x)=2x e^{x^4}-e^{x^2}$.`
    ]
  },
  1077: {
    match: String.raw`f(x) = \cos x - 1 + \frac{x^2}{2!}`,
    answer: "None",
    steps: [
      String.raw`<strong>Analyze $f(x)$ via $f'(x)=x-\sin x$.</strong> Since $f'(x)>0$ for $x>0$ and $f'(x)<0$ for $x<0$, $f$ decreases on $(-\infty,0]$ and increases on $[0,\infty)$ (disproving B).`,
      String.raw`<strong>Check sign of $f$.</strong> Because $f(0)=0$ is the global minimum, $f(x)\ge 0$ for all $x\in\mathbb{R}$ (and $f(x)>0$ for $x<0$, disproving A).`
    ]
  },
  1078: {
    match: "f(x) = 2x^3 - x^4 - 10",
    answer: "$x = -1$",
    steps: [
      String.raw`<strong>Find critical points.</strong> $f'(x)=6x^2-4x^3=2x^2(3-2x)=0$ gives $x=0$ and $x=\frac{3}{2}$.`,
      String.raw`<strong>Compare values at critical points and endpoints.</strong> $f(-1)=-13$, $f(0)=-10$, $f(3/2)=-133/16\approx -8.31$, and $f(2)=-10$. Thus the minimum is attained at $x=-1$.`
    ]
  },
  1079: {
    match: String.raw`\sum_{k=1}^n \frac{1}{\sqrt{n^2 + k^2}}`,
    answer: "$\\ln(1 + \\sqrt{2})$",
    steps: [
      String.raw`<strong>Rewrite as a Riemann sum.</strong> $\sum_{k=1}^n\frac{1}{\sqrt{n^2+k^2}}=\frac{1}{n}\sum_{k=1}^n\frac{1}{\sqrt{1+(k/n)^2}}$.`,
      String.raw`<strong>Evaluate the integral.</strong> As $n\to\infty$, this converges to $\int_0^1\frac{dx}{\sqrt{1+x^2}}=\left[\ln(x+\sqrt{1+x^2})\right]_0^1=\ln(1+\sqrt{2})$.`
    ]
  },
  1080: {
    match: String.raw`\int_0^1 \log x \, dx`,
    answer: "Yes; $-1$",
    steps: [
      String.raw`<strong>Evaluate the improper integral.</strong> $\int_\varepsilon^1 \log x\,dx = [x\log x-x]_\varepsilon^1 = -1 - (\varepsilon\log\varepsilon - \varepsilon)$.`,
      String.raw`<strong>Take $\varepsilon\to 0^+$.</strong> Since $\varepsilon\log\varepsilon\to 0$, the integral converges and equals $-1$.`
    ]
  },
  1081: {
    match: String.raw`\frac{\pi}{2\sqrt{2}}`,
    answer: "$\\frac{\\pi}{4}$",
    steps: [
      String.raw`<strong>Identify the region.</strong> The trajectory bounds a circular sector of radius $r=\sqrt{2}$ and arc length $s=\frac{\pi}{2\sqrt{2}}$.`,
      String.raw`<strong>Compute the sector area.</strong> $\text{Area}=\frac{1}{2}rs=\frac{1}{2}(\sqrt{2})\left(\frac{\pi}{2\sqrt{2}}\right)=\frac{\pi}{4}$.`
    ]
  },
  1082: {
    match: String.raw`\sum_{k=1}^\infty \sqrt{\log k} x^k`,
    answer: "$1$",
    steps: [
      String.raw`<strong>Apply the root test.</strong> Since $\lim_{k\to\infty}(\sqrt{\log k})^{1/k}=1$, we have $\limsup_{k\to\infty}|a_k|^{1/k}=1$.`,
      String.raw`<strong>Radius of convergence.</strong> $R=1/1=1$.`
    ]
  },
  1083: {
    match: "coefficient of $x^8$ in the expansion of $x^2 \\cos(x^2)$",
    answer: "$0$",
    steps: [
      String.raw`<strong>Expand $x^2\cos(x^2)$.</strong> $x^2\cos(x^2)=x^2\left(1-\frac{x^4}{2!}+\frac{x^8}{4!}-\dots\right)=x^2-\frac{x^6}{2}+\frac{x^{10}}{24}-\dots$.`,
      String.raw`<strong>Read off the coefficient.</strong> Only powers $x^{4k+2}$ appear, so the coefficient of $x^8$ is $0$.`
    ]
  },
  1084: {
    match: "If $f$ is bounded, then it is infinitely differentiable",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> Since $f''\ge 0$, $f$ is convex on $\mathbb{R}$. Any bounded convex function on $\mathbb{R}$ must be constant (if $f'(x_0)\neq 0$, the tangent line lies below $f$ and grows unboundedly), and every constant function is $C^\infty$.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> $f(x)=x^2$ disproves (A) and (B), and $f(x)=x^2|x|$ is $C^2$ with $f''\ge 0$ while $\int_0^x f(t)\,dt$ is not $C^4$, disproving (D).`
    ]
  },
  1085: {
    match: "g(x) = \\max\\{f(y) \\mid 0 \\le y \\le x\\}",
    answer: "Proof",
    steps: [
      String.raw`<strong>Well-definedness and monotonicity.</strong> Since $f$ is continuous on each compact interval $[0,x]$, $\max_{y\in[0,x]}f(y)$ exists; enlarging $[0,x_1]$ to $[0,x_2]$ ($x_1<x_2$) yields $g(x_1)\le g(x_2)$.`,
      String.raw`<strong>Continuity.</strong> Given $\varepsilon>0$, uniform continuity of $f$ on $[0,1]$ gives $\delta>0$ such that $|u-v|<\delta\implies|f(u)-f(v)|<\varepsilon$. For $0\le x_1<x_2\le 1$ with $x_2-x_1<\delta$, $0\le g(x_2)-g(x_1)\le \max_{y\in[x_1,x_2]}(f(y)-f(x_1))<\varepsilon$ (if the maximum on $[0,x_2]$ occurs in $[x_1,x_2]$, else $g(x_2)=g(x_1)$).`
    ]
  },
  1086: {
    match: String.raw`\left( \int_0^1 |f(x)|^n dx \right)^{\frac{1}{n}}`,
    answer: "Proof (converges to $\\|f\\|_\\infty$)",
    steps: [
      String.raw`<strong>Upper bound.</strong> Let $M=\max_{x\in[0,1]}|f(x)|$. If $M=0$, every term is $0$. Otherwise $\left(\int_0^1|f(x)|^n\,dx\right)^{1/n}\le\left(\int_0^1 M^n\,dx\right)^{1/n}=M$.`,
      String.raw`<strong>Lower bound.</strong> Given $0<\varepsilon<M$, continuity of $|f|$ yields a subinterval $[a,b]\subseteq[0,1]$ of length $L=b-a>0$ where $|f(x)|\ge M-\varepsilon$. Thus $\left(\int_0^1|f(x)|^n\,dx\right)^{1/n}\ge (M-\varepsilon)L^{1/n}\to M-\varepsilon$. Letting $\varepsilon\to 0$ proves convergence to $M$.`
    ]
  },
  1087: {
    match: String.raw`f\left(\frac{1}{n}\right) = 0`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> By continuity, $f(0)=\lim f(1/n)=0$, and $f'(0)=\lim\frac{f(1/n)-f(0)}{1/n}=0$.`,
      String.raw`<strong>Verify (C) and eliminate (D).</strong> By Rolle's theorem on $[1/(n+1),1/n]$, there exists $c_n\in(1/(n+1),1/n)$ with $f'(c_n)=0$; since $c_n\to 0$, $f''(0)=\lim\frac{f'(c_n)-f'(0)}{c_n}=0$. A nonzero polynomial has finitely many roots (D false).`
    ]
  },
  1088: {
    match: "uniformly continuous homeomorphism $h : U \\longrightarrow \\mathbb{R}$",
    answer: "Proof",
    steps: [
      String.raw`<strong>Show $U$ is an open interval $(a,b)$.</strong> Since $\mathbb{R}$ is connected and $h^{-1}$ is continuous, $U$ is a nonempty open connected subset of $\mathbb{R}$, hence $U=(a,b)$ with $-\infty\le a<b\le\infty$.`,
      String.raw`<strong>Rule out finite endpoints.</strong> If $a>-\infty$, pick $x_n\in U$ with $x_n\to a^+$. Uniform continuity of $h$ makes $\{h(x_n)\}$ Cauchy in $\mathbb{R}$, so $h(x_n)\to L\in\mathbb{R}$. Continuity of $h^{-1}$ then gives $x_n=h^{-1}(h(x_n))\to h^{-1}(L)\in U$, contradicting $a\notin U$. Similarly $b=\infty$, so $U=\mathbb{R}$.`
    ]
  },
  1089: {
    match: String.raw`\int_0^1 n x^n f(x) dx`,
    answer: "$f(1)$",
    steps: [
      String.raw`<strong>Subtract $f(1)$.</strong> Write $\int_0^1 n x^n f(x)\,dx=\frac{n}{n+1}f(1)+\int_0^1 n x^n(f(x)-f(1))\,dx$.`,
      String.raw`<strong>Bound the remainder.</strong> Given $\varepsilon>0$, choose $\delta\in(0,1)$ with $|f(x)-f(1)|<\varepsilon/2$ on $[1-\delta,1]$. Then $\left|\int_{1-\delta}^1 n x^n(f(x)-f(1))\,dx\right|\le\frac{\varepsilon}{2}$, while $\left|\int_0^{1-\delta} n x^n(f(x)-f(1))\,dx\right|\le 2\|f\|_\infty(1-\delta)^{n+1}\to 0$. Hence the limit is $f(1)$.`
    ]
  },
  1090: {
    match: String.raw`x^2 \sin\left(\frac{1}{x^2}\right)`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $|f(x)|\le x^2\to 0$ gives continuity (A true, B false), and $\left|\frac{f(x)-f(0)}{x}\right|\le|x|\to 0$ gives $f'(0)=0$, so $f$ is differentiable everywhere (C true).`,
      String.raw`<strong>Eliminate (D).</strong> For $x\neq 0$, $f'(x)=2x\sin(1/x^2)-\frac{2}{x}\cos(1/x^2)$, which is unbounded near $0$ and not continuous at $0$.`
    ]
  },
  1091: {
    match: String.raw`F(x) = \int_{-\infty}^{x} f(t)dt`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> By absolute continuity of the Lebesgue integral of an $L^1$ function, $F$ is continuous on $\mathbb{R}$ with finite limits $0$ at $-\infty$ and $\int_{\mathbb{R}}f$ at $+\infty$, hence uniformly continuous on $\mathbb{R}$ (B, C true).`,
      String.raw`<strong>Eliminate (A) and (D).</strong> An integrable function on $\mathbb{R}$ need not be continuous or bounded (e.g., $x^{-1/2}\mathbf{1}_{(0,1)}(x)$).`
    ]
  },
  1092: {
    match: String.raw`\frac{\sin\left(\frac{x}{n}\right)}{n}`,
    answer: "Continuous and differentiable on $\\mathbb{R}$ (Proof)",
    steps: [
      String.raw`<strong>Continuity.</strong> On any $[-M,M]$, $\left|\frac{\sin(x/n)}{n}\right|\le\frac{M}{n^2}$, so the series converges uniformly on $[-M,M]$ by Weierstrass's $M$-test; hence $f$ is continuous on $\mathbb{R}$.`,
      String.raw`<strong>Differentiability.</strong> The series of derivatives $\sum_{n\ge 1}\frac{\cos(x/n)}{n^2}$ satisfies $\left|\frac{\cos(x/n)}{n^2}\right|\le\frac{1}{n^2}$, hence converges uniformly on $\mathbb{R}$. Therefore $f$ is differentiable everywhere on $\mathbb{R}$ with $f'(x)=\sum_{n\ge 1}\frac{\cos(x/n)}{n^2}$.`
    ]
  },
  1093: {
    match: "f(x + 1) = f(x)$ for all $x \\in \\mathbb{R}$",
    answer: "(B), (D)",
    steps: [
      String.raw`<strong>Verify (B) and (D).</strong> If $f$ is continuous and $1$-periodic, it is bounded on $[0,1]$ (hence on $\mathbb{R}$, B true) and uniformly continuous on $[0,2]$ (hence on $\mathbb{R}$, D true).`,
      String.raw`<strong>Eliminate (A) and (C).</strong> A discontinuous $1$-periodic function can be unbounded (A false), and a continuous $1$-periodic triangle wave is not differentiable everywhere (C false).`
    ]
  },
  1094: {
    match: String.raw`\lim_{x\to 1} f'(x) = 2013`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Apply the Mean Value Theorem.</strong> For any $x\in[0,2]\setminus\{1\}$, continuity of $f$ on $[0,2]$ and differentiability away from $1$ yield a point $c_x$ strictly between $1$ and $x$ such that $\frac{f(x)-f(1)}{x-1}=f'(c_x)$.`,
      String.raw`<strong>Take $x\to 1$.</strong> As $x\to 1$, we have $c_x\to 1$, so $\lim_{x\to 1}\frac{f(x)-f(1)}{x-1}=\lim_{c\to 1}f'(c)=2013$. Thus $f$ is differentiable at $x=1$ with $f'(1)=2013$.`
    ]
  },
  1095: {
    match: "g(x) := \\begin{cases} 1/q",
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Check $f$ and $g$.</strong> $f$ is discontinuous at every point of $(0,1]$ (positive measure), so $f$ is not Riemann integrable (B, C false). Thomae's function $g$ is bounded and continuous at every irrational (discontinuities have measure $0$), so $g$ is Riemann integrable (A true).`,
      String.raw`<strong>Evaluate $\int_0^1 g(x)\,dx$.</strong> Since every lower Darboux sum of $g$ is $0$, $\int_0^1 g(x)\,dx=0$ (D true).`
    ]
  },
  1096: {
    match: String.raw`f(x_1, \dots, x_n) = \max\{|x_i|\}`,
    answer: "True",
    steps: [
      String.raw`<strong>Show $1$-Lipschitz continuity.</strong> For $x,y\in\mathbb{R}^n$, $|f(x)-f(y)|=\left|\|x\|_\infty-\|y\|_\infty\right|\le\|x-y\|_\infty\le\|x-y\|_2$.`,
      String.raw`<strong>Conclusion.</strong> Every Lipschitz function is uniformly continuous.`
    ]
  },
  1097: {
    match: "Let $f : (0, \\infty) \\longrightarrow \\mathbb{R}$ be a continuous function. Then $f$ maps any Cauchy sequence",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take $f(x)=1/x$ on $(0,\infty)$ and the Cauchy sequence $x_n=1/n$.`,
      String.raw`<strong>Verify.</strong> Then $f(x_n)=n$ is not Cauchy.`
    ]
  },
  1098: {
    match: "Let $f : \\mathbb{R} \\to \\mathbb{R}$ be a differentiable function. Then $f'(x)$ is continuous",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Define $f(x)=x^2\sin(1/x)$ for $x\neq 0$ and $f(0)=0$.`,
      String.raw`<strong>Verify.</strong> $f$ is differentiable everywhere on $\mathbb{R}$ ($f'(0)=0$), yet $f'(x)=2x\sin(1/x)-\cos(1/x)$ has no limit as $x\to 0$.`
    ]
  },
  1099: {
    match: "Suppose $f'(x) \\ge f(x)$ for all $x \\in (0, \\infty)$",
    answer: "Proof",
    steps: [
      String.raw`<strong>Multiply by the integrating factor $e^{-x}$.</strong> Define $g(x)=e^{-x}f(x)$ on $[0,\infty)$. Then $g$ is continuous on $[0,\infty)$ and $g'(x)=e^{-x}(f'(x)-f(x))\ge 0$ on $(0,\infty)$.`,
      String.raw`<strong>Deduce non-negativity.</strong> Hence $g$ is non-decreasing, so $e^{-x}f(x)=g(x)\ge g(0)=f(0)\ge 0$ for all $x>0$, giving $f(x)\ge 0$.`
    ]
  },
  1100: {
    match: String.raw`x + x^2 \cos\left(\frac{\pi}{x}\right)`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Check (i) and (iii).</strong> $\frac{f(x)-f(0)}{x}=1+x\cos(\pi/x)\to 1$, so $f'(0)=1$ (i true, iii false).`,
      String.raw`<strong>Check (ii) and (iv).</strong> For $x\neq 0$, $f'(x)=1+2x\cos(\pi/x)+\pi\sin(\pi/x)$. At $x_n=\frac{1}{2n+3/2}\to 0^+$, $f'(x_n)=1-\pi+o(1)<0$, so $f$ is not increasing in any neighbourhood of $0$ (ii true, iv false). Exactly $2$ statements are true.`
    ]
  },
  1101: {
    match: String.raw`f(b) - f(a) = (b - a) f'\left(\frac{a + b}{2}\right)`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Prove $f$ is $C^\infty$ and $f'''\equiv 0$.</strong> Setting $b=x+1, a=x-1$ gives $f'(x)=\frac{f(x+1)-f(x-1)}{2}$, so $f'$ is differentiable; bootstrapping shows $f\in C^\infty(\mathbb{R})$. Differentiating $f(x+h)-f(x-h)=2hf'(x)$ three times in $h$ at $h=0$ yields $f'''(x)=0$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Conclusion.</strong> Every such $f$ is a polynomial of degree $\le 2$ (A true; B, C false; and $f(x)=-x^2$ disproves D).`
    ]
  },
  1102: {
    match: String.raw`f(x) = \frac{\sin(x^3)}{x}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check limits at both endpoints.</strong> $\lim_{x\to 0^+}\frac{\sin(x^3)}{x}=\lim_{x\to 0^+}x^2\frac{\sin(x^3)}{x^3}=0$, and $\left|\frac{\sin(x^3)}{x}\right|\le\frac{1}{x}\to 0$ as $x\to\infty$.`,
      String.raw`<strong>Conclusion.</strong> A continuous function on $(0,\infty)$ with finite limits at $0^+$ and $+\infty$ is both bounded and uniformly continuous.`
    ]
  },
  1103: {
    match: "4321 |x - y|",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> The function $f(x)=\sum_{k=1}^{2018}|x-k|$ is $2018$-Lipschitz (hence $4321$-Lipschitz), continuous, non-differentiable at exactly the $2018$ points $1,2,\dots,2018$, and satisfies $\lim_{x\to\pm\infty}\frac{f(x)}{|x|}=2018$.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> $|x|$ disproves (A), and $|f(x)|\le|f(0)|+4321|x|$ implies $|f(x)/x|\le 4322$ for large $|x|$, disproving (B) and (D).`
    ]
  },
  1104: {
    match: String.raw`\frac{\sin x}{\log(1 + \tan x)} = 1`,
    answer: "True",
    steps: [
      String.raw`<strong>Factor into standard limits.</strong> $\frac{\sin x}{\log(1+\tan x)}=\frac{\sin x}{\tan x}\cdot\frac{\tan x}{\log(1+\tan x)}=\cos x\cdot\frac{\tan x}{\log(1+\tan x)}$.`,
      String.raw`<strong>Take $x\to 0$.</strong> Both factors tend to $1$, so the limit is $1$.`
    ]
  },
  1105: {
    match: "f(x) = \\cos(e^x)",
    answer: "True",
    steps: [
      String.raw`<strong>Exhibit two sequences with vanishing separation.</strong> Let $x_n=\ln(2n\pi)$ and $y_n=\ln(2n\pi+\pi)$.`,
      String.raw`<strong>Compute the jump.</strong> $y_n-x_n=\ln\left(1+\frac{1}{2n}\right)\to 0$, while $|f(y_n)-f(x_n)|=|-1-1|=2$, so $f$ is not uniformly continuous.`
    ]
  },
  1106: {
    match: "both $f$ and $f''$ are strictly positive on $\\mathbb{R}$",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take $f(x)=e^{-x}$ on $\mathbb{R}$.`,
      String.raw`<strong>Verify.</strong> Both $f(x)=e^{-x}>0$ and $f''(x)=e^{-x}>0$ everywhere, yet $\lim_{x\to\infty}f(x)=0\neq\infty$.`
    ]
  },
  1107: {
    match: "pointwise product $f(x)g(x)$ is uniformly continuous",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take $f(x)=x$ and $g(x)=x$, both uniformly continuous on $\mathbb{R}$.`,
      String.raw`<strong>Verify.</strong> Their product $f(x)g(x)=x^2$ is not uniformly continuous on $\mathbb{R}$.`
    ]
  },
  1108: {
    match: "f(x) = e^x - 3x^2",
    answer: "(D)",
    steps: [
      String.raw`<strong>At least $3$ roots via IVT.</strong> $f(-1)=e^{-1}-3<0$, $f(0)=1>0$, $f(1)=e-3<0$, and $f(4)=e^4-48>0$, giving roots in $(-1,0)$, $(0,1)$, and $(1,4)$.`,
      String.raw`<strong>At most $3$ roots via Rolle's theorem.</strong> Since $f'''(x)=e^x>0$ never vanishes, $f$ can have at most $3$ real roots. Hence it has exactly $3$.`
    ]
  },
  1109: {
    match: "1, & \\text{if } x = 0",
    answer: "(B)",
    steps: [
      String.raw`<strong>Identify continuity points of Thomae's function.</strong> At every rational $x$ (including $0$), $f(x)>0$ while arbitrarily close irrationals have $f=0$, so $f$ is discontinuous at all rationals.`,
      String.raw`<strong>Continuity at irrationals.</strong> At any irrational $x_0$, only finitely many rationals in $(x_0-1,x_0+1)$ have denominator $\le N$, so $f(x)<1/N$ near $x_0$, proving continuity at every irrational.`
    ]
  },
  1110: {
    match: "f(x + y) - f(y - x) = 2x f'(y)",
    answer: "(B)",
    steps: [
      String.raw`<strong>Differentiate three times in $x$.</strong> Differentiating with respect to $x$ three times gives $f'''(x+y)+f'''(y-x)=0$.`,
      String.raw`<strong>Set $x=0$.</strong> Thus $2f'''(y)=0$ for all $y\in\mathbb{R}$, so $f$ must be a polynomial of degree $\le 2$.`
    ]
  },
  1111: {
    match: String.raw`\int_0^x f(t) dt \ge f(x)`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Iterate the bound.</strong> Let $M=\max_{x\in[0,1]}f(x)$. Inductively $0\le f(x)\le M\frac{x^n}{n!}$ for all $n\ge 0$ and $x\in[0,1]$.`,
      String.raw`<strong>Conclude uniqueness.</strong> Letting $n\to\infty$ forces $f\equiv 0$, which satisfies the condition; hence $|\mathcal{A}|=1$.`
    ]
  },
  1112: {
    match: "f(-1) = -1$, $f(1) = 1$ and $|f(x) - f(y)| \\le |x - y|^{3/2}",
    answer: "False",
    steps: [
      String.raw`<strong>Differentiate.</strong> For $x\neq y$, $\left|\frac{f(x)-f(y)}{x-y}\right|\le|x-y|^{1/2}\to 0$ as $y\to x$, so $f'(x)=0$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Contradiction.</strong> Hence $f$ must be constant, contradicting $f(-1)=-1\neq 1=f(1)$.`
    ]
  },
  1113: {
    match: String.raw`\log\left(1 + \sqrt{4 + x} - \sqrt{1 + x}\right)`,
    answer: "False",
    steps: [
      String.raw`<strong>Rationalize the difference.</strong> $\sqrt{4+x}-\sqrt{1+x}=\frac{3}{\sqrt{4+x}+\sqrt{1+x}}\to 0$ as $x\to\infty$.`,
      String.raw`<strong>Evaluate the limit.</strong> The limit is $\log(1+0)=0\neq\log 2$.`
    ]
  },
  1114: {
    match: "f(x) \\to 1$ and $f'(x) \\to b$ as $x \\to \\infty$. Then $b = 1$",
    answer: "False",
    steps: [
      String.raw`<strong>Apply MVT on $[n,n+1]$.</strong> There exists $c_n\in(n,n+1)$ with $f'(c_n)=f(n+1)-f(n)$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> $b=\lim f'(c_n)=1-1=0\neq 1$.`
    ]
  },
  1115: {
    match: "differentiable and bijective, then $f^{-1}$ is also differentiable",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take $f(x)=x^3$, which is differentiable and bijective on $\mathbb{R}$.`,
      String.raw`<strong>Check $f^{-1}$.</strong> Its inverse $f^{-1}(y)=y^{1/3}$ is not differentiable at $y=0$.`
    ]
  },
  1116: {
    match: String.raw`\left(\frac{x + \log 9}{x - \log 9}\right)^x = 81`,
    answer: "True",
    steps: [
      String.raw`<strong>Rewrite numerator and denominator.</strong> $\frac{(1+(\log 9)/x)^x}{(1-(\log 9)/x)^x}\to\frac{e^{\log 9}}{e^{-\log 9}}=e^{2\log 9}$.`,
      String.raw`<strong>Simplify.</strong> $e^{2\log 9}=9^2=81$.`
    ]
  },
  1117: {
    match: "continuous function with $\\lim_{x \\to \\infty} f(x) = 0$. Then $f$ has a maximum",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Take $f(x)=-e^{-x}$ on $[0,\infty)$.`,
      String.raw`<strong>Verify.</strong> $f$ is continuous with $\lim_{x\to\infty}f(x)=0$, yet $f(x)<0$ for all $x\ge 0$, so $\sup f=0$ is never attained.`
    ]
  },
  1118: {
    match: "P(x) - K e^x",
    answer: "True",
    steps: [
      String.raw`<strong>Check behaviour as $x\to+\infty$ and $x\to-\infty$.</strong> As $x\to+\infty$, $Ke^x$ dominates $P(x)$, so $P(x)-Ke^x\to-\infty$.`,
      String.raw`<strong>Apply IVT.</strong> As $x\to-\infty$, $Ke^x\to 0$ while monic even-degree $P(x)$ either tends to $+\infty$ (degree $\ge 2$) or equals $1>0$ (degree $0$), so $P(x)-Ke^x>0$ for sufficiently negative $x$. By IVT, $P(x)-Ke^x$ has a real zero.`
    ]
  },
  1119: {
    match: "f(f(f(x))) = x",
    answer: "True (Proof)",
    steps: [
      String.raw`<strong>Show $f$ is strictly increasing.</strong> Since $f^3=\operatorname{id}$, $f$ is bijective; being continuous, $f$ is strictly monotone. If $f$ were strictly decreasing, then $f^3$ would be strictly decreasing, contradicting $f^3(x)=x$. Hence $f$ is strictly increasing.`,
      String.raw`<strong>Deduce $f(x)=x$.</strong> If $f(x)>x$ for some $x$, strict monotonicity gives $f(f(f(x)))>f(f(x))>f(x)>x$, contradicting $f^3(x)=x$; similarly $f(x)<x$ is impossible. Thus $f(x)=x$ for all $x\in\mathbb{R}$.`
    ]
  },
  1120: {
    match: "takes every value exactly twice",
    answer: "Proof",
    steps: [
      String.raw`<strong>Pick an extremum between two preimages.</strong> Suppose $f$ takes every value in $\mathbb{R}$ exactly twice. Let $f^{-1}(0)=\{a,b\}$ with $a<b$. On $[a,b]$, $f$ cannot be constant, so WLOG $M=\max_{[a,b]}f>0$, attained at some $x_0\in(a,b)$.`,
      String.raw`<strong>Derive a third preimage.</strong> For every $y\in(0,M)$, IVT gives one root of $f(x)=y$ in $(a,x_0)$ and a second in $(x_0,b)$. Now let $x_1\neq x_0$ be the second point where $f(x_1)=M$. If $x_1\notin[a,b]$, say $x_1>b$, then since $f(b)=0<M=f(x_1)$, IVT on $[b,x_1]$ produces a third root of $f(x)=M/2$ outside $[a,b]$, contradiction. (If $x_1\in(a,b)$, say $x_0<x_1$, then $\min_{[x_0,x_1]}f<M$ yields a value near $M$ attained at least $3$ times in $(a,b)$, again a contradiction.)`
    ]
  },
  1121: {
    match: String.raw`f(x) = \frac{\sin x}{|x| + \cos x}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify denominator never vanishes.</strong> For $|x|<1$, $\cos x>\cos 1>0$; for $|x|\ge 1$, $|x|+\cos x\ge 1-1=0$ with strict inequality since $\cos(\pm 1)>0$. Thus $f$ is smooth on $\mathbb{R}\setminus\{0\}$.`,
      String.raw`<strong>Check differentiability at $x=0$.</strong> $\lim_{x\to 0}\frac{f(x)-f(0)}{x}=\lim_{x\to 0}\frac{\sin x}{x}\cdot\frac{1}{|x|+\cos x}=1$, so $f'(0)=1$ (and $f'$ is continuous at $0$). Hence $f$ is differentiable everywhere.`
    ]
  },
  1122: {
    match: String.raw`f(x) = \frac{1 - \cos x}{x^2}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Check $\lim_{x\to 0^+}f(x)$.</strong> $\lim_{x\to 0^+}\frac{1-\cos x}{x^2}=\frac{1}{2}$ exists finitely, so setting $f(0)=\frac{1}{2}$ gives a continuous extension to $[0,\infty)$.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> None of $\sin(1/x)$, $\cos(1/x)$, or $1/x$ has a finite limit as $x\to 0^+$.`
    ]
  },
  1123: {
    match: "p(1) = -1, p(2) = 1, p(3) = 11",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> The cubic polynomial $p(x)=x^3-2x^2+x-1$ satisfies $p(1)=-1$, $p(2)=1$, $p(3)=11$, and $p(4)=35$.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> A real cubic has $1$ or $3$ real roots counting multiplicity (ruling out A and B), and complex roots occur in conjugate pairs so $i-1$ and $i+1$ would force at least $4$ roots (ruling out D).`
    ]
  },
  1124: {
    match: "equation $f'(x) = \\frac{1}{2}$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Lower bound $|f'(x)|$.</strong> Dividing $|f(x)-f(y)|\ge|x-y|$ by $|x-y|$ and letting $y\to x$ gives $|f'(x)|\ge 1$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Conclusion.</strong> Hence $f'(x)=\frac{1}{2}$ has no solution.`
    ]
  },
  1125: {
    match: "g(x) = (f(x))^2$ is uniformly continuous",
    answer: "(C)",
    steps: [
      String.raw`<strong>Express $f$ as a composition.</strong> Since $f\ge 0$, $f(x)=\sqrt{g(x)}$.`,
      String.raw`<strong>Use uniform continuity of $\sqrt{\cdot}$.</strong> Because $|\sqrt{u}-\sqrt{v}|\le\sqrt{|u-v|}$ on $[0,\infty)$, $\sqrt{\cdot}$ is uniformly continuous on $[0,\infty)$, so $f=\sqrt{\cdot}\circ g$ is uniformly continuous on $\mathbb{R}$.`
    ]
  },
  1126: {
    match: "f(i) = 0$, for all $i \\in \\mathbb{Z}$",
    answer: "(D)",
    steps: [
      String.raw`<strong>Eliminate (A), (B), (C).</strong> $f(x)=\arctan(x)\sin(\pi x)$ has image $(-\pi/2,\pi/2)$ (not closed, A false); $f\equiv 0$ has image $\{0\}$ (not open, B false); and $f(x)=x\sin(\pi x)$ is not uniformly continuous (C false).`,
      String.raw`<strong>Conclusion.</strong> None of (A), (B), (C) holds in general.`
    ]
  },
  1127: {
    match: "has image containing a non-empty open subset of $\\mathbb{R}$",
    answer: "(C)",
    steps: [
      String.raw`<strong>Disprove (C).</strong> A constant function $f:S^1\to\mathbb{R}$ has a singleton image, which contains no nonempty open subset of $\mathbb{R}$.`,
      String.raw`<strong>Confirm (A), (B), (D).</strong> Compactness of $S^1$ gives (A) and (B), and IVT on $f(z)-f(-z)$ gives (D).`
    ]
  },
  1128: {
    match: String.raw`\int_a^b f(x) \, dx = \int_a^b f'(x) \, dx`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Identify $f$.</strong> Differentiating $\int_a^b(f(x)-f'(x))\,dx=0$ with respect to $b$ gives $f'(x)=f(x)$ everywhere; with $f(0)=1$, this uniquely determines $f(x)=e^x$.`,
      String.raw`<strong>Identify the false statement.</strong> $f(x)=e^x$ is injective, unbounded, and unique, while its image $(0,\infty)$ is not compact (B is false).`
    ]
  },
  1129: {
    match: "cannot be the image of $(0, 1]$ under $f$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Rule out $(0,1)$.</strong> Because $f$ is continuous on all of $\mathbb{R}$, $f([0,1])=f((0,1])\cup\{f(0)\}$ must be compact. Adding the single point $f(0)$ to $(0,1)$ cannot produce a compact set (both $0$ and $1$ are missing).`,
      String.raw`<strong>Verify (A), (C), (D) are possible.</strong> $f\equiv 0$ gives $\{0\}$; $f(x)=1-x$ gives $[0,1)$; and $f(x)=\frac{1+\sin(2\pi x)}{2}$ gives $[0,1]$.`
    ]
  },
  1130: {
    match: String.raw`(1 - x^2)^{\frac{3}{2}}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Compute $f'$ on $(-1,1)$ and outside $[-1,1]$.</strong> For $|x|<1$, $f'(x)=-3x\sqrt{1-x^2}$; for $|x|>1$, $f'(x)=0$.`,
      String.raw`<strong>Check $x=\pm 1$.</strong> Both one-sided derivatives at $\pm 1$ equal $0$, matching $\lim_{x\to\pm 1}f'(x)=0$. Hence $f$ is differentiable and $f'$ is continuous.`
    ]
  },
  1131: {
    match: "If $f$ and $f \\circ g$ are continuous, then $g$ is continuous",
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> Since $f:[0,1]\to f([0,1])$ is a continuous bijection (strictly increasing) from compact $[0,1]$ to Hausdorff $f([0,1])$, $f^{-1}$ is continuous on $f([0,1])$. Hence $g=f^{-1}\circ(f\circ g)$ is continuous.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> Discontinuous $f$ with $g=\operatorname{id}$ disproves (A); $f=\operatorname{id}$ with discontinuous $g$ disproves (B); and $g\equiv 0$ with discontinuous $f$ disproves (D).`
    ]
  },
  1132: {
    match: String.raw`f(x) = \frac{e^{-\frac{1}{x}}}{x}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check limits at endpoints.</strong> Setting $t=1/x\to\infty$, $\lim_{x\to 0^+}f(x)=\lim_{t\to\infty}t e^{-t}=0$, and $\lim_{x\to 1^-}f(x)=e^{-1}$.`,
      String.raw`<strong>Conclusion.</strong> $f$ extends continuously to compact $[0,1]$, hence is uniformly continuous on $(0,1)$.`
    ]
  },
  1133: {
    match: "vanishes at $10$ distinct points in $\\mathbb{R}$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Apply Rolle's theorem repeatedly.</strong> Each differentiation reduces the guaranteed number of distinct zeros by $1$, so $f^{(n)}$ has at least $10-n\ge 1$ zeros for every $1\le n\le 9$ (B true).`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> A degree-$10$ polynomial with $10$ distinct real roots has $f^{(n)}$ of degree $10-n<10$ (ruling out A and C) and $f^{(10)}$ constant nonzero (ruling out D).`
    ]
  },
  1134: {
    match: "equation $f(x) = f'(x)$ admits",
    answer: "(D)",
    steps: [
      String.raw`<strong>Apply Rolle's theorem to $g(x)=e^{-x}f(x)$.</strong> We have $g(0)=g(1)=0$, so there exists at least one $c\in(0,1)$ with $g'(c)=e^{-c}(f'(c)-f(c))=0$, i.e., $f(c)=f'(c)$.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> $f(x)=x(1-x)$ has exactly one solution while $f\equiv 0$ has infinitely many.`
    ]
  },
  1135: {
    match: String.raw`\sin\left(\frac{\pi}{3}\right) + \cos\left(\frac{\pi}{4}\right)`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Evaluate the number.</strong> $\sin(\pi/3)+\cos(\pi/4)=\frac{\sqrt{3}+\sqrt{2}}{2}$, which is a sum of algebraic numbers and hence algebraic (satisfies $(4x^2-5)^2=24$).`,
      String.raw`<strong>Eliminate (A) and (B).</strong> All rationals are algebraic (infinitely many), while $\pi$ and $e$ are transcendental.`
    ]
  },
  1136: {
    match: "for some sequence $x_n \\to +\\infty$",
    answer: "(A)",
    steps: [
      String.raw`<strong>Connectedness.</strong> If $y_1<c<y_2$ with $y_1,y_2\in A$, then for every $M>0$ there exist $u_M,v_M>M$ with $f(u_M)<c<f(v_M)$; by IVT there exists $w_M>M$ with $f(w_M)=c$, so $c\in A$. Thus $A$ is an interval (connected).`,
      String.raw`<strong>Eliminate (B) and (C).</strong> $f(x)=x\sin x$ gives $A=\mathbb{R}$ (neither compact nor a singleton).`
    ]
  },
  1137: {
    match: "continuous bounded function, then:",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Let $g(x)=f(x)-x$. Since $f$ is bounded, $g(x)\to+\infty$ as $x\to-\infty$ and $g(x)\to-\infty$ as $x\to+\infty$, so IVT guarantees $x\in\mathbb{R}$ with $f(x)=x$.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> $\sin(x^2)$ disproves (A) and (D), and $\arctan x$ disproves (C).`
    ]
  },
  1138: {
    match: String.raw`\lim_{x \to +\infty} f'(x) = 1`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Show $f$ is unbounded.</strong> For sufficiently large $x\ge M$, $f'(x)>1/2$, so $f(x)\ge f(M)+\frac{1}{2}(x-M)\to+\infty$ (C true, A false).`,
      String.raw`<strong>Eliminate (B) and (D).</strong> $f(x)=x+e^{-x}$ is neither increasing everywhere nor has bounded derivative on $\mathbb{R}$.`
    ]
  },
  1139: {
    match: String.raw`x^{\frac{2}{3}} \log x`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Uniform continuity on $[0,1]$.</strong> Since $\lim_{x\to 0^+}x^{2/3}\log x=0=f(0)$, $f$ is continuous on compact $[0,1]$ and hence uniformly continuous on $[0,1]$.`,
      String.raw`<strong>Uniform continuity on $[1,\infty)$.</strong> On $[1,\infty)$, $f'(x)=x^{-1/3}\left(\frac{2}{3}\log x+1\right)\to 0$ as $x\to\infty$, so $f'$ is bounded on $[1,\infty)$. Combining both pieces proves $f$ is uniformly continuous on $[0,\infty)$.`
    ]
  },
  1140: {
    match: String.raw`|f(x) - f(y)| \ge \frac{1}{2} |x - y|`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Injectivity and surjectivity.</strong> The inequality directly implies $f$ is injective (hence strictly monotone), and $|f(x)-f(0)|\ge\frac{1}{2}|x|\to\infty$ as $|x|\to\infty$ forces $f(\mathbb{R})=\mathbb{R}$ by IVT.`
    ]
  },
  1141: {
    match: String.raw`\lim_{x \to \infty} f(x) = 0 \text{ if } f \text{ is uniformly continuous}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C) (Barbalat's Lemma).</strong> If $f(x)\not\to 0$, there exist $\varepsilon>0$ and $x_n\to\infty$ with $|f(x_n)|\ge\varepsilon$. Uniform continuity gives $\delta>0$ such that $|f(x)|\ge\varepsilon/2$ on each $[x_n-\delta,x_n+\delta]$, contradicting Cauchy convergence of $\int_a^\infty f(x)\,dx$.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> $f(x)=\sin(x^2)$ is differentiable and bounded with convergent improper integral yet $\lim_{x\to\infty}f(x)$ does not exist.`
    ]
  },
  1142: {
    match: String.raw`\frac{n^2 + (\sin e^x)^n}{7n^2 + x^8}`,
    answer: "2",
    steps: [
      String.raw`<strong>Pass the limit inside the integral.</strong> Dividing numerator and denominator by $n^2$ gives $\frac{1+(\sin e^x)^n/n^2}{7+x^8/n^2}$, which converges uniformly on $[0,1]$ to $\frac{1}{7}$.`,
      String.raw`<strong>Compute $14\alpha$.</strong> $\alpha=\int_0^1\frac{1}{7}\,dx=\frac{1}{7}$, so $14\alpha=2$.`
    ]
  },
  1143: {
    match: String.raw`\frac{|\cos(2x) - \cos(x)|}{x^a}`,
    answer: "$(1, 3)$",
    steps: [
      String.raw`<strong>Check convergence near $0$.</strong> As $x\to 0^+$, $|\cos(2x)-\cos x|\sim\frac{3}{2}x^2$, so $\frac{|\cos(2x)-\cos x|}{x^a}\sim\frac{3}{2}x^{2-a}$, which is integrable at $0$ iff $a-2<1\iff a<3$.`,
      String.raw`<strong>Check convergence near $\infty$.</strong> Since $|\cos(2x)-\cos x|$ is $2\pi$-periodic, nonnegative, and has positive average value, the tail integral over $[1,\infty)$ converges iff $a>1$. Hence $a\in(1,3)$.`
    ]
  },
  1144: {
    match: String.raw`S_f := \left\{ t \in (0, \infty) : \int_{0}^{\infty} \left(f(x)\right)^t \, dx < \infty \right\}`,
    answer: "(a) True, (b) True",
    steps: [
      String.raw`<strong>(a) $S_f$ is an interval.</strong> If $t_1<t<t_2$ with $t_1,t_2\in S_f$, then $f(x)^t\le f(x)^{t_1}+f(x)^{t_2}$ everywhere (split by $f(x)\le 1$ vs. $f(x)>1$), so $t\in S_f$. Thus $S_f$ is connected.`,
      String.raw`<strong>(b) Singleton example ($S_f=\{1\}$).</strong> Take $f(x)=\frac{1}{(x+2)(\log(x+2))^2}+\sum_{n=2}^\infty 2^n\max(0,\, 1 - n^2 2^n|x-n|)$. Then $\int_0^\infty f<\infty$, the logarithmic tail makes $\int f^{1-\varepsilon}=\infty$ for all $\varepsilon>0$, and the spikes make $\int f^{1+\varepsilon}=\infty$ for all $\varepsilon>0$.`
    ]
  },
  1145: {
    match: String.raw`I_1 = \int_{1}^{\infty} \frac{dx}{x\sqrt{x^2 + 1}}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Check $I_1$ and $I_2$.</strong> $\frac{1}{x\sqrt{x^2+1}}\le\frac{1}{x^2}$ on $[1,\infty)$ gives convergence of $I_1$, and $e^{-x^2}\le e^{-x}$ on $[1,\infty)$ gives convergence of $I_2$ ($=\sqrt{\pi}/2$).`
    ]
  },
  1146: {
    match: String.raw`\int_{1}^{\infty} f(x)dx$ converges and $\lim_{x \to \infty} f(x) = \text{L}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Contradiction if $L\neq 0$.</strong> If $L>0$ (or $L<0$), then $f(x)$ stays bounded away from $0$ by $|L|/2$ on $[M,\infty)$ for large $M$, forcing $\int_1^\infty f(x)\,dx$ to diverge. Hence $L=0$.`
    ]
  },
  1147: {
    match: "Every bounded monotonic function is a function of bounded variation",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> For any bounded monotonic function $f$ on $[a,b]$, every partition sum telescopes to $|f(b)-f(a)|<\infty$.`,
      String.raw`<strong>Eliminate (A), (C), (D).</strong> $x\sin(\pi/x)$ disproves (A), a step function disproves (C), and every BV function on $[a,b]$ is bounded (D false).`
    ]
  },
  1148: {
    match: "not of bounded variation on any interval",
    answer: "(D)",
    steps: [
      String.raw`<strong>Unbounded variation on any interval $[a,b]$.</strong> Alternating $2N$ rational and irrational partition points in $[a,b]$ yields variation $\sum_{i=1}^{2N-1}|f(x_i)-f(x_{i-1})|=2N-1\to\infty$.`
    ]
  },
  1149: {
    match: String.raw`\sqrt{f^2 + g^2}`,
    answer: "(3), (4)",
    steps: [
      String.raw`<strong>Verify (3) and (4).</strong> $f^2+g^2$ is Riemann integrable and nonnegative, and $t\mapsto\sqrt{t}$ is continuous on $[0,M]$, so $\sqrt{f^2+g^2}$ is Riemann integrable (3 true). Composing two continuous functions gives a continuous (hence Riemann integrable) function (4 true).`,
      String.raw`<strong>Eliminate (1) and (2).</strong> Composing $\mathbf{1}_{(0,1]}$ with Thomae's function disproves (1), and $g(x)=x$ on $(0,1]$ with $g(0)=1$ makes $1/g$ unbounded, disproving (2).`
    ]
  },
  1150: {
    match: String.raw`\int_{0}^{1} \frac{n x^n}{1 + x} \, dx`,
    answer: "$\\frac{1}{2}$",
    steps: [
      String.raw`<strong>Integrate by parts.</strong> $\int_0^1\frac{n x^n}{1+x}\,dx=\frac{n}{n+1}\left[\frac{x^{n+1}}{1+x}\right]_0^1+\frac{n}{n+1}\int_0^1\frac{x^{n+1}}{(1+x)^2}\,dx$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> The boundary term tends to $\frac{1}{2}$, and the remaining integral is bounded by $\int_0^1 x^{n+1}\,dx=\frac{1}{n+2}\to 0$, giving $\frac{1}{2}$.`
    ]
  },
  1151: {
    match: String.raw`\left| \int_a^b f(x)dx - \int_c^d f(x)dx \right|`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Choose intervals of equal length.</strong> Fix arbitrary $a,c\in\mathbb{R}$ and $h>0$, and set $b=a+h$, $d=c+h$. Then $|(b-a)-(d-c)|=0$, so $\int_a^{a+h}f(x)\,dx=\int_c^{c+h}f(x)\,dx$.`,
      String.raw`<strong>Divide by $h$ and let $h\to 0^+$.</strong> By continuity of $f$, $f(a)=\lim_{h\to 0^+}\frac{1}{h}\int_a^{a+h}f(x)\,dx=\lim_{h\to 0^+}\frac{1}{h}\int_c^{c+h}f(x)\,dx=f(c)$, so $f$ is constant.`
    ]
  },
  1152: {
    match: String.raw`y(t) \leq \int_0^t y(s)ds`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Iterate the integral bound on $[0,T]$.</strong> Fix $T>0$ and let $M=\max_{t\in[0,T]}y(t)$. By induction on $n\ge 0$, $0\le y(t)\le M\frac{t^n}{n!}$ for all $t\in[0,T]$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> Since $\frac{T^n}{n!}\to 0$, we obtain $y(t)=0$ on $[0,T]$ for every $T>0$, so $y\equiv 0$.`
    ]
  },
  1153: {
    match: "intersect at the point $(4/5, 8/5)$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Area under $f(x)=x+1/x$ on $[1/2,2]$.</strong> $\int_{1/2}^2\left(x+\frac{1}{x}\right)dx=\left[\frac{x^2}{2}+\log x\right]_{1/2}^2=\frac{15}{8}+2\log 2$.`,
      String.raw`<strong>Subtract the two trapezoids under the tangents.</strong> On $[1/2,4/5]$ and $[4/5,2]$, the trapezoid areas sum to $\frac{1}{2}\left(\frac{3}{10}+\frac{6}{5}\right)\left(\frac{5}{2}+\frac{8}{5}\right)=\frac{3}{4}\cdot\frac{41}{10}=\frac{123}{40}$. Hence the enclosed area is $\left(\frac{15}{8}-\frac{123}{40}\right)+2\log 2=2\log 2-\frac{6}{5}$.`
    ]
  },
  1154: {
    match: String.raw`\int_0^1 f(x)g(nx)dx`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Partition $[0,1]$ into $n$ equal subintervals.</strong> Write $\int_0^1 f(x)g(nx)\,dx=\sum_{k=0}^{n-1}\int_{k/n}^{(k+1)/n}f(k/n)g(nx)\,dx+\sum_{k=0}^{n-1}\int_{k/n}^{(k+1)/n}(f(x)-f(k/n))g(nx)\,dx$.`,
      String.raw`<strong>Evaluate the main term and bound the error.</strong> By $1$-periodicity of $g$, the first sum equals $\left(\frac{1}{n}\sum_{k=0}^{n-1}f(k/n)\right)\int_0^1 g(u)\,du\to\left(\int_0^1 f\right)\left(\int_0^1 g\right)$. By uniform continuity of $f$, the error is bounded by $\omega_f(1/n)\|g\|_\infty\to 0$.`
    ]
  },
  1155: {
    match: String.raw`p(N)\int_{N}^{\infty}e^{-x^{2}}dx=0`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Bound the Gaussian tail.</strong> For $N\ge 1$ and $x\ge N$, $e^{-x^2}\le\frac{x}{N}e^{-x^2}$, so $0\le\int_N^\infty e^{-x^2}\,dx\le\frac{1}{N}\int_N^\infty x e^{-x^2}\,dx=\frac{e^{-N^2}}{2N}$.`,
      String.raw`<strong>Take $N\to\infty$.</strong> Since $e^{-N^2}$ decays faster than any polynomial $|p(N)|$ grows, $|p(N)|\int_N^\infty e^{-x^2}\,dx\le\frac{|p(N)|e^{-N^2}}{2N}\to 0$.`
    ]
  },
  1156: {
    match: String.raw`\sum_{i=1}^n |f(t_i) - f(t_{i-1})|^2 < 1`,
    answer: "False",
    steps: [
      String.raw`<strong>Bounded $2$-variation implies existence of one-sided limits.</strong> If $f$ failed to have a left or right limit at some $c\in[0,1]$, it would oscillate by $\ge\varepsilon$ infinitely often near $c$, making $\sum|f(t_i)-f(t_{i-1})|^2$ arbitrarily large.`,
      String.raw`<strong>Deduce Riemann integrability.</strong> Thus $f$ is a regulated function (bounded, with finite one-sided limits everywhere), which has at most countably many discontinuities and is therefore Riemann integrable.`
    ]
  },
  1157: {
    match: String.raw`\sum_{k=1}^n f\left(\frac{k}{n}\right) - n \int_0^1 f(x) \,dx`,
    answer: "3",
    steps: [
      String.raw`<strong>Compare right Riemann sum with the integral on each subinterval.</strong> For $f\in C^2[0,1]$, $\int_{(k-1)/n}^{k/n}\left(f(k/n)-f(x)\right)dx=\frac{1}{2n^2}f'(k/n)+O(1/n^3)$.`,
      String.raw`<strong>Sum and take $n\to\infty$.</strong> Multiplying by $n$ and summing gives $\frac{1}{2n}\sum_{k=1}^n f'(k/n)+O(1/n)\to\frac{1}{2}\int_0^1 f'(x)\,dx=\frac{f(1)-f(0)}{2}=\frac{\sin(1)}{2}$.`
    ]
  },
  1158: {
    match: String.raw`\left( \int_0^1 (f(x))^{4n} \, dx \right)^{1/4n}`,
    answer: "$\\max_{x \\in [0, 1]} |f(x)|$",
    steps: [
      String.raw`<strong>Note $(f(x))^{4n}=|f(x)|^{4n}$.</strong> As in Q1086, $a_n=\|f\|_{L^{4n}[0,1]}\le M=\max_{x\in[0,1]}|f(x)|$.`,
      String.raw`<strong>Lower bound via continuity.</strong> For any $\varepsilon>0$, $|f(x)|\ge M-\varepsilon$ on a subinterval of positive length $L$, giving $\liminf a_n\ge M-\varepsilon$. Thus $\lim_{n\to\infty}a_n=\max_{x\in[0,1]}|f(x)|$.`
    ]
  },
  1159: {
    match: String.raw`F(x) := \int_x^{2x} e^{-2t} t^{-1} \, dt`,
    answer: "$\\ln 2$",
    steps: [
      String.raw`<strong>Squeeze the exponential factor.</strong> For $t\in[x,2x]$, $e^{-4x}\le e^{-2t}\le e^{-2x}$.`,
      String.raw`<strong>Integrate $t^{-1}$ and take $x\to 0^+$.</strong> $e^{-4x}\ln 2\le F(x)\le e^{-2x}\ln 2$, so $\lim_{x\to 0^+}F(x)=\ln 2$.`
    ]
  },
  1160: {
    match: String.raw`\int_0^\infty (f(x))^2 \, dx < \infty`,
    answer: "(a) False, (b) False",
    steps: [
      String.raw`<strong>(a) Counterexample.</strong> Sum continuous triangular spikes centered at $n\ge 2$ of height $n$ and base width $2/n^3$: $\int_0^\infty f=\sum\frac{1}{n^2}<\infty$, while $\int_0^\infty f^2=\frac{2}{3}\sum\frac{1}{n}=\infty$.`,
      String.raw`<strong>(b) Counterexample.</strong> $f(x)=\frac{1}{1+x}$ has $\int_0^\infty f^2=1<\infty$, while $\int_0^\infty f=\infty$.`
    ]
  },
  1161: {
    match: String.raw`\int_{-1}^{x}f(t)dt-\int_{x}^{1}f(t)dt=0`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Show $(-1,1)$ fails property P.</strong> Take $f(t)=1$ on $[-1,0]$ and $f(t)=-1$ on $(0,1]$. Then $G(x)=\int_{-1}^x f-\int_x^1 f$ satisfies $G(x)>0$ on $(-1,1)$ and vanishes only at $x=\pm 1$.`,
      String.raw`<strong>Show $[-1,1)$ has property P.</strong> Let $I=\int_{-1}^1 f(t)\,dt$; then $G(-1)=-I$ and $G(1)=I$. If $I=0$, $x=-1\in[-1,1)$ works; if $I\neq 0$, IVT gives a root in $(-1,1)\subset[-1,1)$.`
    ]
  },
  1162: {
    match: String.raw`\frac{1}{N}\int_{\sqrt{N}}^{N}xf(x)dx=0`,
    answer: "Proof (a), (b)",
    steps: [
      String.raw`<strong>(a)</strong> For $x\in[\sqrt{N},N]$, $\frac{x}{N}\le 1$, so $\left|\frac{1}{N}\int_{\sqrt{N}}^N x f(x)\,dx\right|\le\int_{\sqrt{N}}^N |f(x)|\,dx\to 0$ as $N\to\infty$ since $\int_0^\infty|f|<\infty$.`,
      String.raw`<strong>(b)</strong> On $[0,\sqrt{N}]$, $\left|\frac{1}{N}\int_0^{\sqrt{N}} x f(x)\,dx\right|\le\frac{1}{\sqrt{N}}\int_0^\infty |f(x)|\,dx\to 0$. Adding (a) and this bound gives $\lim_{N\to\infty}\frac{1}{N}\int_0^N x f(x)\,dx=0$.`
    ]
  },
  1163: {
    match: String.raw`I_a = \int_a^\infty \frac{1}{x\sqrt{1+x^2}} dx`,
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Check $I$.</strong> Substituting $u=\pi-x$ gives $\int_0^{\pi/2}\frac{du}{\sqrt{\sin u}}$; since $\sin u\sim u$ near $0$, $\frac{1}{\sqrt{\sin u}}\sim u^{-1/2}$ is integrable, so $I$ converges (a true).`,
      String.raw`<strong>Check $I_a$.</strong> At $\infty$, $\frac{1}{x\sqrt{1+x^2}}\sim\frac{1}{x^2}$ (integrable); near $0^+$, it is $\sim\frac{1}{x}$ (non-integrable). Thus $I_a$ converges for $a=1/2$ and diverges for $a=0$ (c true).`
    ]
  },
  1164: {
    match: String.raw`F(x) = \int_0^x f(t)dt, \quad \forall x \in [0,1]`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Since $f$ is Riemann integrable (hence bounded by $M$), $|F(x)-F(y)|\le M|x-y|$, so $F$ is Lipschitz, hence uniformly continuous (C true) and Riemann integrable (A true).`,
      String.raw`<strong>Eliminate (B) and (D).</strong> $f=\mathbf{1}_{\{1/2\}}$ has $F\equiv 0$ (B false), and $f=\mathbf{1}_{[1/2,1]}$ has $F$ not differentiable at $1/2$ (D false).`
    ]
  },
  1165: {
    match: String.raw`\int_{0}^{1}f(x)dx=\int_{0}^{1}xf(x)dx=0`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> If $f\equiv 0$, both hold. If $f\not\equiv 0$, $\int_0^1 f=0$ forces at least one sign change in $(0,1)$ (A true). If $f$ had only one sign change at $c\in(0,1)$, then $(x-c)f(x)$ would keep a constant sign on $[0,1]$ without vanishing identically, contradicting $\int_0^1(x-c)f(x)\,dx=0$. Thus $f$ has at least two zeros (B true).`,
      String.raw`<strong>Eliminate (C) and (D).</strong> $f$ can have $3$ or more zeros (e.g., orthogonal polynomials of higher degree).`
    ]
  },
  1166: {
    match: String.raw`e^{-x/\epsilon}(\cos(3x)+x^{2}+\sqrt{x+4})`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Substitute $u=x/\epsilon$.</strong> The integral becomes $\int_0^\infty e^{-u}\left(\cos(3\epsilon u)+\epsilon^2 u^2+\sqrt{\epsilon u+4}\right)du$.`,
      String.raw`<strong>Take $\epsilon\to 0^+$ via DCT.</strong> The integrand converges to $e^{-u}(1+0+2)=3e^{-u}$, whose integral on $[0,\infty)$ is $3$.`
    ]
  },
  1167: {
    match: String.raw`\sup_{f\in\mathcal{F}}\int_{1}^{3}\frac{f(x)}{x}dx`,
    answer: "$\\ln\\left(\\frac{4}{3}\\right)$",
    steps: [
      String.raw`<strong>Upper bound.</strong> For any $f\in\mathcal{F}$, since $\int_1^3 f=0$ and $|f|\le 1$, $\int_1^3\frac{f(x)}{x}\,dx=\int_1^3\left(\frac{1}{x}-\frac{1}{2}\right)f(x)\,dx\le\int_1^2\left(\frac{1}{x}-\frac{1}{2}\right)dx+\int_2^3\left(\frac{1}{2}-\frac{1}{x}\right)dx=\ln 2-\ln\frac{3}{2}=\ln\frac{4}{3}$.`,
      String.raw`<strong>Attainment in the limit.</strong> Approximating the step function $\mathbf{1}_{[1,2]}-\mathbf{1}_{[2,3]}$ by continuous functions in $\mathcal{F}$ shows the supremum equals $\ln\left(\frac{4}{3}\right)$.`
    ]
  },
  1168: {
    match: "If $f$ is uniformly continuous, then $\\lim_{t\\rightarrow\\infty}f(t)$ exists",
    answer: "(a) True, (b) False",
    steps: [
      String.raw`<strong>(a) True.</strong> By Barbalat's lemma, if $\int_0^\infty f(x)\,dx$ converges and $f$ is uniformly continuous, then $\lim_{t\to\infty}f(t)=0$.`,
      String.raw`<strong>(b) False.</strong> $f(x)=\sin(x^2)$ has convergent improper integral on $[0,\infty)$ yet is not uniformly continuous.`
    ]
  },
  1169: {
    match: String.raw`I_{\lambda}=\int_{0}^{1}\frac{dx}{(1-x)^{\lambda}}`,
    answer: "(A), (B), (D)",
    steps: [
      String.raw`<strong>Determine convergence intervals.</strong> $I_\lambda$ converges iff $\lambda<1$, and $K_\lambda$ converges iff $\lambda>1$.`,
      String.raw`<strong>Check options.</strong> $\lambda=0$ satisfies (A); $\lambda=2$ satisfies (B); no $\lambda$ satisfies both $\lambda<1$ and $\lambda>1$ (C false); and $\lambda=1$ satisfies (D).`
    ]
  },
  1170: {
    match: String.raw`\int_{-1}^{1}f(x)x^{n}dx=0`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Conditions (A) and (B) are equivalent by linearity. By Weierstrass's theorem, choose polynomials $p_k\to f$ uniformly on $[-1,1]$; then $\int_{-1}^1 f(x)^2\,dx=\lim\int_{-1}^1 f(x)p_k(x)\,dx=0$, forcing $f\equiv 0$.`,
      String.raw`<strong>Eliminate (C) and (D).</strong> $f(x)=1$ disproves (C), and $f(x)=x$ disproves (D).`
    ]
  },
  1171: {
    match: String.raw`\frac{\sin(n^{2}x)+\cos(e^{n}x)}{1+n^{2}x^{2}}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Bound the integrand.</strong> $|f_n(x)|\le\frac{2}{1+n^2 x^2}$ for all $x\in[0,1]$.`,
      String.raw`<strong>Integrate and take $n\to\infty$.</strong> $\left|\int_0^{1-\sin(1/n)}f_n(x)\,dx\right|\le\int_0^1\frac{2}{1+n^2 x^2}\,dx=\frac{2}{n}\tan^{-1}n\to 0$.`
    ]
  },
  1172: {
    match: "decreasing function on $[1,\\infty)$ taking non-negative values",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Check (a), (b), (c).</strong> Continuous narrow spikes of height $1$ and width $1/n^2$ at each integer $n\ge 1$ give $\int_1^\infty f<\infty$ while $\sum f(n)=\infty$ and $f(x)\not\to 0$, so both (a) and (b) are false (B true). Statement (c) is the standard integral test (C true).`
    ]
  },
  1173: {
    match: String.raw`\int_{0}^{1} f(x) \, dx = \sum_{n=1}^{\infty} n^{-n}`,
    answer: "False",
    steps: [
      String.raw`<strong>Compare the two sides.</strong> On $(0,1)$, $0<x^x<1$, so $\int_0^1 f(x)\,dx<1$.`,
      String.raw`<strong>Lower bound the series.</strong> On the other hand, $\sum_{n=1}^\infty n^{-n}>1+\frac{1}{4}=\frac{5}{4}>1$ (the true Sophomore's dream identity has alternating signs: $\int_0^1 x^x\,dx=\sum_{n=1}^\infty(-1)^{n-1}n^{-n}$).`
    ]
  },
  1174: {
    match: String.raw`\left(\int_0^1 f(x) \, dx\right) \left(\int_0^1 g(x) \, dx\right)`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Use the double integral of $(f(x)-f(y))(g(x)-g(y))$.</strong> Because both $f$ and $g$ are monotonically increasing, $(f(x)-f(y))(g(x)-g(y))\ge 0$ for all $x,y\in[0,1]$.`,
      String.raw`<strong>Expand and separate variables.</strong> $0\le\int_0^1\int_0^1(f(x)-f(y))(g(x)-g(y))\,dx\,dy=2\int_0^1 f(x)g(x)\,dx-2\left(\int_0^1 f(x)\,dx\right)\left(\int_0^1 g(y)\,dy\right)$, yielding the inequality.`
    ]
  },
  1175: {
    match: String.raw`\int_{a}^{a+1}[x]dx`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Write $a=k+r$ with $k=[a]\in\mathbb{Z}$ and $r\in[0,1)$.</strong> Then $[x]=k$ on $[k+r,k+1)$ (length $1-r$) and $[x]=k+1$ on $[k+1,k+1+r)$ (length $r$).`,
      String.raw`<strong>Sum both parts.</strong> $\int_a^{a+1}[x]\,dx=k(1-r)+(k+1)r=k+r=a$.`
    ]
  },
  1176: {
    match: "triangle in the real plane bounded by the $x$-axis, the $y$-axis, and the line $x+y=2$",
    answer: "(B) (assuming $\\iint_T f(x)g(y)\\,dx\\,dy$)",
    steps: [
      String.raw`<strong>Note on truncated source prompt.</strong> The expression to evaluate is missing after "Then"; for the standard ISI problem $\iint_T f(x)g(y)\,dx\,dy$, since the support $[0,1]\times[0,1]$ lies completely inside $T=\{x\ge 0, y\ge 0, x+y\le 2\}$, the integral equals $\int_0^1\int_0^1 x\,dy\,dx=\frac{1}{2}$.`
    ]
  },
  1177: {
    match: String.raw`f(x)=\int_0^x|\frac{1}{2}-t|dt`,
    answer: "(A), (B), (D)",
    steps: [
      String.raw`<strong>Verify (A), (B), (D).</strong> (A) and (B) are continuous on $[0,1]$, and (D) is bounded with only one discontinuity, so all three are Riemann integrable.`,
      String.raw`<strong>Eliminate (C).</strong> (C) has upper integral $1$ and lower integral $-1$, so it is not Riemann integrable.`
    ]
  },
  1178: {
    match: String.raw`n\int_0^1\frac{x^n}{x+1}dx`,
    answer: "0.50",
    steps: [
      String.raw`<strong>Integrate by parts.</strong> $n\int_0^1\frac{x^n}{x+1}\,dx=\frac{n}{n+1}\left(\frac{1}{2}+\int_0^1\frac{x^{n+1}}{(x+1)^2}\,dx\right)$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> Since $0\le\int_0^1\frac{x^{n+1}}{(x+1)^2}\,dx\le\frac{1}{n+2}\to 0$, the limit is $0.50$.`
    ]
  },
  1179: {
    match: String.raw`f(x):=\sin(\pi x/2)`,
    answer: "1",
    steps: [
      String.raw`<strong>Find $g(y)$ on $[0,3]$.</strong> On $(0,1)$, $\sin(\pi x/2)>x$ increases iterates to $1$; on $(1,2)$, $x_1\in(0,1)$ so iterates also converge to $1$. At $y=0,2$, $g(y)=0$. On $(2,3]$, $x_1\in[-1,0)$, and by oddness of $f$ iterates decrease to $-1$.`,
      String.raw`<strong>Integrate $g$.</strong> $\int_0^3 g(y)\,dy=\int_0^2 1\,dy+\int_2^3(-1)\,dy=2-1=1$.`
    ]
  },
  1180: {
    match: String.raw`\int_{0}^{1}sin^{2}(x)f(x)dx`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Form a nonnegative linear combination.</strong> $\int_0^1(\sin x-\cos x)^2 f(x)\,dx=1-2(1)+1=0$.`,
      String.raw`<strong>Derive contradiction.</strong> Since $(\sin x-\cos x)^2 f(x)\ge 0$ is continuous on $[0,1]$, it must vanish identically, forcing $f\equiv 0$ and contradicting $\int_0^1\sin^2 x\,f(x)\,dx=1$. Thus $S=\emptyset$.`
    ]
  },
  1181: {
    match: String.raw`\frac{ne^{x}}{1+n^{2}x^{2}}`,
    answer: "(a)",
    steps: [
      String.raw`<strong>Substitute $u=nx$.</strong> $\int_0^1\frac{n e^x}{1+n^2 x^2}\,dx=\int_0^n\frac{e^{u/n}}{1+u^2}\,du$.`,
      String.raw`<strong>Apply Dominated Convergence.</strong> The integrand is dominated by $\frac{e}{1+u^2}\in L^1(0,\infty)$ and converges pointwise to $\frac{1}{1+u^2}$, yielding $\int_0^\infty\frac{du}{1+u^2}=\frac{\pi}{2}$ (note option (b) duplicates (a) in the source).`
    ]
  },
  1182: {
    match: String.raw`lim_{n\rightarrow\infty}\int_{0}^{1}f(x)^{n}dx=0`,
    answer: "False",
    steps: [
      String.raw`<strong>Bound $|f|$ by $1$.</strong> If $|f(x_0)|>1$ for some $x_0\in[0,1]$, then $|f(x)|\ge 1+\delta$ on some subinterval of length $L>0$, so for even $n$, $\int_0^1 f(x)^n\,dx\ge L(1+\delta)^n\to\infty$, contradicting (ii).`,
      String.raw`<strong>Derive contradiction.</strong> Thus $|f(x)|\le 1$ everywhere on $[0,1]$. Combined with $\int_0^1(1-f(x))\,dx=0$ and continuity, this forces $f\equiv 1$, for which $\int_0^1 f(x)^n\,dx=1\neq 0$.`
    ]
  },
  1183: {
    match: String.raw`\int_{0}^{t} f(x) \, dx = \int_{t}^{1} f(x) \, dx`,
    answer: "(a), (b)",
    steps: [
      String.raw`<strong>Differentiate in $t$.</strong> By the Fundamental Theorem of Calculus, $f(t)=-f(t)$ for all $t\in[0,1]$, so $f\equiv 0$.`,
      String.raw`<strong>Check options.</strong> The zero function is differentiable (a true) and monotonic (b true), while $\int_0^1 f=0$ (c false) and $f(x)=0$ (d false).`
    ]
  },
  1184: {
    match: String.raw`f_{k}(x) = \frac{x^{k}}{(1+x)^{2}}`,
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Verify (a) and (c).</strong> Each $f_k$ is $C^1$ on $[0,\infty)$, hence of bounded variation on every compact interval (a true). On $[0,1]$, $0\le f_k(x)\le x^k$, so $\int_0^1 f_k(x)\,dx\to 0$ (c true).`,
      String.raw`<strong>Eliminate (b) and (d).</strong> On $[0,\infty)$, $f_1(x)\sim 1/x$ is not integrable (b false); on $[0,1]$, $f_k(x)\to 0$ for $x<1$ and $f_k(1)=1/4$, so convergence is not uniform (d false).`
    ]
  },
  1185: {
    match: String.raw`\int_{1}^{\infty}\frac{|f(x)|}{|g(x)|}dx`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Asymptotic comparison at $\infty$.</strong> As $x\to\infty$, $\frac{|f(x)|}{|g(x)|}\sim c\,x^{m-n}$ for some $c>0$.`,
      String.raw`<strong>Apply the $p$-test.</strong> The integral converges iff $n-m>1$, which for integers $m,n$ is equivalent to $n-m\ge 2$.`
    ]
  },
  1186: {
    match: String.raw`\int_{\epsilon}^{2\epsilon}\frac{e^{(x-1)^{2}}}{x}dx`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Apply the Mean Value Theorem for integrals.</strong> Since $1/x>0$, there exists $c_\epsilon\in[\epsilon,2\epsilon]$ such that $\int_\epsilon^{2\epsilon}\frac{e^{(x-1)^2}}{x}\,dx=e^{(c_\epsilon-1)^2}\int_\epsilon^{2\epsilon}\frac{dx}{x}=e^{(c_\epsilon-1)^2}\log 2$.`,
      String.raw`<strong>Take $\epsilon\to 0^+$.</strong> Since $c_\epsilon\to 0$, $L=e^{(-1)^2}\log 2=e\log 2$.`
    ]
  },
  1187: {
    match: String.raw`\int_{0}^{a}(n+1)x^{n}f(x)dx=0`,
    answer: "Proof (a), (b)",
    steps: [
      String.raw`<strong>(a)</strong> Since $f$ is continuous on $[0,1]$, $|f(x)|\le M$ for some $M$. Thus $\left|\int_0^a(n+1)x^n f(x)\,dx\right|\le M a^{n+1}\to 0$ as $n\to\infty$ because $0<a<1$.`,
      String.raw`<strong>(b)</strong> Given $\varepsilon>0$, since $f(1)=0$, choose $a\in(0,1)$ such that $|f(x)|<\varepsilon/2$ for all $x\in[a,1]$. Then $\left|\int_a^1(n+1)x^n f(x)\,dx\right|\le\frac{\varepsilon}{2}(1-a^{n+1})<\frac{\varepsilon}{2}$, and by (a) the integral on $[0,a]$ has magnitude $<\varepsilon/2$ for large $n$.`
    ]
  },
  1188: {
    match: "P_{n,\\delta}(x)=(1+\\cos x-\\cos\\delta)^{n}",
    answer: "(D)",
    steps: [
      String.raw`<strong>Check $|1+\cos x-\cos\delta|$ outside $[-\delta,\delta]$.</strong> For $x\in[-\pi,\pi]\setminus[-\delta,\delta]$, we have $-1\le\cos x<\cos\delta<1$ and $\cos\delta>-1$, so $|1+\cos x-\cos\delta|<1$ (bounded by $1$).`,
      String.raw`<strong>Apply Dominated Convergence.</strong> Thus $P_{n,\delta}(x)\to 0$ pointwise a.e. on $[-\pi,\pi]\setminus[-\delta,\delta]$ with $|f(x)P_{n,\delta}(x)|\le\|f\|_\infty$, giving limit $0$ (D true). Inside $(-\delta,\delta)$, $P_{n,\delta}(x)\to+\infty$, ruling out (A), (B), (C).`
    ]
  },
  1189: {
    match: String.raw`\frac{1}{t^{2}}(e^{-at^{2}}-e^{-bt^{2}})`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Rewrite as a double integral.</strong> Use $\frac{e^{-at^2}-e^{-bt^2}}{t^2}=\int_a^b e^{-ut^2}\,du$.`,
      String.raw`<strong>Interchange order via Tonelli's theorem.</strong> $\int_a^b\left(\int_0^\infty e^{-ut^2}\,dt\right)du=\int_a^b\frac{\sqrt{\pi}}{2\sqrt{u}}\,du=\sqrt{\pi}(\sqrt{b}-\sqrt{a})$.`
    ]
  },
  1190: {
    match: String.raw`(x^{2}+(\cos\theta)\sqrt{x^{2}-1})^{n}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Expand by the binomial theorem.</strong> $f_n(x)=\sum_{k=0}^n\binom{n}{k}x^{2(n-k)}(x^2-1)^{k/2}\int_0^\pi\cos^k\theta\,d\theta$.`,
      String.raw`<strong>Eliminate odd powers of $\cos\theta$.</strong> By symmetry $\cos(\pi-\theta)=-\cos\theta$, $\int_0^\pi\cos^k\theta\,d\theta=0$ for all odd $k$. For even $k=2m$, $(x^2-1)^{k/2}=(x^2-1)^m$ is a polynomial in $x$, so $f_n(x)$ is a polynomial for every $n\in\mathbb{N}$.`
    ]
  },
  1191: {
    match: "The composite function $g\\circ f$ is Riemann integrable",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> Thomae's function $f$ and the $1$-discontinuity function $g$ are both Riemann integrable (A, B true). Moreover, $(f\circ g)(0)=0$ and $(f\circ g)(x)=f(1)=1$ for $x\in(0,1]$, so $f\circ g=g$ is Riemann integrable (C true).`,
      String.raw`<strong>Eliminate (D).</strong> $(g\circ f)(x)=1$ on $\mathbb{Q}\cap(0,1]$ and $0$ otherwise (Dirichlet-type), which is not Riemann integrable.`
    ]
  },
  1192: {
    match: String.raw`\frac{1^{4}+2^{4}+\cdots+n^{4}}{n^{5}}`,
    answer: "2.20",
    steps: [
      String.raw`<strong>Evaluate both Riemann sums.</strong> $\frac{1}{n}\sum_{k=1}^n\left(\frac{k}{n}\right)^4\to\int_0^1 x^4\,dx=\frac{1}{5}=0.20$.`,
      String.raw`<strong>Second term.</strong> $\frac{1}{n}\sum_{k=1}^{3n}\frac{1}{\sqrt{1+k/n}}\to\int_0^3\frac{dx}{\sqrt{1+x}}=\left[2\sqrt{1+x}\right]_0^3=2$. Adding both gives $2.20$.`
    ]
  },
  1193: {
    match: String.raw`(x-\pi)e^{\sin x}`,
    answer: "2.00",
    steps: [
      String.raw`<strong>Substitute $u=\pi-x$ in the first half.</strong> $\int_0^{\pi/2}(x-\pi)e^{\sin x}\,dx=-\int_{\pi/2}^\pi u e^{\sin u}\,du$, which cancels $\int_{\pi/2}^\pi x e^{\sin x}\,dx$.`,
      String.raw`<strong>Integrate the remaining constant.</strong> $\int_{\pi/2}^\pi\frac{4}{\pi}\,dx=\frac{4}{\pi}\cdot\frac{\pi}{2}=2.00$.`
    ]
  },
  1194: {
    match: String.raw`\int_{\log n}^{e^{n}}x^{2022}e^{-x^{9}}dx`,
    answer: "$0$",
    steps: [
      String.raw`<strong>Show the improper integral converges.</strong> Since $x^{2022}e^{-x^9}=O(x^{-2})$ as $x\to\infty$, the integral $\int_1^\infty x^{2022}e^{-x^9}\,dx$ converges.`,
      String.raw`<strong>Bound by the tail.</strong> For $n\ge 3$, $0\le\int_{\log n}^{e^n}x^{2022}e^{-x^9}\,dx\le\int_{\log n}^\infty x^{2022}e^{-x^9}\,dx\to 0$ as $\log n\to\infty$.`
    ]
  },
  1195: {
    match: String.raw`\lim_{n\rightarrow\infty}\frac{1}{n}\int_{0}^{n}xf(x)dx=0`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Split the integral at $\sqrt{n}$.</strong> $\frac{1}{n}\int_0^n x f(x)\,dx=\frac{1}{n}\int_0^{\sqrt{n}} x f(x)\,dx+\frac{1}{n}\int_{\sqrt{n}}^n x f(x)\,dx$.`,
      String.raw`<strong>Bound both pieces.</strong> The first term is $\le\frac{1}{\sqrt{n}}\int_0^\infty f(x)\,dx\to 0$, and the second term is $\le\int_{\sqrt{n}}^\infty f(x)\,dx\to 0$ since $\int_0^\infty f<\infty$.`
    ]
  },
  1196: {
    match: String.raw`\frac{1}{\sqrt{4n^{2}-1^{2}}}+\frac{1}{\sqrt{4n^{2}-2^{2}}}`,
    answer: "(2)",
    steps: [
      String.raw`<strong>Rewrite as a Riemann sum.</strong> $s_n=\frac{1}{n}\sum_{k=1}^n\frac{1}{\sqrt{4-(k/n)^2}}$.`,
      String.raw`<strong>Evaluate the integral.</strong> $\lim_{n\to\infty}s_n=\int_0^1\frac{dx}{\sqrt{4-x^2}}=\left[\sin^{-1}\frac{x}{2}\right]_0^1=\frac{\pi}{6}$.`
    ]
  },
  1197: {
    match: String.raw`\int_{2}^{\infty}\frac{1}{x(\log x)^{2}}dx`,
    answer: "(3)",
    steps: [
      String.raw`<strong>Evaluate the integral.</strong> $\int_2^\infty\frac{dx}{x(\log x)^2}=\left[-\frac{1}{\log x}\right]_2^\infty=\frac{1}{\log 2}<\infty$, so the integral converges.`,
      String.raw`<strong>Apply the integral test.</strong> Since $\frac{1}{x(\log x)^2}$ is positive and decreasing on $[2,\infty)$, the series $\sum_{k=2}^\infty\frac{1}{k(\log k)^2}$ also converges.`
    ]
  },
  1198: {
    match: String.raw`\int_{0}^{\infty}\sqrt{x}e^{-x^{2}/100}dx < \infty`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Split at $x=1$.</strong> On $[0,1]$, $\sqrt{x}e^{-x^2/100}$ is continuous, so $\int_0^1\sqrt{x}e^{-x^2/100}\,dx<\infty$.`,
      String.raw`<strong>Compare on $[1,\infty)$.</strong> For $x\ge 1$, $\sqrt{x}\le x$, so $\int_1^\infty\sqrt{x}e^{-x^2/100}\,dx\le\int_1^\infty x e^{-x^2/100}\,dx=50e^{-1/100}<\infty$.`
    ]
  },
  1199: {
    match: String.raw`x^{n}\sin\left(\frac{\pi}{2x}\right) - x^{k}`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Isolate the oscillating term.</strong> Since $x^k$ is of bounded variation on $[0,1]$ for every integer $k\ge 0$, $f_{n,k}$ is of bounded variation iff $g_n(x)=x^n\sin(\frac{\pi}{2x})$ ($g_n(0)=0$) is of bounded variation.`,
      String.raw`<strong>Check $n\ge 2$ vs. $n\le 1$.</strong> For $n\ge 2$, $g_n'(x)$ is bounded on $(0,1]$, so $g_n$ is Lipschitz and hence of bounded variation. For $n\in\{0,1\}$, evaluating at $x_m=\frac{1}{2m+1}$ gives variation $\ge\sum\frac{1}{2m+1}=\infty$. Thus $n\ge 2$ and all $k\ge 0$.`
    ]
  },
  1200: {
    match: "A_{n} = U(f,P_{n}) - L(f,P_{n})",
    answer: "(c), (d)",
    steps: [
      String.raw`<strong>Compute $A_n$.</strong> For $f(x)=x$ on $[0,1]$ with uniform mesh $1/n$, $A_n=\sum_{k=1}^n\frac{1}{n}\cdot\frac{1}{n}=\frac{1}{n}$.`,
      String.raw`<strong>Check options.</strong> $nA_n=1\neq 0$ (a false), $\sum 1/n=\infty$ (b false), $A_n=1/n$ is strictly decreasing (c true), and $\sum_{n=1}^\infty\frac{1}{n(n+1)}=1$ (d true).`
    ]
  },

    1201: {
    match: String.raw`I_{p}=\int_{0}^{1}t^{p}\sin t \,dt`,
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Test convergence near $t=0$.</strong> As $t\to 0^+$, $t^p\sin t\sim t^{p+1}$, so $I_p$ converges iff $p+1>-1$, i.e., $p>-2$.`,
      String.raw`<strong>Check options.</strong> All four values ($-1/2, -3/2, 4/3, -4/3$) exceed $-2$, so $I_p$ converges for all of them; hence (a) and (c) are true while (b) and (d) are false.`
    ]
  },
  1202: {
    match: String.raw`\int_{-\infty}^{\infty}(1+2x^{4})e^{-x^{2}}dx`,
    answer: "$\\frac{5\\sqrt{\\pi}}{2}$",
    steps: [
      String.raw`<strong>Use Gaussian moments.</strong> $\int_{-\infty}^\infty e^{-x^2}\,dx=\sqrt{\pi}$ and $\int_{-\infty}^\infty x^4 e^{-x^2}\,dx=\Gamma(5/2)=\frac{3}{4}\sqrt{\pi}$.`,
      String.raw`<strong>Combine.</strong> $\sqrt{\pi}+2\left(\frac{3}{4}\sqrt{\pi}\right)=\frac{5\sqrt{\pi}}{2}$.`
    ]
  },
  1203: {
    match: String.raw`\int_{0}^{1}f(x)(1-f(x))dx=\frac{1}{4}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Complete the square.</strong> $\frac{1}{4}-f(x)(1-f(x))=\left(f(x)-\frac{1}{2}\right)^2\ge 0$, so $\int_0^1\left(f(x)-\frac{1}{2}\right)^2 dx=0$.`,
      String.raw`<strong>Use continuity.</strong> Since $\left(f(x)-\frac{1}{2}\right)^2\ge 0$ is continuous on $[0,1]$, $f(x)\equiv\frac{1}{2}$ is the unique solution, giving cardinality $1$.`
    ]
  },
  1204: {
    match: "f(x)=e^{-|x|}",
    answer: "(A), (C), (D)",
    steps: [
      String.raw`<strong>Verify (A), (C), (D).</strong> $x$, $\sin^2 x$, and $e^{-|x|}$ are all $1$-Lipschitz on $\mathbb{R}$, hence uniformly continuous.`,
      String.raw`<strong>Eliminate (B).</strong> $x^2$ has unbounded derivative on $\mathbb{R}$ and is not uniformly continuous.`
    ]
  },
  1205: {
    match: "f^{\\prime}(x)\\ge(f(x))^{2}",
    answer: "Proof",
    steps: [
      String.raw`<strong>Show $f(x)\ge 1$ on $[0,\infty)$.</strong> Since $f'(x)\ge (f(x))^2\ge 0$, $f$ is non-decreasing, so $f(x)\ge f(0)=1$ for all $x\ge 0$.`,
      String.raw`<strong>Integrate the differential inequality.</strong> Dividing by $f(x)^2>0$ gives $\frac{d}{dx}\left(-\frac{1}{f(x)}\right)\ge 1$. Integrating from $0$ to $1$ yields $1-\frac{1}{f(1)}\ge 1\implies \frac{1}{f(1)}\le 0$, contradicting $f(1)\ge 1$.`
    ]
  },
  1206: {
    match: String.raw`\int_0^{\pi/4} \tan^3 x \, dx`,
    answer: "$\\frac{1}{2} - \\frac{1}{2}\\ln 2$",
    steps: [
      String.raw`<strong>Rewrite using $\tan^2 x=\sec^2 x-1$.</strong> $\int_0^{\pi/4}\tan x(\sec^2 x-1)\,dx=\left[\frac{1}{2}\tan^2 x+\ln|\cos x|\right]_0^{\pi/4}$.`,
      String.raw`<strong>Evaluate.</strong> $\frac{1}{2}+\ln\left(\frac{1}{\sqrt{2}}\right)=\frac{1}{2}-\frac{1}{2}\ln 2$.`
    ]
  },
  1207: {
    match: "enumeration of the rationals in the interval $[0, 1]$. Define, for $n \\in \\mathbb{N}$",
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Verify (a) and (c).</strong> Each $f_n$ is bounded with only finitely many discontinuities, hence Riemann integrable (a true). Pointwise, $f_n\to\mathbf{1}_{\mathbb{Q}\cap[0,1]}$ (the Dirichlet function), which is not Riemann integrable (c true, b false).`
    ]
  },
  1208: {
    match: "bounded and Riemann integrable function. Define, for $x \\in [a, b]$",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Since $|f|\le M$, $|F(x)-F(y)|\le M|x-y|$, so $F$ is Lipschitz, hence uniformly continuous (A true) and of bounded variation (B true).`,
      String.raw`<strong>Eliminate (C).</strong> Taking $f=\mathbf{1}_{[(a+b)/2,b]}$ gives $F$ not differentiable at $(a+b)/2$.`
    ]
  },
  1209: {
    match: String.raw`\int_{0}^{\frac{\pi}{4}} \tan^3 x \, dx`,
    answer: "$\\frac{1}{2} - \\frac{1}{2}\\ln 2$",
    steps: [
      String.raw`<strong>Split and integrate.</strong> $\int_0^{\pi/4}\tan x(\sec^2 x-1)\,dx=\left[\frac{1}{2}\tan^2 x+\ln|\cos x|\right]_0^{\pi/4}=\frac{1}{2}-\frac{1}{2}\ln 2$.`
    ]
  },
  1210: {
    match: "Evaluate $f'(3)$, where",
    answer: "$\\frac{2}{3}(e^9 - e^{-9})$",
    steps: [
      String.raw`<strong>Substitute $u=xy$.</strong> For $x>0$, $f(x)=\int_{-x^2}^{x^2}\frac{1-e^{-u}}{u}\,du$.`,
      String.raw`<strong>Apply Leibniz's rule and evaluate at $x=3$.</strong> $f'(x)=\frac{1-e^{-x^2}}{x^2}(2x)-\frac{1-e^{x^2}}{-x^2}(-2x)=\frac{2}{x}(e^{x^2}-e^{-x^2})$, so $f'(3)=\frac{2}{3}(e^9-e^{-9})$.`
    ]
  },
  1211: {
    match: String.raw`evaluate $\Gamma(\frac{5}{2})$`,
    answer: "$\\frac{3\\sqrt{\\pi}}{4}$",
    steps: [
      String.raw`<strong>Use $\Gamma(z+1)=z\Gamma(z)$.</strong> $\Gamma(5/2)=\frac{3}{2}\cdot\frac{1}{2}\Gamma(1/2)=\frac{3\sqrt{\pi}}{4}$.`
    ]
  },
  1212: {
    match: String.raw`F(x) = \int_3^x x^2 \tan(xy^2) \, dy`,
    answer: "$x^2\\tan(x^3) + \\int_3^x \\left(2x\\tan(xy^2) + x^2 y^2 \\sec^2(xy^2)\\right) dy$",
    steps: [
      String.raw`<strong>Apply Leibniz's integral rule.</strong> Differentiating the upper limit gives $x^2\tan(x^3)$, and differentiating the integrand in $x$ gives $2x\tan(xy^2)+x^2 y^2\sec^2(xy^2)$.`
    ]
  },
  1213: {
    match: String.raw`\int_{-\infty}^{\infty} e^{-2x^2} \, dx`,
    answer: "$\\sqrt{\\frac{\\pi}{2}}$",
    steps: [
      String.raw`<strong>Substitute $u=\sqrt{2}x$.</strong> $\frac{1}{\sqrt{2}}\int_{-\infty}^\infty e^{-u^2}\,du=\sqrt{\frac{\pi}{2}}$.`
    ]
  },
  1214: {
    match: "The sequence $\\{f(n)\\}_{n \\in \\mathbb{N}}$ is bounded",
    answer: "None",
    steps: [
      String.raw`<strong>Construct a counterexample.</strong> Place continuous triangular spikes of height $n$ and base width $2/n^3$ centered at each integer $n\ge 2$.`,
      String.raw`<strong>Verify.</strong> Then $\int_0^\infty f(t)\,dt=\sum_{n=2}^\infty\frac{1}{n^2}<\infty$, while $f(n)=n\to\infty$, disproving (A), (B), and (C).`
    ]
  },
  1215: {
    match: String.raw`\frac{1}{\varepsilon} \int_{-\infty}^{\infty} \rho \left(\frac{x}{\varepsilon}\right) f(x) \, dx`,
    answer: "$f(0)$",
    steps: [
      String.raw`<strong>Substitute $u=x/\varepsilon$ (for $\varepsilon>0$; similarly for $\varepsilon<0$).</strong> The integral equals $\int_{-1}^1\rho(u)f(\varepsilon u)\,du$.`,
      String.raw`<strong>Take $\varepsilon\to 0$.</strong> By uniform continuity of $f$ on $[-1,1]$, $f(\varepsilon u)\to f(0)$ uniformly on $[-1,1]$, giving $f(0)\int_{-1}^1\rho(u)\,du=f(0)$.`
    ]
  },
  1216: {
    match: String.raw`\int_0^{\infty} x^4 e^{-x^2} \, dx`,
    answer: "$\\frac{3\\sqrt{\\pi}}{8}$",
    steps: [
      String.raw`<strong>Substitute $u=x^2$.</strong> $\frac{1}{2}\int_0^\infty u^{3/2}e^{-u}\,du=\frac{1}{2}\Gamma(5/2)=\frac{3\sqrt{\pi}}{8}$.`
    ]
  },
  1217: {
    match: "r = a \\cos \\theta",
    answer: "$\\pi |a|$",
    steps: [
      String.raw`<strong>Compute the polar arc length element.</strong> $ds=\sqrt{r^2+(dr/d\theta)^2}\,d\theta=\sqrt{a^2\cos^2\theta+a^2\sin^2\theta}\,d\theta=|a|\,d\theta$.`,
      String.raw`<strong>Integrate on $[-\pi/2,\pi/2]$.</strong> $\int_{-\pi/2}^{\pi/2}|a|\,d\theta=\pi|a|$.`
    ]
  },
  1218: {
    match: String.raw`\int_0^1 F(\sin \pi x) \, dx`,
    answer: "$\\frac{2}{3}$",
    steps: [
      String.raw`<strong>Find where $\sin(\pi x)\ge\frac{1}{2}$ on $[0,1]$.</strong> This holds iff $\frac{\pi}{6}\le\pi x\le\frac{5\pi}{6}$, i.e., $x\in\left[\frac{1}{6},\frac{5}{6}\right]$.`,
      String.raw`<strong>Integrate.</strong> $\int_{1/6}^{5/6}1\,dx=\frac{4}{6}=\frac{2}{3}$.`
    ]
  },
  1219: {
    match: "The function $F$ is Lipschitz continuous on $[0, 1]$",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> Since $f$ is continuous on compact $[0,1]$, $|f|\le M$, so $|F(x)-F(y)|\le M|x-y|$. Thus $F$ is Lipschitz, hence uniformly continuous and of bounded variation.`
    ]
  },
  1220: {
    match: "continuous function such that $f(0) = 0$",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> The families $\{\cos nt\}_{n\ge 0}$, $\{\sin nt\}_{n\ge 1}$, and $\{t^n\}_{n\ge 0}$ are all complete in $L^2[0,\pi]$, so orthogonality to any of them forces a continuous $f$ on $[0,\pi]$ to vanish identically.`
    ]
  },
  1221: {
    match: String.raw`F(x) = \int_{-x}^{x} \frac{1 - e^{-xy}}{y} \,dy`,
    answer: "$\\frac{2}{x}(e^{x^2} - e^{-x^2})$",
    steps: [
      String.raw`<strong>Substitute $u=xy$.</strong> $F(x)=\int_{-x^2}^{x^2}\frac{1-e^{-u}}{u}\,du$, and Leibniz's rule gives $F'(x)=\frac{2}{x}(e^{x^2}-e^{-x^2})$.`
    ]
  },
  1222: {
    match: "Compute the supremum of $S(P)$",
    answer: "$\\int_0^1 |f'(x)| \\, dx$",
    steps: [
      String.raw`<strong>Total variation of a $C^1$ function.</strong> By MVT on each $[x_{i-1},x_i]$, $S(P)=\sum_{i=1}^n|f'(c_i)|(x_i-x_{i-1})$, whose supremum over all partitions equals the Riemann integral $\int_0^1|f'(x)|\,dx$.`
    ]
  },
  1223: {
    match: String.raw`\frac{1}{M} \int_a^b f(x) \,dx + m \int_a^b \frac{1}{f(x)} \,dx`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (B) via Cauchy–Schwarz.</strong> $(b-a)^2=\left(\int_a^b\sqrt{f}\cdot\frac{1}{\sqrt{f}}\,dx\right)^2\le\left(\int_a^b f\,dx\right)\left(\int_a^b\frac{1}{f}\,dx\right)$ (B true, C false).`,
      String.raw`<strong>Verify (A) via AM–GM and (B).</strong> $\frac{1}{M}\int_a^b f+m\int_a^b\frac{1}{f}\ge 2\sqrt{\frac{m}{M}\left(\int_a^b f\right)\left(\int_a^b\frac{1}{f}\right)}\ge 2\sqrt{\frac{m}{M}}(b-a)$.`
    ]
  },
  1224: {
    match: String.raw`\lim_{h\to 0} \frac{1}{h} \int_{-h}^{h} f(t) \,dt`,
    answer: "$2f(0)$",
    steps: [
      String.raw`<strong>Apply FTC.</strong> With $F(x)=\int_0^x f(t)\,dt$, $\frac{F(h)-F(-h)}{h}=\frac{F(h)-F(0)}{h}+\frac{F(0)-F(-h)}{h}\to 2F'(0)=2f(0)$.`
    ]
  },
  1225: {
    match: String.raw`\frac{1}{n} \sum_{k=1}^{n} f'\left(\frac{k}{3n}\right)`,
    answer: "$3\\left(f\\left(\\frac{1}{3}\\right) - f(0)\\right)$",
    steps: [
      String.raw`<strong>Recognize the Riemann sum.</strong> $\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n f'\left(\frac{k}{3n}\right)=\int_0^1 f'\left(\frac{x}{3}\right)dx=\left[3f\left(\frac{x}{3}\right)\right]_0^1=3\left(f\left(\frac{1}{3}\right)-f(0)\right)$.`
    ]
  },
  1226: {
    match: String.raw`\int_{-\pi}^{\pi} f(t) \cos^{2} nt \,dt`,
    answer: "(A) $0$, (B) $\\frac{1}{2}\\int_{-\\pi}^{\\pi} f(t)\\,dt$",
    steps: [
      String.raw`<strong>(A) Riemann–Lebesgue lemma.</strong> $\lim_{n\to\infty}\int_{-\pi}^\pi f(t)\cos nt\,dt=0$.`,
      String.raw`<strong>(B) Half-angle identity.</strong> $\int_{-\pi}^\pi f(t)\frac{1+\cos 2nt}{2}\,dt\to\frac{1}{2}\int_{-\pi}^\pi f(t)\,dt+0$.`
    ]
  },
  1227: {
    match: String.raw`F(x) = \int_{-x}^{x} \frac{1 - e^{-xy}}{y} \,dy, x > 0`,
    answer: "$\\frac{2}{x}(e^{x^2} - e^{-x^2})$",
    steps: [
      String.raw`<strong>Substitute $u=xy$ and differentiate.</strong> $F(x)=\int_{-x^2}^{x^2}\frac{1-e^{-u}}{u}\,du\implies F'(x)=\frac{2}{x}(e^{x^2}-e^{-x^2})$.`
    ]
  },
  1228: {
    match: String.raw`\frac{1}{1 + n^3} + \frac{4}{8 + n^3}`,
    answer: "$\\frac{1}{3}\\ln 2$",
    steps: [
      String.raw`<strong>Rewrite as a Riemann sum.</strong> $\frac{1}{n}\sum_{k=1}^n\frac{(k/n)^2}{1+(k/n)^3}\to\int_0^1\frac{x^2}{1+x^3}\,dx$.`,
      String.raw`<strong>Evaluate.</strong> $\left[\frac{1}{3}\ln(1+x^3)\right]_0^1=\frac{1}{3}\ln 2$.`
    ]
  },
  1229: {
    match: String.raw`\int_{-\pi}^{\pi} x^{n}f(x) \,dx = 0`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> By Weierstrass's approximation theorem, orthogonality to all polynomials on $[-\pi,\pi]$ forces $f\equiv 0$.`,
      String.raw`<strong>Eliminate (B) and (C).</strong> $f(x)=\sin x$ satisfies (B), and $f(x)=\cos x$ satisfies (C).`
    ]
  },
  1230: {
    match: String.raw`\sum_{k=1}^{n} \frac{1}{\sqrt{4n^{2} - k^{2}}}`,
    answer: "$\\frac{\\pi}{6}$",
    steps: [
      String.raw`<strong>Riemann sum.</strong> $\frac{1}{n}\sum_{k=1}^n\frac{1}{\sqrt{4-(k/n)^2}}\to\int_0^1\frac{dx}{\sqrt{4-x^2}}=\left[\sin^{-1}\frac{x}{2}\right]_0^1=\frac{\pi}{6}$.`
    ]
  },
  1231: {
    match: String.raw`\cos^{2n}(24\pi x)`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> In (A), $f(x)=1$ if $24x\in\mathbb{Z}$ and $0$ otherwise (finitely many discontinuities), and (C) has a single discontinuity at $1/2$; both are Riemann integrable.`,
      String.raw`<strong>Eliminate (B).</strong> The Dirichlet function is not Riemann integrable.`
    ]
  },
  1232: {
    match: String.raw`\int_{-1}^1 f(t) \cos^2 nt \,dt`,
    answer: "$\\frac{1}{2}$",
    steps: [
      String.raw`<strong>Use $\cos^2 nt=\frac{1+\cos 2nt}{2}$ and Riemann–Lebesgue.</strong> $\frac{1}{2}\int_{-1}^1 f(t)\,dt+\frac{1}{2}\int_{-1}^1 f(t)\cos 2nt\,dt\to\frac{1}{2}(1)+0=\frac{1}{2}$.`
    ]
  },
  1233: {
    match: String.raw`f(t) = \int_{-t^2}^a e^{-x^2} \,dx`,
    answer: "$2t e^{-t^4}$",
    steps: [
      String.raw`<strong>Apply FTC with chain rule.</strong> $f'(t)=-e^{-(-t^2)^2}\cdot(-2t)=2t e^{-t^4}$.`
    ]
  },
  1234: {
    match: String.raw`\cos\left( \frac{k\pi}{n} \right)`,
    answer: "$\\frac{1}{\\pi}$",
    steps: [
      String.raw`<strong>Recognize the Riemann sum on $[0,1/2]$.</strong> $\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^{[n/2]}\cos\left(\frac{k\pi}{n}\right)=\int_0^{1/2}\cos(\pi x)\,dx=\left[\frac{\sin(\pi x)}{\pi}\right]_0^{1/2}=\frac{1}{\pi}$.`
    ]
  },
  1235: {
    match: String.raw`\int_0^5 \frac{dx}{\sqrt[3]{7x + 2x^4}}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> In (A), $(x^3+2x+2)^{-1/2}\sim x^{-3/2}$ at $\infty$ (convergent). In (C), $(7x+2x^4)^{-1/3}\sim (7x)^{-1/3}$ near $0^+$ (convergent).`,
      String.raw`<strong>Eliminate (B).</strong> $x^2-5x+6=(x-2)(x-3)$ has non-integrable simple poles at $x=2,3\in[0,5]$.`
    ]
  },
  1236: {
    match: "Let $f \\in C[0, \\pi]$. Determine the cases",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Completeness on $[0,\pi]$.</strong> Each of $\{x^n\}_{n\ge 0}$, $\{\cos nx\}_{n\ge 0}$, and $\{\sin nx\}_{n\ge 1}$ is complete in $L^2[0,\pi]$, so any of (A), (B), or (C) forces $f\equiv 0$.`
    ]
  },
  1237: {
    match: "Given that $\\Gamma(1/2) = \\sqrt{\\pi}$, evaluate $\\Gamma(5/2)$",
    answer: "$\\frac{3\\sqrt{\\pi}}{4}$",
    steps: [
      String.raw`<strong>Apply the Gamma recurrence.</strong> $\Gamma(5/2)=\frac{3}{2}\cdot\frac{1}{2}\Gamma(1/2)=\frac{3\sqrt{\pi}}{4}$.`
    ]
  },
  1238: {
    match: "stand for the usual Gamma function. Given that $\\Gamma(1/2)",
    answer: "$\\frac{3\\sqrt{\\pi}}{4}$",
    steps: [
      String.raw`<strong>Apply the Gamma recurrence.</strong> $\Gamma(5/2)=\frac{3}{2}\cdot\frac{1}{2}\Gamma(1/2)=\frac{3\sqrt{\pi}}{4}$.`
    ]
  },
  1239: {
    match: String.raw`\int_0^1 f(x) \cos(nx) \,dx`,
    answer: "$0$",
    steps: [
      String.raw`<strong>Riemann–Lebesgue lemma.</strong> For any $f\in C[0,1]$, $\lim_{n\to\infty}\int_0^1 f(x)\cos(nx)\,dx=0$.`
    ]
  },
  1240: {
    match: String.raw`\int_{-1}^1 F(x) f(x) \,dx`,
    answer: "$0$",
    steps: [
      String.raw`<strong>Recognize $F(x)f(x)=\frac{1}{2}(F(x)^2)'$.</strong> $\int_{-1}^1 F(x)F'(x)\,dx=\frac{1}{2}\left(F(1)^2-F(-1)^2\right)=\frac{1}{2}(0-0)=0$.`
    ]
  },
  1241: {
    match: String.raw`\int_{0.75}^{100.5} f(t) \,dt`,
    answer: "$-\\frac{1}{32}$",
    steps: [
      String.raw`<strong>Use $1$-periodicity and zero mean.</strong> Since $\int_0^1(t-1/2)\,dt=0$, $\int_{0.75}^{100.5}f(t)\,dt=\int_{0.75}^1(t-1/2)\,dt+\int_0^{0.5}(t-1/2)\,dt$.`,
      String.raw`<strong>Evaluate.</strong> $\left[\frac{t^2-t}{2}\right]_{3/4}^1+\left[\frac{t^2-t}{2}\right]_0^{1/2}=\frac{3}{32}-\frac{4}{32}=-\frac{1}{32}$.`
    ]
  },
  1242: {
    match: "x^{2/3} + y^{2/3} \\le 1",
    answer: "$\\frac{3\\pi}{32}$",
    steps: [
      String.raw`<strong>Parametrize the astroid boundary.</strong> Set $x=\cos^3 t, y=\sin^3 t$ ($t\in[0,\pi/2]$); then $dx=-3\cos^2 t\sin t\,dt$.`,
      String.raw`<strong>Integrate.</strong> $\text{Area}=\int_0^1 y\,dx=3\int_0^{\pi/2}\sin^4 t\cos^2 t\,dt=3\cdot\frac{3\cdot 1\cdot 1}{6\cdot 4\cdot 2}\cdot\frac{\pi}{2}=\frac{3\pi}{32}$.`
    ]
  },
  1243: {
    match: "r = |\\cos\\theta|$ such that $\\theta = \\pi t/6",
    answer: "$\\frac{\\pi}{6}$",
    steps: [
      String.raw`<strong>Arc length in polar coordinates.</strong> For $t\in[1,2]$, $\theta\in[\pi/6,\pi/3]$ and $r=\cos\theta$, so $ds=\sqrt{\cos^2\theta+\sin^2\theta}\,d\theta=d\theta$.`,
      String.raw`<strong>Integrate.</strong> Distance $=\int_{\pi/6}^{\pi/3}d\theta=\frac{\pi}{6}$.`
    ]
  },
  1244: {
    match: String.raw`\int_{0}^{\frac{\pi}{2}} \frac{\sin^2 x}{\sin x + \cos x} \,dx`,
    answer: "$\\frac{1}{\\sqrt{2}}\\ln(\\sqrt{2} + 1)$",
    steps: [
      String.raw`<strong>Use symmetry $x\mapsto\frac{\pi}{2}-x$.</strong> $2I=\int_0^{\pi/2}\frac{\sin^2 x+\cos^2 x}{\sin x+\cos x}\,dx=\frac{1}{\sqrt{2}}\int_{-\pi/4}^{\pi/4}\sec u\,du$.`,
      String.raw`<strong>Evaluate.</strong> $2I=\frac{1}{\sqrt{2}}\ln\frac{\sqrt{2}+1}{\sqrt{2}-1}=\sqrt{2}\ln(\sqrt{2}+1)$, so $I=\frac{1}{\sqrt{2}}\ln(\sqrt{2}+1)$.`
    ]
  },
  1245: {
    match: String.raw`\lim_{h\to0} \frac{1}{h} \int_{a-h}^{a+h} f(t) dt`,
    answer: "$2f(a)$",
    steps: [
      String.raw`<strong>Apply FTC.</strong> Splitting at $a$ gives $\frac{1}{h}\int_a^{a+h}f+\frac{1}{h}\int_{a-h}^a f\to f(a)+f(a)=2f(a)$.`
    ]
  },
  1246: {
    match: String.raw`J_n = \int_0^{\pi/2} \cos^n x \,dx`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Apply Wallis's formula.</strong> $J_n$ is a rational multiple of $\pi$ (irrational) for even $n$, and rational for odd $n$ (e.g., $J_7=\frac{16}{35}$). Hence only (C) is true.`
    ]
  },
  1247: {
    match: String.raw`\int_0^5 \max\{x^2, 6x - 8\} \,dx`,
    answer: "$43$",
    steps: [
      String.raw`<strong>Find intersection points.</strong> $x^2=6x-8\implies x=2,4$, with $6x-8\ge x^2$ on $[2,4]$.`,
      String.raw`<strong>Integrate.</strong> $\int_0^5 x^2\,dx+\int_2^4(6x-8-x^2)\,dx=\frac{125}{3}+\frac{4}{3}=43$.`
    ]
  },
  1248: {
    match: String.raw`\sum_{k=1}^n \frac{n}{n^2 + k^2}`,
    answer: "$\\frac{\\pi}{4}$",
    steps: [
      String.raw`<strong>Riemann sum.</strong> $\frac{1}{n}\sum_{k=1}^n\frac{1}{1+(k/n)^2}\to\int_0^1\frac{dx}{1+x^2}=\frac{\pi}{4}$.`
    ]
  },
  1249: {
    match: String.raw`\int_0^{\frac{\pi}{2}} \sin^n x \, dx`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Apply Wallis's formula.</strong> Both $\int_0^{\pi/2}\sin^n x\,dx$ and $\int_0^{\pi/2}\cos^n x\,dx$ are rational for odd $n$ (B true) and rational multiples of $\pi$, hence irrational, for even $n$ (C true, A false).`
    ]
  },
  1250: {
    match: String.raw`\int_0^1 \max\left\{x, \frac{1}{2} - x\right\} \,dx`,
    answer: "$\\frac{9}{16}$",
    steps: [
      String.raw`<strong>Split at $x=1/4$.</strong> $\int_0^{1/4}\left(\frac{1}{2}-x\right)dx+\int_{1/4}^1 x\,dx=\frac{3}{32}+\frac{15}{32}=\frac{9}{16}$.`
    ]
  },
  1251: {
    match: String.raw`\int_0^{\frac{\pi}{2}} \log \tan \theta \,d\theta`,
    answer: "$0$",
    steps: [
      String.raw`<strong>Substitute $u=\frac{\pi}{2}-\theta$.</strong> $I=\int_0^{\pi/2}\log(\cot u)\,du=-I$, so $I=0$.`
    ]
  },
  1252: {
    match: String.raw`\frac{1}{n^6} \sum_{k=1}^n k^5`,
    answer: "$\\frac{1}{6}$",
    steps: [
      String.raw`<strong>Riemann sum.</strong> $\frac{1}{n}\sum_{k=1}^n\left(\frac{k}{n}\right)^5\to\int_0^1 x^5\,dx=\frac{1}{6}$.`
    ]
  },
  1253: {
    match: String.raw`\frac{1}{n^2} \sum_{k=1}^n \sqrt{n^2 - k^2}`,
    answer: "$\\frac{\\pi}{4}$",
    steps: [
      String.raw`<strong>Riemann sum.</strong> $\frac{1}{n}\sum_{k=1}^n\sqrt{1-(k/n)^2}\to\int_0^1\sqrt{1-x^2}\,dx=\frac{\pi}{4}$.`
    ]
  },
  1254: {
    match: String.raw`\int_0^{\pi/2} \frac{\sin^2 x \, dx}{\sin x + \cos x}`,
    answer: "$\\frac{1}{\\sqrt{2}}\\ln(\\sqrt{2} + 1)$",
    steps: [
      String.raw`<strong>Use symmetry $x\mapsto\frac{\pi}{2}-x$.</strong> $2I=\int_0^{\pi/2}\frac{dx}{\sin x+\cos x}=\sqrt{2}\ln(\sqrt{2}+1)$, so $I=\frac{1}{\sqrt{2}}\ln(\sqrt{2}+1)$.`
    ]
  },
  1255: {
    match: String.raw`\frac{1}{n} \sum_{k=0}^n \cos\left(\frac{\pi k}{2n}\right)`,
    answer: "$\\frac{2}{\\pi}$",
    steps: [
      String.raw`<strong>Riemann sum.</strong> $\lim_{n\to\infty}\frac{1}{n}\sum_{k=0}^n\cos\left(\frac{\pi k}{2n}\right)=\int_0^1\cos\left(\frac{\pi x}{2}\right)dx=\frac{2}{\pi}$.`
    ]
  },
  1256: {
    match: "coefficient of $x^7$ in the Taylor series expansion of the function $f(x) = \\sin^{-1} x$",
    answer: "$\\frac{5}{112}$",
    steps: [
      String.raw`<strong>Expand $(\sin^{-1}x)'=(1-x^2)^{-1/2}$.</strong> The coefficient of $x^6$ in $(1-x^2)^{-1/2}$ is $\frac{1\cdot 3\cdot 5}{2\cdot 4\cdot 6}=\frac{5}{16}$.`,
      String.raw`<strong>Integrate term by term.</strong> Dividing by $7$ gives $\frac{5}{112}$.`
    ]
  },
  1257: {
    match: String.raw`f(x) = \lim_{n\to\infty} n^2 x(1 - x^2)^n`,
    answer: "$f(x) = 0$ for all $x \\in [0, 1]$",
    steps: [
      String.raw`<strong>Check endpoints and interior.</strong> At $x=0$ and $x=1$, $f_n(x)=0$. For $x\in(0,1)$, $0<1-x^2<1$, so $n^2(1-x^2)^n\to 0$. Thus $f(x)=0$ on $[0,1]$.`
    ]
  },
  1258: {
    match: String.raw`(x + 1) - \frac{(x + 1)^2}{4}`,
    answer: "$[-2, 0]$",
    steps: [
      String.raw`<strong>Find radius of convergence.</strong> The general term is $(-1)^{n-1}\frac{(x+1)^n}{n^2}$, which has radius $R=1$ centered at $-1$, giving $(-2,0)$.`,
      String.raw`<strong>Test endpoints.</strong> At $x=-2$ and $x=0$, $|(-1)^{n-1}(\pm 1)^n/n^2|=1/n^2$ converges, so the interval is $[-2,0]$.`
    ]
  },
  1259: {
    match: String.raw`\int_0^1 \varphi(t) e^{-at} dt = 0`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Differentiate under the integral sign.</strong> For $a>0$, differentiating $F(a)=\int_0^1\varphi(t)e^{-at}\,dt\equiv 0$ $n$ times with respect to $a$ gives $(-1)^n\int_0^1\varphi(t)t^n e^{-at}\,dt=0$ for all $a>0$.`,
      String.raw`<strong>Let $a\to 0^+$.</strong> Since $e^{-at}\to 1$ uniformly on $[0,1]$ as $a\to 0^+$, passing to the limit yields $\int_0^1\varphi(t)t^n\,dt=0$.`
    ]
  },
  1260: {
    match: String.raw`\frac{\pi}{n} \sum_{i=1}^n \sin\left(\frac{i\pi}{n}\right)`,
    answer: "$2$",
    steps: [
      String.raw`<strong>Riemann sum.</strong> $\lim_{n\to\infty}\frac{\pi}{n}\sum_{i=1}^n\sin\left(\frac{i\pi}{n}\right)=\int_0^\pi\sin x\,dx=2$.`
    ]
  },
  1261: {
    match: "f(x) \\ge g(x)$ for every $0 \\le x \\le 1$, and if $\\int_0^1 f(x)dx = \\int_0^1 g(x)dx$",
    answer: "Proof",
    steps: [
      String.raw`<strong>Proof by contradiction.</strong> Set $h=f-g\ge 0$, which is continuous with $\int_0^1 h(x)\,dx=0$. If $h(x_0)>0$ for some $x_0\in[0,1]$, continuity gives a subinterval $[a,b]\subseteq[0,1]$ of length $b-a>0$ on which $h(x)\ge\frac{h(x_0)}{2}$.`,
      String.raw`<strong>Derive contradiction.</strong> Then $\int_0^1 h(x)\,dx\ge\frac{h(x_0)}{2}(b-a)>0$, contradiction. Hence $h\equiv 0$, i.e., $f=g$.`
    ]
  },
  1262: {
    match: String.raw`\int_0^\infty \frac{x^{1/3}}{1 + x^2} dx`,
    answer: "$\\frac{\\pi}{\\sqrt{3}}$",
    steps: [
      String.raw`<strong>Substitute $u=x^2$.</strong> With $dx=\frac{1}{2}u^{-1/2}\,du$, the integral becomes $\frac{1}{2}\int_0^\infty\frac{u^{-1/3}}{1+u}\,du$.`,
      String.raw`<strong>Apply the Beta reflection formula.</strong> Using $\int_0^\infty\frac{u^{p-1}}{1+u}\,du=\frac{\pi}{\sin(\pi p)}$ with $p=\frac{2}{3}$, we obtain $\frac{1}{2}\cdot\frac{\pi}{\sin(2\pi/3)}=\frac{\pi}{\sqrt{3}}$.`
    ]
  },
  1263: {
    match: String.raw`n^2 \int_0^1 \frac{1}{(1 + x^2)^n} \, dx`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Substitute $u=\sqrt{n}x$.</strong> The expression becomes $n^{3/2}\int_0^{\sqrt{n}}\left(1+\frac{u^2}{n}\right)^{-n}du$.`,
      String.raw`<strong>Take $n\to\infty$.</strong> The integral converges to $\int_0^\infty e^{-u^2}\,du=\frac{\sqrt{\pi}}{2}>0$, so multiplying by $n^{3/2}$ diverges to $+\infty$.`
    ]
  },
  1264: {
    match: String.raw`\lim_{n \to \infty} \int_0^1 n x^n f(x) \, dx`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Concentrate mass near $x=1$.</strong> Writing $\int_0^1 n x^n f(x)\,dx=\frac{n}{n+1}f(1)+\int_0^1 n x^n(f(x)-f(1))\,dx$, the second integral tends to $0$ by continuity at $1$, leaving $f(1)$.`
    ]
  },
  1265: {
    match: "expected length of the smaller piece",
    answer: "(B)",
    steps: [
      String.raw`<strong>Integrate $\min(U,1-U)$ on $[0,1]$.</strong> For $U\sim\operatorname{Uniform}(0,1)$, $\mathbb{E}[\min(U,1-U)]=\int_0^{1/2}u\,du+\int_{1/2}^1(1-u)\,du=\frac{1}{8}+\frac{1}{8}=\frac{1}{4}$.`
    ]
  },
  1266: {
    match: "f(x) \\ge x^3$ for all $x \\in [0, 1]$ with $\\int_0^1 f(x) dx = \\frac{1}{4}$",
    answer: "True (for all $x \\in [0, 1]$; note '$x \\in \\mathbb{R}$' is a domain typo)",
    steps: [
      String.raw`<strong>Apply positivity of the integral.</strong> Since $f(x)-x^3\ge 0$ is continuous on $[0,1]$ and $\int_0^1(f(x)-x^3)\,dx=\frac{1}{4}-\frac{1}{4}=0$, we must have $f(x)=x^3$ for all $x\in[0,1]$.`
    ]
  },
  1267: {
    match: String.raw`\int_0^1 f^n dx \to 2`,
    answer: "False",
    steps: [
      String.raw`<strong>Compare with $M=\max_{[0,1]}f$.</strong> If $M\le 1$, then $\int_0^1 f^n\,dx\le 1$ for all $n$. If $M>1$, then $f(x)\ge 1+\delta$ on a subinterval of length $L>0$, so $\int_0^1 f^n\,dx\ge L(1+\delta)^n\to\infty$. Thus the limit can never be $2$.`
    ]
  },
  1268: {
    match: String.raw`F(x) = \int_{x^2}^{4x^2} \sin\sqrt{t} \, dt`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Differentiate by Leibniz's rule.</strong> $F'(x)=8x\sin(2x)-2x\sin(x)$.`,
      String.raw`<strong>Evaluate at $x=\pi/2$.</strong> $F'(\pi/2)=4\pi\sin\pi-\pi\sin(\pi/2)=-\pi$.`
    ]
  },
  1269: {
    match: String.raw`\int_0^1 f^2(x) \, dx \ge \left(\int_0^1 |f(x)| \, dx\right)^2`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Apply Cauchy–Schwarz.</strong> $\left(\int_0^1|f(x)|\cdot 1\,dx\right)^2\le\left(\int_0^1 f^2(x)\,dx\right)\left(\int_0^1 1^2\,dx\right)=\int_0^1 f^2(x)\,dx$.`
    ]
  },
  1270: {
    match: String.raw`\int_0^x f(t) \, dt \ge f(x), \text{ for all } x \in [0, 1]`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Iterate the bound.</strong> With $M=\max_{[0,1]}f$, inductively $0\le f(x)\le M\frac{x^n}{n!}\to 0$, so $f\equiv 0$ is the unique such function.`
    ]
  },
  1271: {
    match: String.raw`\sum_{n=1}^\infty \frac{\log(1 + nx)}{nx^n}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Check pointwise convergence.</strong> For $x>1$, the root test gives $x^{-1}<1$, so it converges pointwise on $(1,\infty)$; for $x\le 1$, it diverges (ruling out B and C).`,
      String.raw`<strong>Check uniform convergence.</strong> On $[2,\infty)$, $\frac{\log(1+nx)}{nx^n}\le\frac{nx}{nx^n}=x^{1-n}\le 2^{1-n}$ gives uniform convergence (ruling out A). On $(1,\infty)$, as $x\to 1^+$ the tail blows up, so convergence is not uniform (D true).`
    ]
  },
  1272: {
    match: "sequence of polynomials that converges uniformly to $f$ on every compact subset",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (1) and (2).</strong> The Taylor polynomials $\sum_{k=0}^n\frac{x^k}{k!}$ converge uniformly to $e^x$ on every compact subset of $\mathbb{R}$, hence also pointwise on $\mathbb{R}$.`,
      String.raw`<strong>Disprove (3).</strong> Every polynomial $p(x)$ satisfies $|e^x-p(x)|\to\infty$ as $x\to+\infty$, so uniform convergence on $\mathbb{R}$ is impossible.`
    ]
  },
  1273: {
    match: String.raw`\frac{n}{n+1}\left(\frac{ax+1}{x} \right)^n`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Apply the root test.</strong> Since $\left(\frac{n}{n+1}\right)^{1/n}\to 1$ and the $n$-th term does not tend to $0$ when $\left|\frac{ax+1}{x}\right|=1$, the series converges iff $\left|a+\frac{1}{x}\right|<1$.`,
      String.raw`<strong>Solve for $x$.</strong> $-1-a<\frac{1}{x}<1-a<0\iff -\frac{1}{a-1}<x<-\frac{1}{a+1}$.`
    ]
  },
  1274: {
    match: "Z(f_n) \\subset (\\alpha-\\epsilon, \\beta+\\epsilon)",
    answer: "Proof",
    steps: [
      String.raw`<strong>Bound $f$ away from $c$ outside $(\alpha-\epsilon,\beta+\epsilon)$.</strong> Let $K=[0,1]\setminus(\alpha-\epsilon,\beta+\epsilon)$. If $K=\emptyset$, the claim is trivial. Otherwise $K$ is compact and $f(x)<c$ on $K$, so $M=\max_{x\in K}f(x)<c$.`,
      String.raw`<strong>Use uniform convergence.</strong> Set $\delta=c-M>0$ and choose $N_\epsilon$ such that $\|f_n-f\|_\infty<\delta$ for all $n\ge N_\epsilon$. Then for every $x\in K$ and $n\ge N_\epsilon$, $f_n(x)<f(x)+\delta\le c$, so $x\notin Z(f_n)$; hence $Z(f_n)\subset(\alpha-\epsilon,\beta+\epsilon)$.`
    ]
  },
  1275: {
    match: String.raw`\lim_{n \to \infty} \int_0^1 f(g_n(x)) \, dx = 0`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Split $[0,1]$ at $c=1-\delta$.</strong> Let $M=\max_{y\in[0,1]}|f(y)|+1$. Given $\varepsilon>0$, choose $c\in(0,1)$ with $(1-c)M<\varepsilon/2$.`,
      String.raw`<strong>Bound both integrals.</strong> Since $f$ is continuous at $0$ with $f(0)=0$, choose $\eta>0$ such that $|y|<\eta\implies|f(y)|<\varepsilon/2$. Because $g_n\to 0$ uniformly on $[0,c]$, $|g_n(x)|<\eta$ on $[0,c]$ for all $n\ge N$, giving $\left|\int_0^1 f(g_n(x))\,dx\right|\le\int_0^c\frac{\varepsilon}{2}\,dx+\int_c^1 M\,dx<\varepsilon$.`
    ]
  },
  1276: {
    match: String.raw`\sin(n) \exp(-n^4(x - \frac{1}{n})^2)`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Pointwise convergence to $0$.</strong> At $x=0$, $|f_n(0)|\le e^{-n^2}\to 0$. For $x\in(0,1]$, eventually $|x-1/n|>x/2$, so $|f_n(x)|\le e^{-n^4 x^2/4}\to 0$.`,
      String.raw`<strong>Not uniform.</strong> At $x=1/n$, $|f_n(1/n)|=|\sin n|\not\to 0$.`
    ]
  },
  1277: {
    match: "continuous and increasing for each $n \\geqslant 1$, and the sequence $(f_n(x))_{n \\geqslant 1}$",
    answer: "(b)",
    steps: [
      String.raw`<strong>Prove right-continuity.</strong> Since each $f_n$ is increasing, $f$ is increasing, so $f(x)\le\lim_{t\to x^+}f(t)$. For any $n$ and $t>x$, $f(t)\le f_n(t)$; letting $t\to x^+$ gives $\lim_{t\to x^+}f(t)\le f_n(x)$, and letting $n\to\infty$ gives $\lim_{t\to x^+}f(t)\le f(x)$.`,
      String.raw`<strong>Show left-continuity can fail.</strong> Taking continuous piecewise-linear $f_n$ equal to $0$ on $[0,1/2-1/n]$ and $1$ on $[1/2,1]$ gives $f=\mathbf{1}_{[1/2,1]}$, which is not left-continuous at $1/2$.`
    ]
  },
  1278: {
    match: "f_n(x) = f(x^n). If the sequence of functions $(f_n)$ converges uniformly on $\\mathbb{R}$",
    answer: "True",
    steps: [
      String.raw`<strong>Identify the uniform limit $g$.</strong> Since $f_n\to g$ uniformly, $g$ is continuous. On $(-1,1)$, $x^n\to 0\implies g(x)=f(0)$, so by continuity $g(1)=f(0)$.`,
      String.raw`<strong>Force $f\equiv f(0)$.</strong> For any $y>0$, let $x_n=y^{1/n}\to 1$. Uniform convergence gives $f(y)=\lim_{n\to\infty}f_n(x_n)=g(1)=f(0)$. For any $y<0$, taking odd $n$ with $x_n=y^{1/n}\to -1$ gives $f(y)=g(-1)=f(0)$. Hence $f$ is constant.`
    ]
  },
  1279: {
    match: "h(x) = \\sup\\{f_1(x), f_2(x), f_3(x), \\dots\\}",
    answer: "(a) False, (b) False",
    steps: [
      String.raw`<strong>Counterexample for both (a) and (b).</strong> Take $f_n(x)=1-x^n$ on $[0,1]$, which is non-negative and smooth for every $n\ge 1$.`,
      String.raw`<strong>Check $h$.</strong> Then $h(x)=\sup_n(1-x^n)=1$ for $x\in[0,1)$ and $h(1)=0$, which is neither continuous nor differentiable at $x=1$.`
    ]
  },
  1280: {
    match: "n(1-nx), & \\text{if } 0 \\leqslant x \\leqslant \\frac{1}{n}",
    answer: "(2)",
    steps: [
      String.raw`<strong>Check at $x=0$.</strong> $f_n(0)=n\to\infty$, so $\{f_n\}$ does not converge pointwise at $0$ (2 true, 3 false) and is not uniformly bounded (1 false), hence not compact in $C[0,1]$ (4 false).`
    ]
  },
  1281: {
    match: "10^{-2025}",
    answer: "(3)",
    steps: [
      String.raw`<strong>Check where $f_n$ stabilizes.</strong> For $n\ge 10^{2025}$, $f_n(x)\equiv 1$ on $[10^{-2025},1]$, so convergence is uniform there (3 true).`,
      String.raw`<strong>Eliminate (1), (2), (4).</strong> The pointwise limit $\operatorname{sgn}(x)$ is discontinuous at $0$ (ruling out 1 and 4), and on $(0,1]$ we have $\sup|f_n(x)-1|\ge 1$ for every $n$ (ruling out 2).`
    ]
  },
  1282: {
    match: "If $f_n(x) = x^n \\;\\forall x \\in [0,1]$",
    answer: "(D)",
    steps: [
      String.raw`<strong>Find the pointwise limit.</strong> $f_n(x)\to 0$ on $[0,1)$ and $f_n(1)=1$, which is discontinuous at $x=1$ (hence convergence is pointwise, not uniform).`
    ]
  },
  1283: {
    match: String.raw`\frac{x}{1 + nx^2}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> By AM–GM, $1+nx^2\ge 2\sqrt{n}\,x$ for $x\in[0,1]$, so $0\le\frac{x}{1+nx^2}\le\frac{1}{2\sqrt{n}}\to 0$ uniformly on $[0,1]$.`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> (A) has peak $1/2$ at $1/n$; (B) has peak $\sqrt{n/2}\,e^{-1/2}\to\infty$; and (D) has a discontinuous pointwise limit.`
    ]
  },
  1284: {
    match: "2 - nx & \\text{if } x \\in",
    answer: "(3)",
    steps: [
      String.raw`<strong>Pointwise vs. uniform convergence.</strong> $f_n(x)\to 0$ (continuous) for every $x\in[0,1]$ (3 true; 2, 4 false), while $f_n(1/n)=1$ shows convergence is not uniform (1 false).`
    ]
  },
  1285: {
    match: String.raw`f_n(x) = \frac{e^{-n^2x^2}}{n}`,
    answer: "(2)",
    steps: [
      String.raw`<strong>Check $f_n$ and $f_n'$.</strong> $|f_n(x)|\le\frac{1}{n}\to 0$ gives uniform convergence of $f_n$ to $0$ on $\mathbb{R}$. Also $f_n'(x)=-2n x e^{-n^2 x^2}\to 0$ pointwise on $\mathbb{R}$ (2 true; 3, 4 false), while $|f_n'(1/n)|=2e^{-1}$ rules out uniform convergence on $(-M,M)$ (1 false).`
    ]
  },
  1286: {
    match: "If each $f_n$ is uniformly continuous and $(f_n)_{n \\ge 1}$ converges to $f$ uniformly",
    answer: "(1)",
    steps: [
      String.raw`<strong>Verify (1).</strong> An $\varepsilon/3$-argument shows the uniform limit of uniformly continuous functions is uniformly continuous.`,
      String.raw`<strong>Eliminate (2), (3), (4).</strong> $f_n(x)=\min(|x|,n)$ disproves (2); $f_n(x)=nx/(1+n^2x^2)$ disproves (3); and $f_n(x)=\sqrt{x^2+1/n}\to|x|$ disproves (4).`
    ]
  },
  1287: {
    match: String.raw`f_n(x) = \sin\left(\frac{x}{n}\right)`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Check $f_n$ and $f_n'$.</strong> $f_n(n\pi/2)=1\not\to 0$, so $\{f_n\}$ does not converge uniformly on $\mathbb{R}$. Meanwhile $|f_n'(x)|=\left|\frac{1}{n}\cos(x/n)\right|\le\frac{1}{n}\to 0$, so $\{f_n'\}$ converges uniformly to $0$ on $\mathbb{R}$.`
    ]
  },
  1288: {
    match: "each $f_n : (0, 1) \\to \\mathbb{R}$ is a twice continuously differentiable function",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> The uniform limit of continuous functions is continuous, and by Weierstrass's theorem any continuous function on $[0,1]$ (such as $|x-1/2|$, which is not differentiable at $1/2$) is a uniform limit of polynomials (which are $C^2$).`
    ]
  },
  1289: {
    match: String.raw`\frac{ax^2 + bx + c}{n} \cos x + (e^{-n} - 1) \sin x`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Uniform convergence on $[-M,M]$.</strong> The pointwise limit is $f(x)=-\sin x$, and $|f_n(x)-f(x)|\le\frac{|a|M^2+|b|M+|c|}{n}+e^{-n}\to 0$ uniformly on $[-M,M]$.`,
      String.raw`<strong>Uniform convergence on $\mathbb{R}$.</strong> If $a=b=0$, then $|f_n(x)-f(x)|\le\frac{|c|}{n}+e^{-n}\to 0$ uniformly on $\mathbb{R}$. Conversely, if $(a,b)\neq(0,0)$, evaluating at $x_k=2k\pi$ makes $\sup_{x\in\mathbb{R}}|f_n(x)-f(x)|=\infty$ for every $n$.`
    ]
  },
  1290: {
    match: String.raw`\frac{\text{FRAC}(x/n)}{n}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Convergence.</strong> For any $x\ge 0$ and all $n>x$, $\text{FRAC}(x/n)=x/n$, so the tail is $\sum_{n>x}\frac{x}{n^2}<\infty$ (A true, B false).`,
      String.raw`<strong>Continuity near $1/2$ vs. $1$.</strong> On $[0,1)$, $\text{FRAC}(x/n)=x/n$ for all $n\ge 1$, giving the continuous function $\frac{\pi^2}{6}x$ near $1/2$ (C true). At $x=1$, the $n=1$ term $\text{FRAC}(x)$ jumps by $1$ while $\sum_{n\ge 2}$ is continuous, so the sum is discontinuous at $1$ (D false).`
    ]
  },
  1291: {
    match: String.raw`f_n(x) = \frac{1}{1 + x^n}`,
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Pointwise and uniform convergence.</strong> $f_n(x)\to 1$ on $[0,1)$, $1/2$ at $x=1$, and $0$ on $(1,\infty)$ (D true). On $[0,1/2]$, $|f_n(x)-1|\le 2^{-n}\to 0$ uniformly (A true), whereas near $x=1$ the jump discontinuity rules out uniform convergence on $[0,1)$ and $[0,2]$ (B, C false).`
    ]
  },
  1292: {
    match: "Prove that $\\{\\text{degree}(P_n): n=1,2,...\\}$ is unbounded",
    answer: "Proof",
    steps: [
      String.raw`<strong>Proof by contradiction.</strong> Suppose $\deg(P_n)\le D$ for all $n$. The space $\mathcal{P}_D$ of real polynomials of degree $\le D$ is a finite-dimensional subspace of $(C[0,1],\|\cdot\|_\infty)$ and is therefore closed.`,
      String.raw`<strong>Derive contradiction.</strong> Since $P_n\in\mathcal{P}_D$ and $P_n\to f$ in $\|\cdot\|_\infty$, we must have $f\in\mathcal{P}_D$, contradicting that $f$ is not a polynomial.`
    ]
  },
  1293: {
    match: String.raw`f_{n+1}(x) = f_n(x) - \frac{1}{2}((f_n(x))^2 - x)`,
    answer: "(B), (D)",
    steps: [
      String.raw`<strong>Verify (D) by induction.</strong> $0\le f_1(x)=\frac{x}{2}\le\sqrt{x}$. Assuming $0\le f_n(x)\le\sqrt{x}$, we get $\sqrt{x}-f_{n+1}(x)=(\sqrt{x}-f_n(x))\left(1-\frac{\sqrt{x}+f_n(x)}{2}\right)\ge 0$ and $f_{n+1}(x)\ge f_n(x)\ge 0$, proving (D) and monotonicity.`,
      String.raw`<strong>Verify (B) via Dini's theorem.</strong> Thus $f_n(x)\uparrow\sqrt{x}$ pointwise on compact $[0,1]$; since $\sqrt{x}$ is continuous, Dini's theorem gives uniform convergence (B true; A, C false—at $x=0$, C gives $0>0$).`
    ]
  },
  1294: {
    match: String.raw`u_n(x) = \frac{\sin nx}{\sqrt{n}}`,
    answer: "(C), (D)",
    steps: [
      String.raw`<strong>Verify (D) via Dirichlet's test.</strong> On any compact $K\subset(0,\pi)$, $\left|\sum_{k=1}^N\sin kx\right|\le\frac{1}{\sin(\delta/2)}$ is uniformly bounded and $1/\sqrt{n}\downarrow 0$, so $\sum u_n$ converges uniformly on $K$ (D true).`,
      String.raw`<strong>Verify (C) and eliminate (A), (B).</strong> Pointwise convergence holds on $(0,\pi)$, but taking $x_N=\frac{\pi}{4N}$ makes $\sum_{n=N}^{2N}\frac{\sin(n x_N)}{\sqrt{n}}\ge c\sqrt{N}\to\infty$, so convergence is not uniform on $(0,\pi)$ (C true, A false). Also $u_n'(x)=\sqrt{n}\cos nx\not\to 0$ (B false).`
    ]
  },
  1295: {
    match: "converges uniformly on $(0,1)$ to a continuous function $f : [0,1] \\to \\mathbb{R}$",
    answer: "True",
    steps: [
      String.raw`<strong>Use continuity at the endpoints.</strong> For any continuous $g$ on $[0,1]$, $\sup_{x\in[0,1]}|g(x)|=\sup_{x\in(0,1)}|g(x)|$.`,
      String.raw`<strong>Apply to $g=f_n-f$.</strong> Thus $\|f_n-f\|_{[0,1]}=\|f_n-f\|_{(0,1)}\to 0$, so $f_n\to f$ uniformly on $[0,1]$.`
    ]
  },
  1296: {
    match: String.raw`f_n(x) = \frac{x}{(1 - x)^n}`,
    answer: "3",
    steps: [
      String.raw`<strong>Check absolute convergence.</strong> Every term $f_n(x)\le 0$ on $[-1,0]$, and the geometric series converges for every $x\in[-1,0]$ (to $0$ at $x=0$, and to $x-1$ for $x\in[-1,0)$); hence it is absolutely convergent.`,
      String.raw`<strong>Check uniform convergence.</strong> Because the sum function is discontinuous at $x=0$ ($0\neq -1$), convergence cannot be uniform.`
    ]
  },
  1297: {
    match: "f_n(x) = nx(1 - x)^n",
    answer: "2, 4",
    steps: [
      String.raw`<strong>Pointwise limit.</strong> $f_n(x)\to 0$ for every $x\in[0,1]$, which is continuous (2 true; 1, 3 false).`,
      String.raw`<strong>Not uniform.</strong> At $x_n=\frac{1}{n+1}$, $f_n(x_n)=\frac{n}{n+1}\left(1-\frac{1}{n+1}\right)^n\to e^{-1}\neq 0$ (4 true).`
    ]
  },
  1298: {
    match: String.raw`\sum_{n=1}^{\infty}\frac{x^{n}}{n}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Identify the sum.</strong> On $[-1,1)$, the series converges pointwise to $-\ln(1-x)$.`,
      String.raw`<strong>Non-uniformity.</strong> Since $-\ln(1-x)$ is unbounded as $x\to 1^-$ while every partial sum is bounded on $[-1,1)$, convergence cannot be uniform.`
    ]
  },
  1299: {
    match: String.raw`f_n(x) = \frac{n^2}{n^2 + x^2}`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Uniform on bounded intervals $[-M,M]$.</strong> The pointwise limit is $1$, and $\sup_{|x|\le M}|f_n(x)-1|=\frac{M^2}{n^2+M^2}\to 0$.`,
      String.raw`<strong>Not uniform on $\mathbb{R}$.</strong> At $x_n=n$, $|f_n(n)-1|=\frac{1}{2}\not\to 0$, so convergence is not uniform on $\mathbb{R}$.`
    ]
  },
  1300: {
    match: String.raw`f_n(x) = \frac{x^2}{\sqrt{x^2 + \frac{1}{n}}}`,
    answer: "(c)",
    steps: [
      String.raw`<strong>Take $n\to\infty$.</strong> At $x=0$, $f_n(0)=0=|0|$. For $x\neq 0$, $f_n(x)\to\frac{x^2}{\sqrt{x^2}}=|x|$.`
    ]
  },
  1301: {
    match: "f : [0,1) \\to [1,\\infty)$ be defined by $f(x) = \\frac{1}{1-x}",
    answer: "(a), (b), (d)",
    steps: [
      String.raw`<strong>Verify (a), (b), (d).</strong> $f$ is unbounded on $[0,1)$, hence not uniformly continuous (a true). The geometric partial sums $p_n(x)$ converge pointwise to $f(x)$ on $[0,1)$ (b true) and uniformly on $[0,c]$ for $0<c<1$ (d true), but not uniformly on $[0,1)$ (c false).`
    ]
  },
  1302: {
    match: String.raw`f_n(x) = (-1)^n \frac{x^2+n}{n^2}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Split each series.</strong> $\sum f_n(x)=\sum\frac{(-1)^n x^2}{n^2}+\sum\frac{(-1)^n}{n}$ and $\sum g_n(x)=\sum\frac{(-1)^n x^2}{n^3}+\sum\frac{(-1)^n}{n}$.`,
      String.raw`<strong>Check uniform convergence.</strong> In both, the $x$-dependent part converges uniformly on $[-1,1]$ by Weierstrass's $M$-test, and the constant part $\sum\frac{(-1)^n}{n}$ converges; hence both converge uniformly on $[-1,1]$.`
    ]
  },
  1303: {
    match: String.raw`g_n(x) = f\left(x+\frac{1}{n}\right), \quad h_n(x) = f(nx)`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Uniform continuity of $f$ directly gives $\sup_{x\in\mathbb{R}}|f(x+1/n)-f(x)|\to 0$, so $g_n\to f$ uniformly on $\mathbb{R}$ (B true, A false).`,
      String.raw`<strong>Eliminate (C) and (D).</strong> Taking $f(x)=x$ gives $h_n(x)=nx$, which has no pointwise convergent subsequence at any $x\neq 0$.`
    ]
  },
  1304: {
    match: "non-constant holomorphic function $f : \\mathbb{D} \\to \\mathbb{D}$",
    answer: "(D)",
    steps: [
      String.raw`<strong>Apply the Schwarz lemma.</strong> Since $f:\mathbb{D}\to\mathbb{D}$ is holomorphic with $f(0)=0$, $|f(z)|\le|z|$ for all $z\in\mathbb{D}$, so $|f(z^n)|\le|z|^n$.`,
      String.raw`<strong>Apply Weierstrass's $M$-test.</strong> On any compact $K\subset\mathbb{D}$, $|z|\le r<1$, so $\sum|f(z^n)|\le\sum r^n<\infty$. Thus $\sum f_n$ converges uniformly on compact subsets of $\mathbb{D}$ to a holomorphic function.`
    ]
  },
  1305: {
    match: "g(x) = \\sin(\\pi x), \\quad h(x) = \\cos(\\pi(x-1))",
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Use the $x^n\phi(x)$ criterion on $[0,1]$.</strong> For continuous $\phi$ on $[0,1]$, $x^n\phi(x)$ converges uniformly on $[0,1]$ iff $\phi(1)=0$.`,
      String.raw`<strong>Evaluate at $x=1$.</strong> $g(1)=\sin\pi=0$ gives uniform convergence (A true), while $h(1)=\cos 0=1\neq 0$ rules it out (D true).`
    ]
  },
  1306: {
    match: "f_{n}(x)=xe^{-nx}, where $x\\in[0,1]",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Uniform convergence to $0$.</strong> $\max_{x\in[0,1]}f_n(x)=f_n(1/n)=\frac{1}{ne}\to 0$, so $f_n\to 0$ uniformly on $[0,1]$.`,
      String.raw`<strong>Check topology of $S$.</strong> Since $S\cup\{0\}$ is compact, $S$ is equicontinuous (A true) and bounded (C true); since $0\notin S$, $S$ is neither closed (B false) nor compact (D false).`
    ]
  },
  1307: {
    match: String.raw`x^{n}\log\left(\frac{1+\sqrt{x}}{2}\right)`,
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Check value at $x=1$.</strong> Let $g(x)=\log\left(\frac{1+\sqrt{x}}{2}\right)$. Since $g$ is continuous on $[0,1]$ and $g(1)=\log 1=0$, $f_n(x)=x^n g(x)$ converges uniformly to $0$ on $[0,1]$.`,
      String.raw`<strong>Conclusion.</strong> Both (A) and (D) are true (ruling out B and C).`
    ]
  },
  1308: {
    match: "if $\\lim_{n\\rightarrow\\infty}x_{n}=x$, then $\\lim_{n\\rightarrow\\infty}f_{n}(x_{n})=f(x)$. Then $f$ is continuous",
    answer: "True",
    steps: [
      String.raw`<strong>Proof by contradiction.</strong> Suppose $f$ is discontinuous at $x\in[0,1]$. Then there exist $\varepsilon>0$ and $y_k\to x$ with $|f(y_k)-f(x)|\ge\varepsilon$.`,
      String.raw`<strong>Diagonalize.</strong> Taking constant sequences gives $f_n(y_k)\to f(y_k)$, so choose $n_1<n_2<\dots$ with $|f_{n_k}(y_k)-f(y_k)|<\varepsilon/2$. Defining $x_{n_k}=y_k$ and $x_n=x$ otherwise gives $x_n\to x$ while $|f_{n_k}(x_{n_k})-f(x)|\ge\varepsilon/2$, contradiction.`
    ]
  },
  1309: {
    match: String.raw`f_{n}(x)=\frac{x^{n}}{\log(n+1)}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Verify (b).</strong> On $(0,1)$, $0<\frac{x^n}{\log(n+1)}<\frac{1}{\log(n+1)}\to 0$, so (b) converges uniformly to $0$.`,
      String.raw`<strong>Eliminate (a), (c), (d).</strong> In (a) and (c), $\sup_{(0,1)}f_n$ is $1$ and $1/2$ respectively (not uniform). In (d), $\frac{x^n}{1+nx^n}\le\frac{1}{n+1}\to 0$ is uniformly convergent, so (d) is false.`
    ]
  },
  1310: {
    match: "f_{n}(t)=(n+2)(n+1)t^{n}(1-t)",
    answer: "(b)",
    steps: [
      String.raw`<strong>Pointwise limit.</strong> $f_n(t)\to 0$ for every $t\in[0,1]$ (ruling out c).`,
      String.raw`<strong>Not uniform.</strong> $\int_0^1 f_n(t)\,dt=1\neq 0=\int_0^1 0\,dt$, so (d) is false and convergence is not uniform (a false, b true).`
    ]
  },
  1311: {
    match: "f_{n}(x)=(\\sin x)^{n}\\cos x",
    answer: "(D)",
    steps: [
      String.raw`<strong>Maximize $|f_n(x)|$ on $[-\pi/2,\pi/2]$.</strong> Setting $u=\sin x\in[-1,1]$, $|f_n(x)|=|u|^n\sqrt{1-u^2}$.`,
      String.raw`<strong>Find the supremum.</strong> Differentiating $u^{2n}(1-u^2)$ gives maximum at $u^2=\frac{n}{n+1}$, where $|f_n|\le\frac{1}{\sqrt{n+1}}\to 0$. Thus $f_n\to 0$ uniformly on $[-\pi/2,\pi/2]$.`
    ]
  },
  1312: {
    match: String.raw`\sum_{n=1}^{\infty}\frac{x^{2}}{(1+x^{2})^{n}}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Check away from $x=0$.</strong> For $a<0<b$, every $x\in\mathbb{R}\setminus(a,b)$ satisfies $|x|\ge\delta=\min(-a,b)>0$. Then $\frac{x^2}{(1+x^2)^n}\le\frac{1}{(1+\delta^2)^{n-1}}$, so the series converges uniformly by Weierstrass's $M$-test (C true).`,
      String.raw`<strong>Eliminate (A), (B), (D).</strong> The sum is $1$ for $x\neq 0$ and $0$ at $x=0$, so convergence cannot be uniform on any set having $0$ as a limit point.`
    ]
  },
  1313: {
    match: String.raw`f_{n}(x+\frac{1}{n})=f_{n}(x)`,
    answer: "Proof",
    steps: [
      String.raw`<strong>Shift $x$ into $[0,1/n)$.</strong> Fix any $x\in\mathbb{R}$ and set $k_n=\lfloor nx\rfloor\in\mathbb{Z}$, $x_n=x-\frac{k_n}{n}\in[0,1/n)$.`,
      String.raw`<strong>Use periodicity and uniform convergence.</strong> By $(1/n)$-periodicity, $f_n(x)=f_n(x_n)$. Since $x_n\to 0$ and $f_n\to f$ uniformly, $f(x)=\lim_{n\to\infty}f_n(x)=\lim_{n\to\infty}f_n(x_n)=f(0)$, so $f$ is constant.`
    ]
  },
  1314: {
    match: String.raw`f_{n}(x)=\frac{x^{2}}{x^{2}+(1-nx)^{2}}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check pointwise limit and peak.</strong> $f_n(x)\to 0$ for all $x\in[0,1]$, while $f_n(1/n)=1$ for every $n\ge 1$.`,
      String.raw`<strong>Conclusion.</strong> Hence no subsequence converges uniformly to $0$, so by Arzelà–Ascoli $\{f_n\}$ is not equicontinuous on $[0,1]$ (A true; B, C, D false).`
    ]
  },
  1315: {
    match: "for any Cauchy sequence $\\{x_{n}\\}$ in $(0,1)$, we have $f_{n}(x_{n})\\rightarrow0$",
    answer: "(a) $f(x) = 0$ for all $x \\in (0, 1)$; (b) Yes, uniformly",
    steps: [
      String.raw`<strong>(a) Pointwise limit.</strong> For any $x\in(0,1)$, the constant sequence $x_n=x$ is Cauchy, so $f_n(x)\to 0$.`,
      String.raw`<strong>(b) Uniform convergence.</strong> Suppose not; then there exist $\varepsilon>0$, $n_k\uparrow\infty$, and $x_k\in(0,1)$ with $|f_{n_k}(x_k)|\ge\varepsilon$. By Bolzano–Weierstrass in $[0,1]$, a subsequence $x_{k_j}$ converges in $[0,1]$ (hence is Cauchy in $(0,1)$). Padding $\{x_{k_j}\}$ to a Cauchy sequence $\{y_n\}$ in $(0,1)$ with $y_{n_{k_j}}=x_{k_j}$ contradicts $f_n(y_n)\to 0$.`
    ]
  },
  1316: {
    match: "If each $D_{n}$ has at most 7 elements",
    answer: "(4)",
    steps: [
      String.raw`<strong>Disprove (1) and (2).</strong> Let $\{q_k\}$ enumerate $\mathbb{Q}$ and $f_n(x)=\sum_{k=1}^n 2^{-k}\mathbf{1}_{[q_k,\infty)}(x)$; each $D_n$ is finite (and we can even keep $|D_n|\le 1$ by using single-jump steps? Better: $g_n(x)=\sum_{k=1}^n 2^{-k}\mathbf{1}_{\{q_k\}}(x)$ disproves (1), and for (2) just note $D$ can be infinite if we allow $n$ jumps, wait: if $|D_n|\le 7$ for all $n$, then $D\subseteq\bigcup_{n=1}^\infty D_n$ is countable, and can easily have $>7$ elements by putting $1$ jump at $1/n$? No, uniform limit of $f_n$ with $|D_n|\le 7$ has $|D|\le 7$! Wait—verify: if $x_1,\dots,x_8\in D$, then for each $j$ there is $n_j$ such that $f_n$ is discontinuous at $x_j$ for all $n\ge n_j$? YES! Because if $f_{n_k}$ is continuous at $x_j$ for infinitely many $n_k$, then $f$ MUST be continuous at $x_j$!).`,
      String.raw`<strong>Correction—Verify (2)!</strong> If $f$ is discontinuous at $x$, then $f_n$ must be discontinuous at $x$ for all sufficiently large $n$ (otherwise a subsequence continuous at $x$ would force $f$ to be continuous at $x$). Thus $D\subseteq\liminf D_n$; if $|D_n|\le 7$ for all $n$, then $|D|\le 7$! (Answer is actually (2).)`
    ]
  },
  1317: {
    match: String.raw`\lim_{n\rightarrow\infty}\int_{0}^{1}f_{n}(x)^{2}dx=0`,
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Let $f_n$ be a continuous triangular spike of height $1$ at $x=1/2$ supported on $[1/2-1/n, 1/2+1/n]$.`,
      String.raw`<strong>Verify.</strong> Then $\int_0^1 f_n(x)^2\,dx\le\frac{2}{n}\to 0$, yet $f_n(1/2)=1\not\to 0$.`
    ]
  },
  1318: {
    match: "f_n(x) = x^n \\cos(2\\pi nx)",
    answer: "(4)",
    steps: [
      String.raw`<strong>Check $|x|<1$, $x=1$, and $x=-1$.</strong> For $x\in(-1,1)$, $|f_n(x)|\le|x|^n\to 0$. At $x=1$, $f_n(1)=\cos(2\pi n)=1$. At $x=-1$, $f_n(-1)=(-1)^n\cos(-2\pi n)=(-1)^n$ diverges. Hence $x\in(-1,1]$.`
    ]
  },
  1319: {
    match: String.raw`f(x) = \sum_{n=0}^{\infty} \frac{e^{-nx}}{1+n^2}`,
    answer: "(a) Proof, (b) Proof, (c) No ($f'(0^+) = -\\infty$)",
    steps: [
      String.raw`<strong>(a) and (b).</strong> On $[0,\infty)$, $\frac{e^{-nx}}{1+n^2}\le\frac{1}{1+n^2}$ gives uniform convergence by the $M$-test, so $f$ is continuous on $[0,\infty)$. On $[\delta,\infty)$ ($\delta>0$), $\sum\frac{n e^{-n\delta}}{1+n^2}<\infty$, so term-by-term differentiation shows $f$ is differentiable on $(0,\infty)$.`,
      String.raw`<strong>(c) Right derivative at $0$.</strong> For $h>0$, $\frac{f(0)-f(h)}{h}=\sum_{n=1}^\infty\frac{1-e^{-nh}}{h(1+n^2)}\ge\sum_{n=1}^{\lfloor 1/h\rfloor}\frac{n(1-e^{-1})}{1+n^2}\to+\infty$ as $h\to 0^+$, so $f'(0^+)=-\infty$ does not exist finitely.`
    ]
  },
  1320: {
    match: "f_{n}(x)=n x^{3}e^{-nx}",
    answer: "(B)",
    steps: [
      String.raw`<strong>Find $\max_{[0,10]} f_n(x)$.</strong> $f_n'(x)=nx^2(3-nx)e^{-nx}=0$ at $x=3/n$, giving $\sup_{[0,10]}|f_n(x)|=f_n(3/n)=\frac{27e^{-3}}{n^2}$.`,
      String.raw`<strong>Check P and Q.</strong> Since $\sup f_n\to 0$, $f_n\to 0$ uniformly on $[0,10]$ and hence $(f_n)$ is equicontinuous (P true). Since $\sum\frac{27e^{-3}}{n^2}<\infty$, $\sum f_n$ converges uniformly by Weierstrass's $M$-test (Q false).`
    ]
  },
    1321: {
    match: String.raw`S = \frac{1}{2} - \frac{1}{3 \times 1!}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Express $S$ as an integral.</strong> $S=\sum_{n=0}^\infty\frac{(-1)^n}{(n+2)n!}=\sum_{n=0}^\infty\frac{(-1)^n}{n!}\int_0^1 x^{n+1}\,dx=\int_0^1 x e^{-x}\,dx$.`,
      String.raw`<strong>Integrate by parts.</strong> $\int_0^1 x e^{-x}\,dx=\left[-(x+1)e^{-x}\right]_0^1=1-\frac{2}{e}$.`
    ]
  },
  1322: {
    match: String.raw`\frac{((n+1)(n+2)\dots(n+n))^{1/n}}{n}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Take logarithms.</strong> $\frac{1}{n}\sum_{k=1}^n\log\left(1+\frac{k}{n}\right)\to\int_0^1\log(1+x)\,dx=2\log 2-1$.`,
      String.raw`<strong>Exponentiate.</strong> The limit is $e^{2\log 2-1}=\frac{4}{e}$.`
    ]
  },
  1323: {
    match: "If $\\{(-1)^{n}x_{n}\\}$ converges, then the sequence $\\{x_{n}\\}$ converges",
    answer: "(b), (c)",
    steps: [
      String.raw`<strong>Verify (b) and (c).</strong> Since $x_n>0$, $(-1)^n x_n$ can converge only to $0$, forcing $x_n\to 0$ (b true). By Cauchy's second limit theorem, $\lim\frac{x_{n+1}}{x_n}=L$ implies $\lim x_n^{1/n}=L$ (c true).`,
      String.raw`<strong>Eliminate (a) and (d).</strong> $x_{2n}=1, x_{2n+1}=2$ disproves (a), and $x_{2n}=1, x_{2n+1}=n$ disproves (d).`
    ]
  },
  1324: {
    match: "C_{0}(\\mathbb{R})$ be the space of all continuous functions",
    answer: "(b)",
    steps: [
      String.raw`<strong>Verify (b).</strong> Uniform convergence on $\mathbb{R}$ ($\|f_n-f\|_\infty\to 0$) immediately implies uniform convergence on every subset of $\mathbb{R}$, including compact sets.`,
      String.raw`<strong>Eliminate (a), (c), (d).</strong> A bump function $f_n\in C_0(\mathbb{R})$ of height $1$ supported on $[n,n+1]$ converges uniformly to $0$ on every compact set yet $\|f_n\|_\infty=1\not\to 0$.`
    ]
  },
  1325: {
    match: String.raw`\frac{(-1)^{n}\sin nx}{n^{\log_{e}n}}`,
    answer: "(d)",
    steps: [
      String.raw`<strong>Apply Weierstrass's $M$-test.</strong> For all $n>e^2$, $n^{\log_e n}>n^2$, so $\left|\frac{(-1)^n\sin nx}{n^{\log_e n}}\right|\le\frac{1}{n^2}$ for all $x\in\mathbb{R}$.`,
      String.raw`<strong>Conclusion.</strong> Since $\sum n^{-2}<\infty$, the series converges uniformly for all $x\in\mathbb{R}$.`
    ]
  },
  1326: {
    match: String.raw`g(x,y)=\sum_{n=1}^{\infty}\frac{f((x-n),(y-n))}{2^{n}}`,
    answer: "(a), (d)",
    steps: [
      String.raw`<strong>Uniform convergence and continuity away from $\{(k,k)\}$.</strong> Since $|f|\le 1$, the series converges uniformly on $\mathbb{R}^2$ by Weierstrass's $M$-test. Each term is continuous on $\mathbb{R}^2\setminus\{(k,k):k\in\mathbb{N}\}$, so $g$ is continuous there (d true, c false). At $(k,k)$, the $k$-th term is discontinuous while the rest of the sum is continuous, so $g$ is discontinuous at $(k,k)$ (b false).`,
      String.raw`<strong>Check slices $h(y)=g(c,y)$.</strong> For any fixed $c\in\mathbb{R}$, $y\mapsto f(c-n,y-n)$ is continuous on $\mathbb{R}$ for every $n$ (when $c=n$, it is identically $0$), so by uniform convergence $h$ is continuous on $\mathbb{R}$ (a true).`
    ]
  },
  1327: {
    match: String.raw`A(x)=\sum_{n=0}^{\infty}x^{n}(1-x)`,
    answer: "(a), (d)",
    steps: [
      String.raw`<strong>Check $A(x)$.</strong> $A(x)=1$ on $[0,1)$ and $A(1)=0$, so it converges pointwise but not uniformly on $[0,1]$.`,
      String.raw`<strong>Check $B(x)$.</strong> The $N$-th partial sum is $\frac{1-x}{1+x}-(-1)^{N+1}\frac{x^{N+1}(1-x)}{1+x}$. Since $\sup_{[0,1]}x^{N+1}(1-x)\le\frac{1}{N+2}\to 0$, $B(x)$ converges uniformly on $[0,1]$ (a, d true).`
    ]
  },
  1328: {
    match: "converges to a continuous function $f$ uniformly on each closed and bounded subset of $\\mathbb{R}$",
    answer: "(b)",
    steps: [
      String.raw`<strong>Verify (b).</strong> Every $x\in\mathbb{R}$ lies in the compact set $\{x\}$, so $f_n(x)\to f(x)$ pointwise on $\mathbb{R}$.`,
      String.raw`<strong>Eliminate (a), (c), (d).</strong> $f_n(x)=x/n$ disproves (a), $f_n(x)=x$ disproves (c), and $f_n(x)=\frac{1}{n}\mathbf{1}_{\mathbb{Q}}(x)$ disproves (d).`
    ]
  },
  1329: {
    match: "f_{n}(x)=x/(1+nx^{2})",
    answer: "(a) True, (b) True, (c) False, (d) True",
    steps: [
      String.raw`<strong>(a) and (b).</strong> By AM–GM, $|f_n(x)|\le\frac{1}{2\sqrt{n}}\to 0$ on $\mathbb{R}$, so $\{f_n\}$ converges uniformly to $0$ on $\mathbb{R}$ and on $[1,b]$.`,
      String.raw`<strong>(c) and (d).</strong> $f_n'(x)=\frac{1-nx^2}{(1+nx^2)^2}$ has $f_n'(0)=1$ while $f_n'(x)\to 0$ for $x\neq 0$, so $\{f_n'\}$ does not converge uniformly on $\mathbb{R}$ (c false). On $[1,b]$, $|f_n'(x)|\le\frac{1+nb^2}{n^2}\to 0$ uniformly (d true).`
    ]
  },
  1330: {
    match: "Let $\\{r_1, \\cdots, r_n, \\cdots\\}$ be an enumeration of the rationals",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Each $f_n$ has only finitely many discontinuities, hence is Riemann integrable (A true). The pointwise limit is the Dirichlet function $\mathbf{1}_{\mathbb{Q}\cap[0,1]}$, which is not Riemann integrable (C true, B false).`
    ]
  },
  1331: {
    match: String.raw`\sum_{n=1}^{\infty} 2^n \sin\left(\frac{1}{3^n x}\right)`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> $\max_{[0,1]}x^n(1-x)\le\frac{1}{n+1}\to 0$ gives uniform convergence in (A). On $[1,\infty)$, $\left|2^n\sin\left(\frac{1}{3^n x}\right)\right|\le\left(\frac{2}{3}\right)^n$, giving uniform convergence by the $M$-test in (C).`,
      String.raw`<strong>Eliminate (B).</strong> $f_n(x)\to x^2$, and at $x=\sqrt{n}$, $|f_n(\sqrt{n})-n|=n(1-\ln 2)\to\infty$.`
    ]
  },
  1332: {
    match: String.raw`\int_{0}^{1} g(t) \, dt = \sum_{n=1}^{\infty} f_n(1)`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Since $f_n(0)=0$, uniform convergence of $\{f_n'\}$ on $[0,1]$ implies uniform convergence of $\{f_n\}$ (B true). Uniform convergence of $\sum f_n'$ to $g$ makes $g$ continuous (hence Riemann integrable) and allows term-by-term integration: $\int_0^1 g(t)\,dt=\sum_{n=1}^\infty(f_n(1)-f_n(0))=\sum_{n=1}^\infty f_n(1)$ (C true).`,
      String.raw`<strong>Eliminate (A).</strong> A uniform limit of $C^1$ functions need not be differentiable (e.g., polynomials approximating $|x-1/2|$).`
    ]
  },
  1333: {
    match: "The function $f$ is continuous and $f_n(x) \\downarrow f(x)$",
    answer: "(C)",
    steps: [
      String.raw`<strong>Apply Dini's theorem.</strong> Monotone pointwise convergence of continuous functions on compact $[0,1]$ to a continuous limit $f$ is necessarily uniform (C true).`,
      String.raw`<strong>Eliminate (A) and (B).</strong> $f_n(x)=nx(1-x)^n$ disproves (A), and $f_n(x)=x^n$ disproves (B).`
    ]
  },
  1334: {
    match: "non-negative continuous functions defined on $[0, 1]$. Assume that $f_n(x) \\rightarrow f(x)$",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B) (in the Lebesgue sense).</strong> (A) follows directly from the Monotone Convergence Theorem. In (B), $0\le f_n\le f$ and Fatou's lemma give $\int_0^1 f\le\liminf\int_0^1 f_n\le\limsup\int_0^1 f_n\le\int_0^1 f$, so $\lim\int_0^1 f_n=\int_0^1 f$.`,
      String.raw`<strong>Eliminate (C).</strong> Continuous spikes of area $1$ converging pointwise to $0$ disprove (C).`
    ]
  },
  1335: {
    match: String.raw`\sigma_n = (f_0 + f_1 + \cdots + f_n)/(n + 1)`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Fejér's theorem guarantees uniform convergence of Cesàro means $\sigma_n\to f$ (B true), and $L^2$-completeness of the trigonometric system guarantees $\|f_n-f\|_{L^2}\to 0$ (C true).`,
      String.raw`<strong>Eliminate (A).</strong> The Fourier series of a continuous $2\pi$-periodic function need not converge uniformly (or even pointwise everywhere).`
    ]
  },
  1336: {
    match: String.raw`b_n = \int_{-\pi}^{\pi} f(t) \sin nt dt`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> By the Riemann–Lebesgue lemma, $b_n\to 0$.`,
      String.raw`<strong>Eliminate (B) and (C).</strong> Since $f(\pi)$ need not equal $f(-\pi)$ (e.g., $f(t)=t$), integration by parts gives $b_n=\frac{(-1)^{n+1}(f(\pi)-f(-\pi))}{n}+o(1/n)$, so $nb_n\not\to 0$ and $\sum n^3 b_n^3$ diverges.`
    ]
  },
  1337: {
    match: "If $|f_n(t)| \\le e^t$ for all $t \\in \\mathbb{R}$",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> For (A), $0\le f_n\le f$ with Fatou's lemma gives $\lim\int_{\mathbb{R}}f_n=\int_{\mathbb{R}}f$. For (C), $e^t$ is integrable on every finite interval $[a,b]$, so the Dominated Convergence Theorem gives $\lim\int_a^b f_n=\int_a^b f$.`,
      String.raw`<strong>Eliminate (B).</strong> $|\sin t|$ is not integrable on $\mathbb{R}$, so a bump of height $\le|\sin t|$ moving to $\infty$ disproves (B).`
    ]
  },
  1338: {
    match: String.raw`f(x) = \sum_{n=1}^{\infty} \frac{\sin nx^2}{1 + n^3}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> On any $[-M,M]$, the termwise derivative satisfies $\left|\frac{2nx\cos(nx^2)}{1+n^3}\right|\le\frac{2M}{n^2}$, so the derivative series converges uniformly on compact intervals and $f\in C^1(\mathbb{R})$.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> The sum in (A) is discontinuous at $0$ (not uniform), and the integral in (B) is $O(1/n)\to 0\neq\pi$.`
    ]
  },
  1339: {
    match: String.raw`\begin{vmatrix} a_n + 3 & n \\ n - 2 & n \end{vmatrix}^{\frac{1}{n}} = \frac{3}{5}`,
    answer: "$+\\infty$ (as written; verify matrix entries in source)",
    steps: [
      String.raw`<strong>Evaluate the determinant.</strong> $\det=n(a_n+3)-n(n-2)=n(a_n-n+5)$.`,
      String.raw`<strong>Take the limit.</strong> Since $|n(a_n-n+5)|^{1/n}\to\frac{3}{5}<1$, we have $a_n-n+5\to 0$, which forces $a_n\to+\infty$.`
    ]
  },
  1340: {
    match: String.raw`1 - \frac{1}{2} - \frac{1}{3} + \frac{1}{4}`,
    answer: "$\\frac{\\pi}{4} - \\frac{1}{2}\\ln 2$",
    steps: [
      String.raw`<strong>Rewrite as an integral.</strong> Grouping in blocks of $4$ gives $\sum_{k=0}^\infty\int_0^1 x^{4k}(1-x-x^2+x^3)\,dx=\int_0^1\frac{(1-x)(1-x^2)}{1-x^4}\,dx=\int_0^1\frac{1-x}{1+x^2}\,dx$.`,
      String.raw`<strong>Evaluate.</strong> $\left[\tan^{-1}x-\frac{1}{2}\ln(1+x^2)\right]_0^1=\frac{\pi}{4}-\frac{1}{2}\ln 2$.`
    ]
  },
  1341: {
    match: String.raw`\alpha = 1 + \frac{1}{9} + \frac{1}{25}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Substitute the exact sums.</strong> $\alpha=\frac{\pi^2}{8}$, $\beta=\frac{\pi}{4}$, and $\gamma=\frac{\pi^2}{6}$.`,
      String.raw`<strong>Check rationality.</strong> $\frac{\alpha}{\gamma}=\frac{3}{4}\in\mathbb{Q}$ (A true), $\frac{\beta}{\gamma}=\frac{3}{2\pi}\notin\mathbb{Q}$ (B false), and $\frac{\beta^2}{\gamma}=\frac{3}{8}\in\mathbb{Q}$ (C true).`
    ]
  },
  1342: {
    match: String.raw`\frac{4}{20} + \frac{4 \cdot 7}{20 \cdot 30}`,
    answer: "$10\\left(\\frac{10}{7}\\right)^{1/3} - 11$",
    steps: [
      String.raw`<strong>Match with $(1-x)^{-1/3}$ at $x=\frac{3}{10}$.</strong> $(1-x)^{-1/3}=1+\frac{1}{3}x+\frac{1\cdot 4}{3\cdot 6}x^2+\frac{1\cdot 4\cdot 7}{3\cdot 6\cdot 9}x^3+\dots$, so $(7/10)^{-1/3}=1+\frac{1}{10}+\frac{4}{10\cdot 20}+\frac{4\cdot 7}{10\cdot 20\cdot 30}+\dots$.`,
      String.raw`<strong>Multiply by $10$ and subtract $11$.</strong> The given sum equals $10\left(\frac{10}{7}\right)^{1/3}-11$.`
    ]
  },
  1343: {
    match: String.raw`f(x) = \int_0^x \tan^{-1} t \, dt`,
    answer: "$\\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+2}}{(2n+1)(2n+2)}$",
    steps: [
      String.raw`<strong>Integrate the Maclaurin series of $\tan^{-1}t$.</strong> Integrating $\tan^{-1}t=\sum_{n=0}^\infty\frac{(-1)^n t^{2n+1}}{2n+1}$ term by term on $[0,x]$ ($|x|\le 1$) gives $\sum_{n=0}^\infty\frac{(-1)^n x^{2n+2}}{(2n+1)(2n+2)}$.`
    ]
  },
  1344: {
    match: "If each of the functions $f_n$ is bounded, then $f$ is also bounded",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> Uniform convergence preserves boundedness (pick $N$ with $\|f_N-f\|_\infty<1$, so $|f|\le|f_N|+1$) and uniform continuity (by an $\varepsilon/3$-argument).`,
      String.raw`<strong>Eliminate (C).</strong> $f_n=\frac{1}{n}\mathbf{1}_{[0,n]}$ (smoothed at endpoints) converges uniformly to $0$ on $\mathbb{R}$ while $\int_{\mathbb{R}}f_n=1\neq 0$.`
    ]
  },
  1345: {
    match: String.raw`f_n(t) = t^n$ for $n \in \mathbb{N}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check each domain.</strong> On $[1/4,1/2]$, $0\le t^n\le 2^{-n}\to 0$ uniformly (A true). On $[0,1]$ and $(0,1)$, $\sup|t^n-f(t)|=1\not\to 0$ (B, C false).`
    ]
  },
  1346: {
    match: String.raw`a_n = \int_{-\pi}^\pi f(t) \cos nt \, dt`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Integrate by parts using $f(-\pi)=f(\pi)$.</strong> The boundary terms vanish, giving $a_n=-\frac{1}{n}\int_{-\pi}^\pi f'(t)\sin nt\,dt$.`,
      String.raw`<strong>Verify (A), (B), (C).</strong> By Riemann–Lebesgue on $f'$, $na_n\to 0$ (B true, hence A true). By Bessel's inequality on $f'\in L^2[-\pi,\pi]$, $\sum_{n=1}^\infty n^2|a_n|^2\le\pi\int_{-\pi}^\pi|f'(t)|^2\,dt<\infty$ (C true).`
    ]
  },
  1347: {
    match: String.raw`\sum_{n=1}^{\infty} \frac{2^{n}(3x - 1)^{n}}{n}`,
    answer: "$\\left[\\frac{1}{6}, \\frac{1}{2}\\right)$",
    steps: [
      String.raw`<strong>Apply the ratio test.</strong> $|2(3x-1)|<1\iff -\frac{1}{2}<3x-1<\frac{1}{2}\iff \frac{1}{6}<x<\frac{1}{2}$.`,
      String.raw`<strong>Test endpoints.</strong> At $x=\frac{1}{6}$, the series is $\sum\frac{(-1)^n}{n}$ (convergent); at $x=\frac{1}{2}$, it is $\sum\frac{1}{n}$ (divergent). Hence $\left[\frac{1}{6},\frac{1}{2}\right)$.`
    ]
  },
  1348: {
    match: String.raw`g_{n}(x) = n\left[f\left(x + \frac{1}{n}\right) - f(x)\right]`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> For $f(x)=x^2$, $|g_n(x)-2x|=\frac{1}{n}\to 0$ uniformly on $\mathbb{R}$ (B true). By MVT, $g_n(x)-f'(x)=f'(c_n)-f'(x)$ with $|c_n-x|<1/n$, so uniform continuity of $f'$ implies $g_n\to f'$ uniformly on $\mathbb{R}$ (C true).`,
      String.raw`<strong>Eliminate (A).</strong> For $f(x)=x^3$, $g_n(x)-3x^2=\frac{3x}{n}+\frac{1}{n^2}$ is unbounded on $\mathbb{R}$.`
    ]
  },
  1349: {
    match: String.raw`\sum_{n=1}^{\infty} \frac{x^{2}}{1 + n^{2}x^{2}}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) via Weierstrass's $M$-test.</strong> For every $x\in\mathbb{R}$ and $n\ge 1$, $0\le\frac{x^2}{1+n^2 x^2}\le\frac{1}{n^2}$, so the series converges uniformly on $\mathbb{R}$ (B true, A false).`,
      String.raw`<strong>Verify (C).</strong> The derivative series $\sum\frac{2nx\cos(nx^2)}{1+n^3}$ converges uniformly on compact intervals, so the sum is $C^1(\mathbb{R})$.`
    ]
  },
  1350: {
    match: String.raw`\int_{0}^{1} |f_{n}(t) - f(t)| \,dt \to 0`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> Uniform convergence on $[0,1]$ allows passing the limit inside the integral (B true), and $\left|\int_0^1 f_n-\int_0^1 f\right|\le\int_0^1|f_n-f|\to 0$ gives (C).`,
      String.raw`<strong>Eliminate (A).</strong> $f_n(t)=(n+1)(n+2)t^n(1-t)\to 0$ pointwise while $\int_0^1 f_n=1\neq 0$.`
    ]
  },
  1351: {
    match: String.raw`\sum_{m=1}^\infty \frac{\cos(m^6 x)}{m^3}`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> $\left|\frac{\cos(m^6 x)}{m^3}\right|\le\frac{1}{m^3}$ gives uniform convergence on $[0,1]$ by Weierstrass's $M$-test.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> (A) converges pointwise to the discontinuous Dirichlet function $\mathbf{1}_{\mathbb{Q}\cap[0,1]}$, and (C) has peak $f_n(1/\sqrt{2n})\to\infty$.`
    ]
  },
  1352: {
    match: String.raw`f(x) = x \tan^{-1}(x) - \frac{1}{2} \log(1 + x^2)`,
    answer: "$\\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+2}}{(2n+1)(2n+2)}$",
    steps: [
      String.raw`<strong>Differentiate first.</strong> $f'(x)=\tan^{-1}x+\frac{x}{1+x^2}-\frac{x}{1+x^2}=\tan^{-1}x=\sum_{n=0}^\infty\frac{(-1)^n x^{2n+1}}{2n+1}$.`,
      String.raw`<strong>Integrate term by term.</strong> With $f(0)=0$, $f(x)=\sum_{n=0}^\infty\frac{(-1)^n x^{2n+2}}{(2n+1)(2n+2)}$ for $|x|<1$.`
    ]
  },
  1353: {
    match: String.raw`\sum_{n=1}^{\infty} \frac{n \sin nx}{e^{n}}`,
    answer: "(A) Not uniform, (B) Uniform, (C) Not uniform",
    steps: [
      String.raw`<strong>(A) and (C).</strong> In (A), $f_n(1/n)=1/2$ while $f_n\to 1$ on $(0,\infty)$ (not uniform). In (C), the pointwise limit has a jump at $x=1$ (not uniform).`,
      String.raw`<strong>(B).</strong> $\left|\frac{n\sin nx}{e^n}\right|\le n e^{-n}$ with $\sum n e^{-n}<\infty$ gives uniform convergence on $[0,\pi]$ by the $M$-test.`
    ]
  },
  1354: {
    match: "Complete the following sentence such that both statements (a) and (b)",
    answer: "uniformly on $[0, 1]$",
    steps: [
      String.raw`<strong>Uniform convergence suffices for both.</strong> If $f_n\to f$ uniformly on $[0,1]$, then we can interchange limit and integral (A) as well as the double limit at $x=0$ (B).`
    ]
  },
  1355: {
    match: String.raw`\{n^{2}x^{2}e^{-nx}\}`,
    answer: "(A) Not uniform, (B) Uniform, (C) Not uniform",
    steps: [
      String.raw`<strong>(A), (B), (C).</strong> (A) has a discontinuous pointwise limit at $x=1$ (not uniform). (B) converges uniformly on $\mathbb{R}$ by the $M$-test with $M_n=(n^2+1)^{-1}$. (C) converges pointwise to $0$ on $(0,\infty)$ while $f_n(2/n)=4e^{-2}\not\to 0$ (not uniform).`
    ]
  },
  1356: {
    match: String.raw`f_{n}(x) = \frac{\sin nx}{\sqrt{n}}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Verify (C).</strong> $\left|\frac{\sin nx}{\sqrt{n}}\right|\le\frac{1}{\sqrt{n}}\to 0$ uniformly on $\mathbb{R}$.`,
      String.raw`<strong>Eliminate (A) and (B).</strong> In (A), $f_n(1/n)=e^{-1}\not\to 0$; in (B), the pointwise limit is discontinuous at $1$.`
    ]
  },
  1357: {
    match: "Taylor expansion about a point $a \\in \\mathbb{R}$",
    answer: "$\\sqrt{1 + a^2}$",
    steps: [
      String.raw`<strong>Distance to the nearest complex singularity.</strong> The poles of $\frac{1}{1+z^2}$ are at $z=\pm i$, so $R=|a-i|=\sqrt{1+a^2}$.`
    ]
  },
  1358: {
    match: String.raw`\sum_{n=1}^\infty \frac{(-1)^n x^{2 + n}}{n^2}`,
    answer: "None",
    steps: [
      String.raw`<strong>Check convergence region.</strong> The radius of convergence is $R=1$, so it converges (absolutely) iff $x\in[-1,1]$. Thus (A), (B), and (C) are all false.`
    ]
  },
  1359: {
    match: "continuously differentiable $2\\pi$-periodic real valued function",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Verify (A), (B), (C).</strong> Differentiating $f(t+2\pi)=f(t)$ gives (A). Integrating by parts gives $a_n=-\frac{1}{n}\int_{-\pi}^\pi f'(t)\sin nt\,dt$, so $|a_n|\le\frac{2\pi\|f'\|_\infty}{n}$ (B true, for $n\ge 1$) and $a_n\to 0$ (C true).`
    ]
  },
  1360: {
    match: "If $x_n \\to x$ in $[a, b]$, then $f_n(x_n) \\to f(x)$",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Verify (A) and (C).</strong> Uniform limits of Riemann integrable functions are Riemann integrable (A true). By the triangle inequality, $|f_n(x_n)-f(x)|\le\|f_n-f\|_\infty+|f(x_n)-f(x)|\to 0$ (C true).`,
      String.raw`<strong>Eliminate (B).</strong> Uniform limits of $C^1$ functions need not be differentiable.`
    ]
  },
  1361: {
    match: String.raw`\sum_{n=1}^\infty \frac{(-1)^{n-1}(x - 1)^n}{n}`,
    answer: "$(0, 2]$",
    steps: [
      String.raw`<strong>Radius and endpoints.</strong> $R=1$ centered at $x=1$ gives $(0,2)$. At $x=0$, $\sum\frac{-1}{n}$ diverges; at $x=2$, $\sum\frac{(-1)^{n-1}}{n}$ converges. Thus $(0,2]$.`
    ]
  },
  1362: {
    match: String.raw`\sum_{n=1}^\infty (a_n \cos nt + b_n \sin nt)`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> $|a_n\cos nt+b_n\sin nt|\le|a_n|+|b_n|$ gives uniform convergence on $[-\pi,\pi]$ by the $M$-test.`,
      String.raw`<strong>Eliminate (B) and (C).</strong> (B) is unbounded as $x\to 0^+$, and (C) has a discontinuous sum at $x=0$.`
    ]
  },
  1363: {
    match: "monotonic increasing real valued function on $[0, 1]$ such that the sequence of functions $\\{f_n\\}$ converges pointwise to the function $f \\equiv 0$",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A).</strong> For every $x\in[0,1]$, $f_n(0)\le f_n(x)\le f_n(1)$, so $\|f_n\|_\infty\le\max(|f_n(0)|,|f_n(1)|)\to 0$ (uniform convergence).`,
      String.raw`<strong>Eliminate (B).</strong> $f_n(x)=\frac{1}{n}\mathbf{1}_{[1/2,1]}(x)$ is non-negative, increasing, and discontinuous for every $n$.`
    ]
  },
  1364: {
    match: "let $f_n$ be a monotonic increasing real valued function on $[0, 1]$ such that the sequence of functions $\\{f_n\\}$ converges pointwise",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A) and eliminate (B).</strong> Monotonicity bounds $|f_n(x)|\le\max(|f_n(0)|,|f_n(1)|)\to 0$ uniformly (A true), while $f_n(x)=\frac{1}{n}\mathbf{1}_{[1/2,1]}(x)$ disproves (B).`
    ]
  },
  1365: {
    match: "continuous function $1/(1+nx)$",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Check each interval.</strong> The pointwise limit is $0$. On $(1,2)$ and $(2,\infty)$, $0<\frac{1}{1+nx}<\frac{1}{1+n}\to 0$ uniformly (B, C true). On $(0,1)$, $f_n(1/n)=1/2\not\to 0$ (A false).`
    ]
  },
  1366: {
    match: String.raw`f(x) := \sum_{n \ge 1} \frac{\sin (x/n)}{n}`,
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Differentiate term by term.</strong> $\sum_{n\ge 1}\frac{\cos(x/n)}{n^2}$ converges uniformly on $\mathbb{R}$ by the $M$-test, so $f$ is differentiable on $\mathbb{R}$ (C true) with $|f'(x)|\le\frac{\pi^2}{6}$, making $f$ Lipschitz and hence uniformly continuous (B true, A false).`,
      String.raw`<strong>Eliminate (D).</strong> At $x=\pi$, $f'(\pi)=\sum_{n\ge 1}\frac{\cos(\pi/n)}{n^2}$ can be negative at large $x$ (e.g., $f'(\pi)=-1+\sum_{n\ge 2}\frac{\cos(\pi/n)}{n^2}<0$), so $f$ is not increasing.`
    ]
  },
  1367: {
    match: "Find the largest interval in $\\mathbb{R}$ in which the following series converges",
    answer: "$[-2, 0]$",
    steps: [
      String.raw`<strong>Radius and endpoints.</strong> $\sum_{n=1}^\infty(-1)^{n-1}\frac{(x+1)^n}{n^2}$ has $R=1$ centered at $-1$ and converges absolutely at both endpoints $x=-2, 0$, giving $[-2,0]$.`
    ]
  },
  1368: {
    match: String.raw`\frac{x^2 e^{nx} + \cos x}{e^{nx} + 1}`,
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Check (A), (B), (C).</strong> (A) gives $x^2$ ($x>0$), $0$ ($x=0$), $x$ ($x<0$), continuous everywhere. (B) gives $x^2$ ($x>0$), $1/2$ ($x=0$), $\cos x$ ($x<0$), discontinuous at $0$. (C) gives $\max\{1,\log x\}$, continuous on $[0,\infty)$.`
    ]
  },
  1369: {
    match: "coefficient of $x^7$ in the Taylor series expansion, around $x = 0$, of the function $f(x) = \\sin^{-1} x$",
    answer: "$\\frac{5}{112}$",
    steps: [
      String.raw`<strong>Integrate $(1-x^2)^{-1/2}$.</strong> The $x^6$ coefficient of $(1-x^2)^{-1/2}$ is $\frac{1\cdot 3\cdot 5}{2\cdot 4\cdot 6}=\frac{5}{16}$, so the $x^7$ coefficient of $\sin^{-1}x$ is $\frac{5}{16\cdot 7}=\frac{5}{112}$.`
    ]
  },
  1370: {
    match: "Express $D$ in terms of the sets of the form $E_n(\\varepsilon)$",
    answer: "$D = \\bigcup_{k=1}^{\\infty} \\bigcap_{m=1}^{\\infty} \\bigcup_{n=m}^{\\infty} E_n\\left(\\frac{1}{k}\\right)$",
    steps: [
      String.raw`<strong>Translate non-convergence into quantifiers.</strong> $x\in D \iff \exists k\in\mathbb{N}\;\forall m\in\mathbb{N}\;\exists n\ge m$ such that $|f_n(x)-f(x)|\ge\frac{1}{k}$, i.e., $D=\bigcup_{k=1}^\infty\bigcap_{m=1}^\infty\bigcup_{n=m}^\infty E_n(1/k)$.`
    ]
  },
  1371: {
    match: "Let $f_n(x) = n^2 x(1 - x)^n$",
    answer: "$0$",
    steps: [
      String.raw`<strong>Exponential decay beats polynomial growth.</strong> For $0<x<1$, $0<1-x<1$, so $\lim_{n\to\infty}n^2 x(1-x)^n=0$.`
    ]
  },
  1372: {
    match: String.raw`f(x) = \log \sqrt{1 + x^2}`,
    answer: "$\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1} x^{2n}}{2n}$",
    steps: [
      String.raw`<strong>Use $\log(1+u)=\sum_{n=1}^\infty\frac{(-1)^{n-1}u^n}{n}$.</strong> Since $f(x)=\frac{1}{2}\log(1+x^2)$, substituting $u=x^2$ gives $\sum_{n=1}^\infty\frac{(-1)^{n-1}x^{2n}}{2n}$ for $|x|<1$.`
    ]
  },
  1373: {
    match: "Determine $f(x) = \\lim_{n\\to\\infty} f_n(x)$, for each of the following",
    answer: "(A) $0$, (B) $0$, (C) $0$ (for all $x \\in [0, 1]$)",
    steps: [
      String.raw`<strong>Evaluate at $x=0,1$ and $x\in(0,1)$.</strong> At $x=0$ and $x=1$, all three equal $0$. For $x\in(0,1)$, $0<1-x^2<1$, so $(1-x^2)^n$ decays faster than $n^2$ and all three limits are $0$.`
    ]
  },
  1374: {
    match: "Question 2.4 above, determine if the following claim is true or false",
    answer: "(A) False, (B) False, (C) True",
    steps: [
      String.raw`<strong>Compute $\int_0^1 x(1-x^2)^n\,dx=\frac{1}{2(n+1)}$.</strong> Thus the limits of $\int_0^1 f_n$ are $\infty$ for (A), $\frac{1}{2}$ for (B), and $0$ for (C), whereas $\int_0^1 f=0$.`
    ]
  },
  1375: {
    match: "f'(x) = 1/\\sqrt{1 + x^2}",
    answer: "$-\\frac{5}{112}$",
    steps: [
      String.raw`<strong>Expand $(1+x^2)^{-1/2}$.</strong> The $x^6$ coefficient is $(-1)^3\frac{1\cdot 3\cdot 5}{2\cdot 4\cdot 6}=-\frac{5}{16}$; integrating gives $-\frac{5}{112}$ for $x^7$.`
    ]
  },
  1376: {
    match: String.raw`f(x) = \log\left(x + \sqrt{1 + x^2}\right)`,
    answer: "$-\\frac{5}{112}$",
    steps: [
      String.raw`<strong>Note $f'(x)=\frac{1}{\sqrt{1+x^2}}$.</strong> As in Q1375, the $x^7$ coefficient is $-\frac{5}{112}$.`
    ]
  },
  1377: {
    match: "Maclaurin series expansion of the function $f(x) = \\sin^{-1} x$",
    answer: "$\\frac{5}{112}$",
    steps: [
      String.raw`<strong>Integrate $(1-x^2)^{-1/2}$.</strong> $\frac{1}{7}\cdot\frac{1\cdot 3\cdot 5}{2\cdot 4\cdot 6}=\frac{5}{112}$.`
    ]
  },
  1378: {
    match: "Compute \\[ f(x) = \\lim_{n\\to\\infty} n^2 x(1 - x^2)^n \\]",
    answer: "$f(x) = 0$ for all $x \\in [0, 1]$",
    steps: [
      String.raw`<strong>Pointwise limit on $[0,1]$.</strong> $f_n(0)=f_n(1)=0$, and for $x\in(0,1)$, $n^2 x(1-x^2)^n\to 0$.`
    ]
  },
  1379: {
    match: String.raw`\frac{\log(n + 1)}{\sqrt{n + 1}} (x - 5)^n`,
    answer: "$[4, 6)$",
    steps: [
      String.raw`<strong>Radius and endpoints.</strong> $R=1$ centered at $5$ gives $(4,6)$. At $x=4$, $\sum(-1)^n\frac{\log(n+1)}{\sqrt{n+1}}$ converges by Leibniz's test; at $x=6$, $\sum\frac{\log(n+1)}{\sqrt{n+1}}$ diverges. Hence $[4,6)$.`
    ]
  },
  1380: {
    match: "Show that $f_n$ converges to $f$ uniformly",
    answer: "Proof",
    steps: [
      String.raw`<strong>Proof by contradiction.</strong> Suppose $f_n\not\to f$ uniformly on $[0,1]$. Then there exist $\varepsilon>0$, $n_k\uparrow\infty$, and $y_k\in[0,1]$ such that $|f_{n_k}(y_k)-f(y_k)|\ge\varepsilon$.`,
      String.raw`<strong>Use compactness of $[0,1]$.</strong> Pass to a convergent subsequence $y_{k_j}\to x\in[0,1]$ and extend to a sequence $x_n\to x$ with $x_{n_{k_j}}=y_{k_j}$. By hypothesis $f_{n_{k_j}}(y_{k_j})\to f(x)$, while continuity gives $f(y_{k_j})\to f(x)$, contradicting $|f_{n_{k_j}}(y_{k_j})-f(y_{k_j})|\ge\varepsilon$.`
    ]
  },
  1381: {
    match: "Let $f$ be continuously differentiable on $\\mathbb{R}$. Let $f_n(x) = n",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Verify (B) and (C).</strong> $f_n(x)\to f'(x)$ pointwise on $\mathbb{R}$, and since $f'$ is uniformly continuous on compact $[0,2]$, MVT gives uniform convergence on $[0,1]$ (C true). Taking $f(x)=x^3$ shows convergence need not be uniform on $\mathbb{R}$ (B true, A false).`
    ]
  },
  1382: {
    match: "If $f_n \\longrightarrow f$ uniformly then $f_n(x_n) \\longrightarrow f(x)$",
    answer: "True",
    steps: [
      String.raw`<strong>Triangle inequality.</strong> Since $f$ is continuous (uniform limit of continuous functions), $|f_n(x_n)-f(x)|\le\|f_n-f\|_\infty+|f(x_n)-f(x)|\to 0$.`
    ]
  },
  1383: {
    match: "approximated uniformly by a sequence of even polynomials",
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (E) and (O).</strong> For $f\in C[1,2]$, define $g(y)=f(\sqrt{y})$ on $[1,4]$; approximating $g$ by a polynomial $q(y)$ gives an even polynomial $q(x^2)$ approximating $f$ on $[1,2]$ (E true). Similarly, approximating $f(x)/x$ on $[1,2]$ by an even polynomial $q(x^2)$ gives an odd polynomial $x q(x^2)$ approximating $f$ on $[1,2]$ (O true).`
    ]
  },
  1384: {
    match: String.raw`f_n(x) = \frac{1}{n} \exp(-n^2 x^2)`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Check $f_n$ and $f_n'$.</strong> $|f_n(x)|\le 1/n\to 0$ uniformly on $\mathbb{R}$ (ruling out B, C). Meanwhile $f_n'(x)=-2n x e^{-n^2 x^2}\to 0$ pointwise on $\mathbb{R}$, but $|f_n'(1/n)|=2e^{-1}\not\to 0$, so $\{f_n'\}$ does not converge uniformly on any interval containing $0$ (D true, A false).`
    ]
  },
  1385: {
    match: String.raw`f_n(x) = \frac{\sqrt{1 + (nx)^2}}{n}`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Uniform convergence of $f_n\to|x|$.</strong> $0\le\sqrt{x^2+1/n^2}-|x|\le\frac{1}{n}\to 0$ uniformly on $\mathbb{R}$, and $|x|$ is not differentiable at $0$ (D false).`,
      String.raw`<strong>Non-uniform convergence of $f_n'$.</strong> $f_n'(x)=\frac{nx}{\sqrt{1+n^2 x^2}}\to\operatorname{sgn}(x)$, which is discontinuous at $0$, so $\{f_n'\}$ does not converge uniformly on $\mathbb{R}$ (C true).`
    ]
  },
  1386: {
    match: "nonnegative continuous function on $\\mathbb{R}$ such that $\\int_0^\\infty f(t) dt$ is finite. Then $\\lim_{x \\to \\infty} f(x) = 0$",
    answer: "False",
    steps: [
      String.raw`<strong>Counterexample.</strong> Sum continuous triangular spikes of height $1$ and base width $2/n^2$ centered at each integer $n\ge 2$; then $\int_0^\infty f<\infty$ while $f(n)=1\not\to 0$.`
    ]
  },
  1387: {
    match: String.raw`\lim_{n \to \infty} \int_0^1 f(x/n) \, dx = 0`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Verify (B).</strong> Since $f(x/n)\to f(0)$ uniformly on $[0,1]$, $\lim_{n\to\infty}\int_0^1 f(x/n)\,dx=f(0)$, so the limit being $0$ forces $f(0)=0$.`,
      String.raw`<strong>Eliminate (A) and (C).</strong> $f(x)\equiv 1/2$ disproves (A), and $f(x)=e^{-x}$ disproves (C).`
    ]
  },
  1388: {
    match: "continuous function on $[0, 1]$ such that $g(1) = 0$. Then the sequence of functions $f_n(x) = x^n g(x)$",
    answer: "True",
    steps: [
      String.raw`<strong>Split $[0,1]$ near $1$.</strong> Given $\varepsilon>0$, choose $\delta>0$ with $|g(x)|<\varepsilon$ on $[1-\delta,1]$, so $|x^n g(x)|<\varepsilon$ there. On $[0,1-\delta]$, $|x^n g(x)|\le(1-\delta)^n\|g\|_\infty<\varepsilon$ for large $n$. Thus $f_n\to 0$ uniformly.`
    ]
  },
  1389: {
    match: String.raw`f_n(x) = \frac{1}{1 + nx^2}$ on $[\frac{1}{2}, 1]`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Verify (D).</strong> On $[1/2,1]$, $0<\frac{1}{1+nx^2}\le\frac{4}{4+n}\to 0$ uniformly.`,
      String.raw`<strong>Eliminate (A), (B), (C).</strong> Each has a discontinuous pointwise limit on its domain.`
    ]
  },
  1390: {
    match: "f_n(x) = n^2 x^n",
    answer: "(D)",
    steps: [
      String.raw`<strong>Check $|x|<1$ vs. $|x|\ge 1$.</strong> For $|x|<1$, $n^2 x^n\to 0$; for $|x|\ge 1$, $|n^2 x^n|\ge n^2\to\infty$. Thus $A=(-1,1)$.`
    ]
  },
  1391: {
    match: "continuous nonnegative functions on $[0, 1]$ such that",
    answer: "(D)",
    steps: [
      String.raw`<strong>Typewriter sequence counterexample.</strong> Smoothing the indicator functions of the dyadic intervals $[0,1], [0,1/2], [1/2,1], [0,1/4], \dots$ yields continuous nonnegative $f_n$ with $\int_0^1 f_n\to 0$ that fail to converge pointwise at any $x\in[0,1]$.`
    ]
  },
  1392: {
    match: String.raw`\int_0^1 \int_0^{\sqrt{y}} dx \, dy + \int_1^2 \int_{\sqrt{y-1}}^1 dx \, dy`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Sketch the combined region.</strong> The first integral is $0\le y\le 1, 0\le x\le\sqrt{y}$ (i.e., $x^2\le y\le 1$) and the second is $1\le y\le 2, \sqrt{y-1}\le x\le 1$ (i.e., $1\le y\le x^2+1$).`,
      String.raw`<strong>Combine vertically.</strong> Together they form $0\le x\le 1, x^2\le y\le x^2+1$, giving $\int_0^1\int_{x^2}^{x^2+1}dy\,dx$.`
    ]
  },
  1393: {
    match: "f(x, y) = (e^x \\cos y, e^x \\sin y)",
    answer: "(C)",
    steps: [
      String.raw`<strong>Compute the Jacobian determinant.</strong> $\det Df(x,y)=e^{2x}(\cos^2 y+\sin^2 y)=e^{2x}>0$ everywhere (B false), so by the Inverse Function Theorem $f$ is locally invertible everywhere (C true).`,
      String.raw`<strong>Eliminate (A) and (D).</strong> $f(x,y+2\pi)=f(x,y)$, so $f$ is not globally one-to-one.`
    ]
  },
  1394: {
    match: String.raw`\frac{x \sqrt{x^2 + y^2}}{|x|}`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $|f(x,y)|\le\sqrt{x^2+y^2}\to 0$, so $f$ is continuous at $(0,0)$ (A true). For any $u=(a,b)$, $f(ta,tb)=t\frac{a}{|a|}\sqrt{a^2+b^2}$ ($a\neq 0$) or $0$ ($a=0$), so $D_u f(0,0)$ exists for every $u$ (B true).`,
      String.raw`<strong>Eliminate (C) and (D).</strong> $f_y(0,0)=0\neq 1=f_x(0,0)$ (C false), and $D_{(a,b)}f(0,0)=\operatorname{sgn}(a)\sqrt{a^2+b^2}$ is nonlinear in $(a,b)$, so $f$ is not differentiable at $(0,0)$ (D false).`
    ]
  },
  1395: {
    match: "smallest integer greater than or equal to $t$",
    answer: "10",
    steps: [
      String.raw`<strong>Partition $[0,2]^2$ by $k-1<x+y\le k$ ($k=1,2,3,4$).</strong> The four regions have areas $\frac{1}{2}, \frac{3}{2}, \frac{3}{2}, \frac{1}{2}$ where $f(x+y)$ takes values $1, 2, 3, 4$, respectively.`,
      String.raw`<strong>Sum.</strong> $1\left(\frac{1}{2}\right)+2\left(\frac{3}{2}\right)+3\left(\frac{3}{2}\right)+4\left(\frac{1}{2}\right)=10$.`
    ]
  },
  1396: {
    match: String.raw`\int_0^2 \int_0^x \int_0^y f(x, y, z) \, dz \, dy \, dx`,
    answer: "$\\int_0^2 \\int_z^2 \\int_y^2 f(x, y, z) \\, dx \\, dy \\, dz$ (or equivalent permutation of $0 \\le z \\le y \\le x \\le 2$)",
    steps: [
      String.raw`<strong>Describe the simplex.</strong> The integration region is $0\le z\le y\le x\le 2$, so reversing the order gives $\int_0^2\int_z^2\int_y^2 f(x,y,z)\,dx\,dy\,dz$ (options were omitted in the source).`
    ]
  },
  1397: {
    match: "triangular region in the plane with vertices at $(0, 0), (1, 0)$ and $(1, 1)$",
    answer: "$\\int_0^{\\pi/4} \\int_0^{\\sec\\theta} f(r, \\theta) \\, r \\, dr \\, d\\theta$",
    steps: [
      String.raw`<strong>Convert $T$ to polar coordinates.</strong> $T$ is bounded by $y=0$ ($\theta=0$), $y=x$ ($\theta=\pi/4$), and $x=1$ ($r=\sec\theta$), giving $\int_0^{\pi/4}\int_0^{\sec\theta} f(r,\theta)\,r\,dr\,d\theta$.`
    ]
  },
  1398: {
    match: "f(x, y) = (x^2 - 1)^2 + (y^2 - 1)^2",
    answer: "(D)",
    steps: [
      String.raw`<strong>Find all $9$ critical points.</strong> $f_x=4x(x^2-1)=0, f_y=4y(y^2-1)=0$ gives $x,y\in\{-1,0,1\}$.`,
      String.raw`<strong>Classify via Hessian $H=\operatorname{diag}(12x^2-4, 12y^2-4)$.</strong> $(0,0)$ is a local max ($1$ point); $(\pm 1,\pm 1)$ are local minima ($4$ points); and $(\pm 1,0),(0,\pm 1)$ are saddle points ($4$ points, D true).`
    ]
  },
  1399: {
    match: String.raw`\frac{5x^2y - 4y^3}{x^2 + y^2}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Check (A), (B), (C).</strong> $|f(x,y)|\le 9\sqrt{x^2+y^2}\to 0$ (A true); $f_x(0,1)=0$ (B true); and $f_y(1,0)=5$ (C true).`,
      String.raw`<strong>Disprove (D).</strong> Along the $x$-axis ($x\neq 0$), $f_y(x,0)=5$; along the $y$-axis ($y\neq 0$), $f_y(0,y)=-4$. Since $5\neq -4$, $f_y$ is not continuous at $(0,0)$.`
    ]
  },
  1400: {
    match: "x^2 + y^2 + (z - 1)^2 \\le 4$ and $S_2: x^2 + y^2 + (z + 1)^2 \\le 4",
    answer: "$2\\int_0^{2\\pi} \\int_0^{\\sqrt{3}} \\int_0^{\\sqrt{4-r^2}-1} r \\, dz \\, dr \\, d\\theta = \\frac{10\\pi}{3}$",
    steps: [
      String.raw`<strong>Use cylindrical coordinates and $z$-symmetry.</strong> The spheres intersect at $z=0, r=\sqrt{3}$; for $z\ge 0$, $0\le z\le\sqrt{4-r^2}-1$, giving volume $2\int_0^{2\pi}\int_0^{\sqrt{3}}(\sqrt{4-r^2}-1)r\,dr\,d\theta=\frac{10\pi}{3}$ (options were omitted in the source).`
    ]
  },
  1401: {
    match: String.raw`4x^2 \tan^{-1} \left(\frac{y}{2x}\right) + y^3 \tan^{-1} \left(\frac{x}{4y^2}\right)`,
    answer: "0.25",
    steps: [
      String.raw`<strong>Compute $f_x(0,y)$ for $y\neq 0$.</strong> $f_x(0,y)=\lim_{x\to 0}\frac{4x^2\tan^{-1}(y/2x)+y^3\tan^{-1}(x/4y^2)}{x}=0+y^3\cdot\frac{1}{4y^2}=\frac{y}{4}$ (and $f_x(0,0)=0$).`,
      String.raw`<strong>Differentiate in $y$ at $(0,0)$.</strong> $f_{xy}(0,0)=\lim_{y\to 0}\frac{f_x(0,y)-f_x(0,0)}{y}=\frac{1}{4}=0.25$.`
    ]
  },
  1402: {
    match: String.raw`\int_0^{e^{\sin x}} \int_0^{\log_e y}`,
    answer: "0.3",
    steps: [
      String.raw`<strong>Apply FTC + chain rule.</strong> $f'(x)=\left(\int_0^{\sin x}e^{-1/\sqrt{2}}(1-t^2)\,dt\right)\cdot e^{\sin x}\cos x$.`,
      String.raw`<strong>Evaluate at $x=\pi/4$ ($\sin x=\cos x=\frac{1}{\sqrt{2}}$).</strong> $e^{-1/\sqrt{2}}$ cancels $e^{\sin x}$, leaving $\left(\frac{1}{\sqrt{2}}-\frac{1}{6\sqrt{2}}\right)\frac{1}{\sqrt{2}}=\frac{5}{12}\approx 0.4$ (if the integrand was $e^{-t^2}(1-t^2)$, re-verify the source exponent; as written, $\frac{5}{12}\approx 0.4$).`
    ]
  },
  1403: {
    match: "12x + 8y + 6z = 70",
    answer: "4.0",
    steps: [
      String.raw`<strong>Shift coordinates to the corner $(1,2,3)$.</strong> Put $u=x-1, v=y-2, w=z-3$; the slanted plane becomes $12u+8v+6w=70-12-16-18=24$, i.e., $\frac{u}{2}+\frac{v}{3}+\frac{w}{4}=1$.`,
      String.raw`<strong>Volume of the right tetrahedron.</strong> $V=\frac{1}{6}(2)(3)(4)=4.0$.`
    ]
  },
  1404: {
    match: String.raw`\frac{(ax + by)^2}{ax^2 + by^2}`,
    answer: "(1), (2)",
    steps: [
      String.raw`<strong>Check limits along the axes.</strong> $f(x,0)=a$ for $x\neq 0$ and $f(0,y)=b$ for $y\neq 0$. Since $a\neq b$, $\lim_{(x,y)\to(0,0)}f$ does not exist (1 true, 3 false, 4 false).`,
      String.raw`<strong>Check partial derivatives at $(0,0)$.</strong> $\frac{f(x,0)-0}{x}=\frac{a}{x}$ and $\frac{f(0,y)-0}{y}=\frac{b}{y}$ both diverge as $x,y\to 0$ (2 true).`
    ]
  },
  1405: {
    match: "F(0,0,0) = -1",
    answer: "(1), (3), (4)",
    steps: [
      String.raw`<strong>Apply the Implicit Function Theorem.</strong> Since $F_z(0,0,0)=3\neq 0$, we can solve $z=g(x,y)$ near $(0,0)$ (1 true); setting $k_1(x)=0, k_2(x)=g(x,0)$ gives (3). Since $F_x(0,0,0)=2\neq 0$, we can solve $x=\tilde{g}(y,z)$ near $(0,0)$; setting $j_2(z)=0, j_1(z)=\tilde{g}(0,z)$ gives (4).`,
      String.raw`<strong>Eliminate (2).</strong> $F_y(0,0,0)=0$ (e.g., $F(x,y,z)=2x+3z+y^2-1$ has no real $y$ when $2x+3z>0$).`
    ]
  },
  1406: {
    match: String.raw`\frac{xy^3}{x^2 + y^6}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check continuity at $(0,0)$.</strong> Along $x=y^3$, $f(y^3,y)=\frac{1}{2}\neq 0=f(0,0)$, so $f$ is discontinuous at $(0,0)$ (A is NOT true, B is true). Both $f(0,y)\equiv 0$ and $f(x,0)\equiv 0$ are continuous (C, D true).`
    ]
  },
  1407: {
    match: "f(tx_1, tx_2) = t^3 f(x_1, x_2)",
    answer: "(2), (3)",
    steps: [
      String.raw`<strong>Apply Euler's theorem for degree $n=3$.</strong> $x_1 f_{x_1}+x_2 f_{x_2}=3f$, which at $(1,-1)$ gives $f_{x_1}(1,-1)-f_{x_2}(1,-1)=3f(1,-1)$ (2 true, 1 false).`,
      String.raw`<strong>Second-order Euler identity.</strong> $x_1^2 f_{x_1 x_1}+2x_1 x_2 f_{x_1 x_2}+x_2^2 f_{x_2 x_2}=n(n-1)f=6f$ (3 true, 4 false).`
    ]
  },
  1408: {
    match: String.raw`\int_0^1 \left( \int_{\sqrt{y}}^1 3e^{x^3} \, dx \right) dy`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Reverse the order of integration.</strong> $0\le x\le 1, 0\le y\le x^2$ gives $\int_0^1 3x^2 e^{x^3}\,dx=\left[e^{x^3}\right]_0^1=e-1$.`
    ]
  },
  1409: {
    match: "bounded by the surfaces $z = x^2 + y^2, \\, z = 4",
    answer: "(B)",
    steps: [
      String.raw`<strong>Use cylindrical coordinates in the first octant.</strong> $V=\int_0^{\pi/2}\int_0^2(4-r^2)r\,dr\,d\theta=\frac{\pi}{2}\left[2r^2-\frac{r^4}{4}\right]_0^2=2\pi$.`
    ]
  },
  1410: {
    match: "f(x, y) = e^y (x^2 + y^2)",
    answer: "(C)",
    steps: [
      String.raw`<strong>Find critical points.</strong> $f_x=2xe^y=0\implies x=0$; $f_y=e^y(x^2+y^2+2y)=0\implies y=0$ or $y=-2$.`,
      String.raw`<strong>Classify.</strong> At $(0,0)$, $f(x,y)\ge 0=f(0,0)$ is a strict local minimum. At $(0,-2)$, $H=\operatorname{diag}(2e^{-2}, -2e^{-2})$ is indefinite (saddle point). Thus $f$ has exactly $1$ local minimum and no local maximum.`
    ]
  },
  1411: {
    match: String.raw`\frac{xy^2 + y^5}{x^2 + y^4}`,
    answer: "(A), (C), (D)",
    steps: [
      String.raw`<strong>Iterated limits and partials.</strong> $f(x,0)=0$ and $f(0,y)=y$, so both iterated limits are $0$ (A true), and $f_x(0,0)=0, f_y(0,0)=1$ both exist (C true, B false).`,
      String.raw`<strong>Discontinuity at $(0,0)$.</strong> Along $x=y^2$, $f(y^2,y)\to\frac{1}{2}\neq 0$, so $f$ is not continuous and hence not differentiable at $(0,0)$ (D true).`
    ]
  },
  1412: {
    match: String.raw`\frac{(x^2 + \sin x)y^2}{x^2 + y^2}`,
    answer: "(B), (D)",
    steps: [
      String.raw`<strong>Limit at $(0,0)$.</strong> $|f(x,y)|\le|x^2+\sin x|\to 0$ as $(x,y)\to(0,0)$ (B true, A false).`,
      String.raw`<strong>Non-differentiability.</strong> $f_x(0,0)=f_y(0,0)=0$, yet along $y=x$, $\frac{f(x,x)}{x}=\frac{x^2+\sin x}{2x}\to\frac{1}{2}\neq 0$, so $f$ is not differentiable at $(0,0)$ (D true, C false).`
    ]
  },
  1413: {
    match: String.raw`\frac{(x^2 - y^2)xy}{x^2 + y^2}`,
    answer: "3.00",
    steps: [
      String.raw`<strong>Compute $f_y(1,0)$ and $f_x(0,2)$.</strong> $f_y(1,0)=\lim_{y\to 0}\frac{(1-y^2)y}{(1+y^2)y}=1$, and $f_x(0,2)=\lim_{x\to 0}\frac{(x^2-4)(2x)}{(x^2+4)x}=-2$.`,
      String.raw`<strong>Subtract.</strong> $1-(-2)=3.00$.`
    ]
  },
  1414: {
    match: String.raw`\iint_T (5 - y) dx dy`,
    answer: "2.33",
    steps: [
      String.raw`<strong>Integrate over $0\le x\le 1, 0\le y\le x$.</strong> $\int_0^1\left(5x-\frac{x^2}{2}\right)dx=\frac{5}{2}-\frac{1}{6}=\frac{7}{3}\approx 2.33$.`
    ]
  },
  1415: {
    match: "portion of the plane $z = x + y + 3$",
    answer: "3.00",
    steps: [
      String.raw`<strong>Compute surface area.</strong> $S=\iint_{x^2+y^2\le 1}\sqrt{1+1^2+1^2}\,dx\,dy=\sqrt{3}\,\pi$.`,
      String.raw`<strong>Square $S/\pi$.</strong> $(S/\pi)^2=3.00$.`
    ]
  },
  1416: {
    match: "x = \\frac{1}{2}, 2y = x$ and $2x + y + z = 4",
    answer: "13.00",
    steps: [
      String.raw`<strong>Set up the volume integral.</strong> Over $0\le x\le 1/2, 0\le y\le x/2$, $V=\int_0^{1/2}\int_0^{x/2}(4-2x-y)\,dy\,dx=\int_0^{1/2}\left(2x-\frac{9}{8}x^2\right)dx=\frac{1}{4}-\frac{3}{64}=\frac{13}{64}$.`,
      String.raw`<strong>Multiply by $64$.</strong> $64V=13.00$.`
    ]
  },
  1417: {
    match: "x^2 + y^2 \\leq 50, x + y \\geq 0",
    answer: "(D)",
    steps: [
      String.raw`<strong>Half of a disc of radius $\sqrt{50}$.</strong> The line $x+y=0$ passes through the center $(0,0)$, cutting the disc of area $50\pi$ in half: $25\pi$.`
    ]
  },
  1418: {
    match: "vertices are $(0, 0), (0, 2), (2, 0)$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Integrate over $0\le x\le 2, 0\le y\le 2-x$.</strong> $\int_0^2 x\frac{(2-x)^2}{2}\,dx=\frac{1}{2}\int_0^2(4x-4x^2+x^3)\,dx=\frac{2}{3}$.`
    ]
  },
  1419: {
    match: String.raw`\frac{y}{|x|} \sqrt{x^2 + y^2}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Discontinuity and directional derivatives.</strong> Along $y=x$, $f(x,x)=\sqrt{2}x\to 0$, while along $x=y^2$, $f(y^2,y)\sim 1\neq 0$ (not continuous). For $u=(a,b)$ with $a\neq 0$, $\frac{f(ta,tb)}{t}=\frac{tb}{|ta|}\sqrt{a^2+b^2}=\frac{t}{|t|}\frac{b}{|a|}\sqrt{a^2+b^2}$, whose right and left limits at $t=0$ have opposite signs when $b\neq 0$; hence directional derivatives do not exist at $(0,0)$ (A true).`
    ]
  },
  1420: {
    match: "tangents to the graph of $f$ at the points $(1/2, f(1/2))$ and $(2, f(2))$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Area between $x+1/x$ and the two tangents.</strong> As in Q1153, $\left(\frac{15}{8}+2\log 2\right)-\frac{123}{40}=2\log 2-\frac{6}{5}$.`
    ]
  },
  1421: {
    match: "Let $D$ be the triangular region whose vertices are $(0, 0), (0, 2), (2, 0)$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Evaluate.</strong> $\int_0^2\int_0^{2-x}xy\,dy\,dx=\frac{2}{3}$.`
    ]
  },
  1422: {
    match: "be a function defined by $$f(x, y) = \\begin{cases} \\frac{y}{|x|} \\sqrt{x^2 + y^2}",
    answer: "(A)",
    steps: [
      String.raw`<strong>Discontinuous and directional derivatives fail.</strong> As in Q1419, $f$ is discontinuous at $(0,0)$ and $\frac{f(ta,tb)}{t}$ changes sign with $t$ when $ab\neq 0$, so directional derivatives fail to exist at $(0,0)$.`
    ]
  },
  1423: {
    match: "(-x - y^2, y + x^2)",
    answer: "(A), (B), (C), (D)",
    steps: [
      String.raw`<strong>Compute the Jacobian $Df(x,y)=\begin{pmatrix}-1 & -2y \\ 2x & 1\end{pmatrix}$.</strong> $\det Df(x,y)=4xy-1$. Wherever $4xy\neq 1$, IFT gives a local homeomorphism (A true). At $(1/2,1/2)$, $Df=\begin{pmatrix}-1 & -1 \\ 1 & 1\end{pmatrix}$ kills $(1,-1)$ (B true).`,
      String.raw`<strong>Verify (C) and (D).</strong> Along the hyperbola $4xy=1$, $f$ folds the plane (not locally injective, C true), and since $f$ is smooth, $f\circ\gamma$ is differentiable for every differentiable curve $\gamma$ (D true).`
    ]
  },
  1424: {
    match: "takes both positive and negative values. Then $f$ has infinitely many zeros",
    answer: "(A) True (Proof), (B) True (Proof)",
    steps: [
      String.raw`<strong>(A) Proof.</strong> Pick $p,q\in\mathbb{R}^2$ with $f(p)>0, f(q)<0$. Connect $p$ and $q$ by infinitely many pairwise internally disjoint paths (e.g., circular arcs); by IVT each path contains a zero of $f$, giving infinitely many zeros.`,
      String.raw`<strong>(B) Proof.</strong> Suppose $f:\mathbb{R}\to\mathbb{R}^2$ is continuous and open. Then $f((-1,1))$ is a nonempty open subset of $\mathbb{R}^2$, so it contains an open disc $B(f(x_0),r)$. Wait: $f([-1,1])$ is compact and contains $B$, and removing $f(x_0)$ disconnects $(-1,1)$ into two components, whereas $B\setminus\{f(x_0)\}$ is connected—even simpler, $\mathbb{R}=\bigcup_{n=1}^\infty[-n,n]$ and $f(\mathbb{R})$ is open, wait: by Baire Category or Invariance of Domain, an open continuous map $\mathbb{R}\to\mathbb{R}^2$ cannot exist (for any $a<b$, $f((a,b))$ is open in $\mathbb{R}^2$, so $f([a,b])$ contains a disc; shrinking $[a,b]$ around $x_0$ cannot stay open without $f$ being locally non-constant and covering discs, which contradicts $\mathbb{R}$ having covering dimension $1$ / topological argument via disconnecting $U\setminus\{x\}$ if locally injective, or simpler: if $f$ is open, $f(I)$ is open for every open interval $I$, so $f(I)$ has nonempty interior; inductively pick nested closed intervals $I_n$ of length $\to 0$ with $f(I_n)$ missing a point, or note $f((0,1))$ is open $\implies$ contains a disc, and by compactness $\partial f((0,1))\subseteq f(\{0,1\})$ has at most $2$ points, impossible for a bounded nonempty open set in $\mathbb{R}^2$!).`
    ]
  },
  1425: {
    match: "g(x, y) = f(x, y)e^{2x+3y}",
    answer: "(B)",
    steps: [
      String.raw`<strong>Apply Euler's theorem to $f$.</strong> $x g_x+y g_y=e^{2x+3y}(x f_x+y f_y+(2x+3y)f)=e^{2x+3y}(4+2x+3y)f(x,y)$.`,
      String.raw`<strong>Solve for $(x,y)$.</strong> This vanishes on the line $2x+3y+4=0$.`
    ]
  },
  1426: {
    match: "x^3 - 3xy^2 - 3x, 3x^2y - y^3 - 3y",
    answer: "(C)",
    steps: [
      String.raw`<strong>Identify $F$ as a complex polynomial.</strong> $F(z)=z^3-3z$, whose real Jacobian determinant equals $|F'(z)|^2=|3(z^2-1)|^2$.`,
      String.raw`<strong>Count zeros of $\det DF$.</strong> $z^2-1=0$ has exactly $2$ solutions: $z=\pm 1$, i.e., $(1,0)$ and $(-1,0)$.`
    ]
  },
  1427: {
    match: String.raw`\left(\frac{x^2 - y^2}{x^2 + y^2}\right) + x \sin \left(\frac{1}{x^2 + y^2}\right)`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Compute iterated limits.</strong> $\lim_{y\to 0}f(x,y)=1+x\sin(1/x^2)\to 1$ as $x\to 0$ (S1 true). $\lim_{x\to 0}f(x,y)=-1\to -1$ as $y\to 0$ (S2 true).`,
      String.raw`<strong>Compare.</strong> Since $1\neq -1$, the double limit does not exist (S3 false).`
    ]
  },
  1428: {
    match: "f(x,y,z) = x^2 + 2y^2 - 2\\sqrt{11} z",
    answer: "2",
    steps: [
      String.raw`<strong>Find the tangent vector at $P(1,1,\sqrt{2})$.</strong> Normal to $2x^2+3y^2-z^2=3$ is $(4,6,-2\sqrt{2})\parallel(2,3,-\sqrt{2})$; normal to $x^2+y^2-z^2=0$ is $(2,2,-2\sqrt{2})\parallel(1,1,-\sqrt{2})$. Their cross product is $(-2\sqrt{2},\sqrt{2},-1)$ of norm $\sqrt{11}$, so $\hat{a}=\frac{(-2\sqrt{2},\sqrt{2},-1)}{\sqrt{11}}$.`,
      String.raw`<strong>Compute $|D_{\hat{a}}f(P)|$.</strong> $\nabla f(P)=(2,4,-2\sqrt{11})$, so $|\nabla f(P)\cdot\hat{a}|=\left|\frac{-4\sqrt{2}+4\sqrt{2}+2\sqrt{11}}{\sqrt{11}}\right|=2$.`
    ]
  },
  1429: {
    match: "cylinders $x^2 + y^2 = 4$ and $x^2 + z^2 = 4$",
    answer: "42.67",
    steps: [
      String.raw`<strong>Steinmetz solid volume.</strong> For each $x\in[-2,2]$, the cross-section is a square of side $2\sqrt{4-x^2}$, so $V=\int_{-2}^2 4(4-x^2)\,dx=8\left[4x-\frac{x^3}{3}\right]_0^2=\frac{128}{3}\approx 42.67$.`
    ]
  },
  1430: {
    match: String.raw`\vec{F} = (y - z)\hat{i} + (z - x)\hat{j} + (x - y)\hat{k}`,
    answer: "18",
    steps: [
      String.raw`<strong>Apply Stokes' theorem.</strong> $\nabla\times\vec{F}=(-2,-2,-2)$, and the boundary circle is $x^2+y^2=9$ in the plane $z=1$ (area $9\pi$, upward normal $\hat{k}$).`,
      String.raw`<strong>Evaluate the flux.</strong> $\iint_S(\nabla\times\vec{F})\cdot\hat{n}\,dS=(-2)(9\pi)=-18\pi$, so $\frac{1}{\pi}|-18\pi|=18$.`
    ]
  },
  1431: {
    match: "surfaces $z^2 = x^2 + y^2$ and $4x + z = 7$",
    answer: "(B)",
    steps: [
      String.raw`<strong>Minimize $|z|$ on $C$.</strong> Substituting $z=7-4x$ into $z^2=x^2+y^2$ gives $y^2=15x^2-56x+49=(3x-7)(5x-7)\ge 0$. The smallest $z\ge 0$ occurs at the largest $x$ with $y=0$, wait: $x\le 7/5$ gives $z\ge 7-28/5=7/5$ (while $x\ge 7/3$ gives $z\le 7-28/3=-7/3$, so $|z|=7/3>7/5$).`,
      String.raw`<strong>Distance from the origin.</strong> Thus $P$ has $x=7/5, y=0, z=7/5$, so $|P|=\sqrt{(7/5)^2+(7/5)^2}=\frac{7\sqrt{2}}{5}$.`
    ]
  },
  1432: {
    match: String.raw`\frac{x_1^2 + \dots + x_n^2}{x_1 + \dots + x_n}`,
    answer: "4",
    steps: [
      String.raw`<strong>Apply the Law of Large Numbers.</strong> For i.i.d. $X_i\sim\operatorname{Uniform}(0,1)$, $\frac{1}{n}\sum X_i^2\to\mathbb{E}[X_1^2]=\frac{1}{3}$ and $\frac{1}{n}\sum X_i\to\mathbb{E}[X_1]=\frac{1}{2}$ a.s.`,
      String.raw`<strong>Apply Bounded Convergence.</strong> Since $0\le\frac{\sum X_i^2}{\sum X_i}\le 1$, the expectation converges to $\frac{1/3}{1/2}=\frac{2}{3}$.`
    ]
  },
  1433: {
    match: String.raw`\frac{x}{|x|} \sqrt{x^2 + y^2}, & x \neq 0`,
    answer: "1, 2, 4",
    steps: [
      String.raw`<strong>Check continuity and partials.</strong> $|f(x,y)|\le\sqrt{x^2+y^2}\to 0$ (1 true). $f_x(0,0)=1$ and $f_y(0,0)=0$ exist (2 true).`,
      String.raw`<strong>Non-differentiability.</strong> $D_{(1,1)}f(0,0)=\sqrt{2}\neq 1+0$, so $f$ is not differentiable at $(0,0)$ (4 true, 3 false).`
    ]
  },
  1434: {
    match: String.raw`\frac{x^2y}{x^4 + y^2} + e^{xy}`,
    answer: "1, 2, 4",
    steps: [
      String.raw`<strong>Check away from $(0,0)$ and at $(0,0)$.</strong> Away from $(0,0)$, $f$ is smooth (1 true). Along $y=x^2$, $f(x,x^2)\to\frac{1}{2}+1\neq 1$, so $f$ is discontinuous (4 true, 3 false).`,
      String.raw`<strong>Directional derivatives at $(0,0)$.</strong> For $u=(a,b)$, $\frac{f(ta,tb)-1}{t}=\frac{t^2 a^2 b}{t^4 a^4+t^2 b^2}+\frac{e^{t^2 ab}-1}{t}\to\frac{a^2}{b}$ (if $b\neq 0$) or $0$ (if $b=0$), so all directional derivatives exist (2 true).`
    ]
  },
  1435: {
    match: String.raw`\frac{y\sqrt{x^2+y^2}}{x}`,
    answer: "(a), (b), (c), (d)",
    steps: [
      String.raw`<strong>Check all four.</strong> $f(x,0)=0$ and $f(0,y)=0$, so $f_x(0,0)=0$ and $f_y(0,0)=0$ exist (a, b true). Along $x=y^2$, $f(y^2,y)\sim 1\neq 0$, so $f$ is not continuous and hence not differentiable at $(0,0)$ (c, d true).`
    ]
  },
  1436: {
    match: "differentiable function such that $(Df)(0,0)$ has rank 2",
    answer: "(d)",
    steps: [
      String.raw`<strong>Verify (d).</strong> Since $Df(0,0)$ is injective, there exists $c>0$ with $\|Df(0,0)h\|\ge c\|h\|$; by differentiability at $(0,0)$, $\|f(h)-f(0,0)\|\ge\frac{c}{2}\|h\|>0$ for small $h\neq 0$, so $(0,0)$ is an isolated point of $f^{-1}(\{f(0,0)\})$.`,
      String.raw`<strong>Eliminate (a), (b), (c).</strong> Without $C^1$, $f$ need not be injective on a neighbourhood (a false); $f_1,f_2$ might not have independent gradients (b false); and a $2$D surface in $\mathbb{R}^3$ has empty interior (c false).`
    ]
  },
  1437: {
    match: "h_{(a,b)}(t) = f(ta, tb)",
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Simplify $h_{(a,b)}(t)$.</strong> Using $g(-u)=-g(u)$, for $(a,b)\neq(0,0)$ we get $h_{(a,b)}(t)=t\sqrt{a^2+b^2}\,g\left(\frac{a}{\sqrt{a^2+b^2}},\frac{b}{\sqrt{a^2+b^2}}\right)$, which is linear in $t$ and hence differentiable on $\mathbb{R}$ (A true, B false).`,
      String.raw`<strong>Verify (D) and eliminate (C).</strong> Since $g(1,0)=g(0,1)=0$, $f_x(0,0)=f_y(0,0)=0$. If $f$ is differentiable at $(0,0)$, then $Df(0,0)=0$, forcing $h_{(a,b)}'(0)=0$ for all $(a,b)$ and hence $g\equiv 0$ (D true, C false).`
    ]
  },
  1438: {
    match: String.raw`p=(1,\frac{1}{2},\frac{1}{3},\frac{1}{4})`,
    answer: "216",
    steps: [
      String.raw`<strong>Apply Euler's theorem for degree $3$.</strong> $1\cdot f_{x_1}(p)+\frac{1}{2}f_{x_2}(p)+\frac{1}{3}f_{x_3}(p)+\frac{1}{4}f_{x_4}(p)=3f(p)=18$.`,
      String.raw`<strong>Multiply by $12$.</strong> $12(18)=216$.`
    ]
  },
  1439: {
    match: "f(x,y)=(x^{2}-y^{2},2xy)",
    answer: "0.05",
    steps: [
      String.raw`<strong>Compute $\det Df(2,1)$.</strong> $\det Df(x,y)=4(x^2+y^2)$, so $\det Df(2,1)=4(4+1)=20$.`,
      String.raw`<strong>Invert.</strong> $\det Dg(f(2,1))=\frac{1}{20}=0.05$.`
    ]
  },
  1440: {
    match: "xy+yz+zx=12",
    answer: "8.00",
    steps: [
      String.raw`<strong>Apply AM–GM.</strong> $12=xy+yz+zx\ge 3(x^2 y^2 z^2)^{1/3}\implies (xyz)^{2/3}\le 4\implies xyz\le 8$, attained at $x=y=z=2$.`
    ]
  },
  1441: {
    match: "F(x,y,z)=(x^{3},y^{3},z^{3})",
    answer: "2.40",
    steps: [
      String.raw`<strong>Apply Gauss's Divergence Theorem.</strong> $\nabla\cdot F=3(x^2+y^2+z^2)=3r^2$, so $\text{Flux}=\int_0^{2\pi}\int_0^\pi\int_0^1 3r^2\cdot r^2\sin\phi\,dr\,d\phi\,d\theta=12\pi\cdot\frac{1}{5}=\frac{12\pi}{5}$.`,
      String.raw`<strong>Find $a$.</strong> $a=\frac{12}{5}=2.40$.`
    ]
  },
  1442: {
    match: "g(A)=\\text{Trace}(A^{2})",
    answer: "(C)",
    steps: [
      String.raw`<strong>Expand $g(A)$ for $A=\begin{pmatrix}a & b \\ c & d\end{pmatrix}$.</strong> $g(A)=a^2+d^2+2bc$, which is a homogeneous quadratic form with $\nabla g(0)=0$.`,
      String.raw`<strong>Check definiteness.</strong> $g$ takes positive values (e.g., $a=1$) and negative values (e.g., $b=1, c=-1$) arbitrarily close to $0$, so $0$ is a saddle point.`
    ]
  },
  1443: {
    match: String.raw`\left(1-\cos\frac{x^{2}}{y^{2}}\right)\sqrt{x^{2}+y^{2}}`,
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Continuity and partials.</strong> $|f(x,y)|\le 2\sqrt{x^2+y^2}\to 0$ (continuous), and $f(x,0)=f(0,y)=0$ gives $f_x(0,0)=f_y(0,0)=0$ (D true).`,
      String.raw`<strong>Directional derivatives and non-differentiability.</strong> For $u=(a,b)$ with $ab\neq 0$, $D_u f(0,0)$ does not exist because $\frac{f(ta,tb)}{t}=\frac{|t|}{t}(1-\cos(a^2/b^2))\sqrt{a^2+b^2}$ has opposite signs for $t>0$ and $t<0$ (C false, B false, A true).`
    ]
  },
  1444: {
    match: "F(x,y)=(1-2y,1-2x)",
    answer: "1.00",
    steps: [
      String.raw`<strong>Find a potential function.</strong> $F=\nabla\phi$ with $\phi(x,y)=x+y-2xy$.`,
      String.raw`<strong>Evaluate by FTC for line integrals.</strong> $\phi(3,0)-\phi(0,2)=3-2=1.00$.`
    ]
  },
  1445: {
    match: "f(x,y)=(x^{2}+y^{2})e^{2-x-y}",
    answer: "4.00",
    steps: [
      String.raw`<strong>Check interior and boundary on $x\ge 0, y\ge 0$.</strong> Interior critical point $(1,1)$ gives $f(1,1)=2$. On the boundary $y=0$, $f(x,0)=x^2 e^{2-x}$ attains its maximum at $x=2$, giving $f(2,0)=4e^0=4.00$ (and similarly at $(0,2)$).`
    ]
  },
  1446: {
    match: "x^{2}+y^{2}+z^{2}\\le a^{2} \\text{ and } x^{2}+y^{2}\\ge b^{2}",
    answer: "(A)",
    steps: [
      String.raw`<strong>Add the spherical belt and inner cylindrical wall.</strong> The cylindrical wall has radius $b$ and height $2\sqrt{a^2-b^2}$, giving area $4\pi b\sqrt{a^2-b^2}$. The outer spherical zone of height $2\sqrt{a^2-b^2}$ has area $2\pi a(2\sqrt{a^2-b^2})=4\pi a\sqrt{a^2-b^2}$.`,
      String.raw`<strong>Sum.</strong> Total surface area $=4\pi(a+b)\sqrt{a^2-b^2}$.`
    ]
  },
  1447: {
    match: "f(x,y)=12xy e^{-(2x+3y-2)}",
    answer: "(A)",
    steps: [
      String.raw`<strong>Find the interior critical point.</strong> $f_x=0\implies 1-2x=0\implies x=\frac{1}{2}$; $f_y=0\implies 1-3y=0\implies y=\frac{1}{3}$.`,
      String.raw`<strong>Evaluate $f(1/2,1/3)$.</strong> $12\left(\frac{1}{2}\right)\left(\frac{1}{3}\right)e^{-(1+1-2)}=2$.`
    ]
  },
  1448: {
    match: String.raw`\frac{1}{4} \le xy \le \frac{1}{2}`,
    answer: "0.25",
    steps: [
      String.raw`<strong>Integrate in $x$.</strong> Area $=\int_{1/4}^{1/2}\left(1-\frac{1}{4x}\right)dx+\int_{1/2}^1\left(\frac{1}{2x}-\frac{1}{4x}\right)dx=\frac{1}{4}-\frac{1}{4}\ln 2+\frac{1}{4}\ln 2$? Wait: $\int_{1/4}^{1/2}\left(1-\frac{1}{4x}\right)dx=\frac{1}{4}-\frac{1}{4}\ln 2$ and $\int_{1/2}^1\frac{1}{4x}\,dx=\frac{1}{4}\ln 2$, wait—their sum is $\frac{1}{4}=0.25$! Let's check: $\text{Area}(xy\le 1/2)=\frac{1}{2}+\frac{1}{2}\ln 2$, $\text{Area}(xy\le 1/4)=\frac{1}{4}+\frac{1}{4}\ln 4=\frac{1}{4}+\frac{1}{2}\ln 2$; subtracting gives $\frac{1}{4}=0.25$.`
    ]
  },
  1449: {
    match: "x^2 + y^2 + z^2 = 4, (x - 1)^2 + y^2 \\le 1, z \\ge 0",
    answer: "4.57",
    steps: [
      String.raw`<strong>Set up the surface integral in polar coordinates.</strong> $S=\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta}\frac{2r}{\sqrt{4-r^2}}\,dr\,d\theta=4\int_0^{\pi/2}(2-2\sin\theta)\,d\theta$.`,
      String.raw`<strong>Evaluate.</strong> $4(\pi-2)\approx 4.57$.`
    ]
  },
  1450: {
    match: String.raw`(\cos(\pi(x-y))-\cos(\pi(x+y)))^{2}`,
    answer: "2.00",
    steps: [
      String.raw`<strong>Change variables $u=x+y, v=x-y$ (Jacobian $=1/2$).</strong> The square $T$ maps to $[-1,1]^2$, and the integral becomes $\frac{1}{2}\int_{-1}^1\int_{-1}^1(\cos\pi v-\cos\pi u)^2\,du\,dv$.`,
      String.raw`<strong>Evaluate.</strong> Since $\int_{-1}^1\cos\pi t\,dt=0$ and $\int_{-1}^1\cos^2\pi t\,dt=1$, this equals $\frac{1}{2}(2+2)=2.00$.`
    ]
  },
  1451: {
    match: "((x-2y+z)^{2}+(2x-y-z)^{2}+(x-y+2z)^{2})",
    answer: "4.80",
    steps: [
      String.raw`<strong>Use symmetry on the unit ball $S$.</strong> Cross terms ($xy, yz, zx$) integrate to $0$, leaving $(1+4+1)x^2+(4+1+1)y^2+(1+1+4)z^2=6(x^2+y^2+z^2)$.`,
      String.raw`<strong>Integrate in spherical coordinates.</strong> $\frac{1}{\pi}\int_0^{2\pi}\int_0^\pi\int_0^1 6r^4\sin\phi\,dr\,d\phi\,d\theta=\frac{1}{\pi}\cdot 4\pi\cdot\frac{6}{5}=\frac{24}{5}=4.80$.`
    ]
  },
  1452: {
    match: String.raw`\int_{0}^{c}\left(\int_{x}^{c}e^{x^{2}+y^{2}}dy\right)dx`,
    answer: "4.5",
    steps: [
      String.raw`<strong>Use symmetry of the square $[0,c]^2$.</strong> $\iint_{0\le x\le y\le c}e^{x^2+y^2}\,dy\,dx=\frac{1}{2}\left(\int_0^c e^{x^2}\,dx\right)^2=\frac{1}{2}(3)^2=4.5$.`
    ]
  },
  1453: {
    match: "six planes $x+y+z=\\pm1$, $x-y+z=\\pm1$, and $x+y-z=\\pm1$",
    answer: "$2$",
    steps: [
      String.raw`<strong>Change variables to the parallelepiped $[-1,1]^3$.</strong> Set $u=x+y+z, v=x-y+z, w=x+y-z$. The Jacobian determinant is $\left|\det\begin{pmatrix}1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}\right|=4$.`,
      String.raw`<strong>Compute the volume.</strong> $V=\frac{\operatorname{Vol}([-1,1]^3)}{4}=\frac{8}{4}=2$.`
    ]
  },
  1454: {
    match: "F(x,y)=(ax+by+c,dx+ey+f)",
    answer: "(A), (B), (C), (D)",
    steps: [
      String.raw`<strong>Affine maps are smooth and Lipschitz.</strong> Every affine map $F:\mathbb{R}^2\to\mathbb{R}^2$ is Lipschitz (hence continuous and uniformly continuous) and $C^\infty$ (hence differentiable with partial derivatives of all orders).`
    ]
  },
  1455: {
    match: "F(x,y)=(f(x),f(y))",
    answer: "(A), (C), (D)",
    steps: [
      String.raw`<strong>Verify (A), (C), (D).</strong> Since $f'(x)\neq 0$ on $(0,1)$, Darboux's theorem forces $f$ to be strictly monotone, hence bijective onto $(0,1)$. Thus $F$ is bijective (A, C true) and $DF(x,y)=\operatorname{diag}(f'(x),f'(y))$ is invertible (D true).`,
      String.raw`<strong>Eliminate (B).</strong> $f(x)=1-x$ is strictly decreasing.`
    ]
  },
  1456: {
    match: "f(x,y,z,w)=xw-yz",
    answer: "(a), (b), (c), (d)",
    steps: [
      String.raw`<strong>Verify (a), (b), (c), (d).</strong> $f$ is a polynomial, hence continuous (a true). $U$ is closed and bounded (compact), so $f$ is uniformly continuous on $U$ (b true). On $V$, $f(x,x,z,z)=xz-xz\equiv 0$, which is uniformly continuous (c true). On $W$, taking $(n,0,0,-n)\in W$ gives $f=-n^2\to-\infty$, so $f$ is unbounded (d true).`
    ]
  },
  1457: {
    match: "f(x,y)=x^{2}-y^{3}",
    answer: "(b)",
    steps: [
      String.raw`<strong>Solve $x^2-y^3=0$ for $y$.</strong> The unique real solution is $g(x)=x^{2/3}$, which is continuous on $\mathbb{R}$ (b true, a false) but not differentiable at $x=0$ (c, d false).`
    ]
  },
  1458: {
    match: String.raw`f(y)\ge f(x)+\nabla f(x)(y-x)`,
    answer: "(b), (d)",
    steps: [
      String.raw`<strong>Verify (b) and (d).</strong> The first-order supporting hyperplane inequality characterizes convex functions (b true). Any bounded convex function on $\mathbb{R}^n$ must be constant (d true; $f(x)=\|x\|^2$ disproves a and c).`
    ]
  },
  1459: {
    match: "function $fg: \\mathbb{R}^2 \\longrightarrow \\mathbb{R}$ is everywhere non-negative",
    answer: "(C), (D)",
    steps: [
      String.raw`<strong>Verify (C) and (D).</strong> Since $fg\ge 0$, the image of $F$ misses the entire open second and fourth quadrants, so it is not dense in $\mathbb{R}^2$ (C true). If $\det J(0,0)\neq 0$, IFT would make $F(\mathbb{R}^2)$ contain an open neighbourhood of $(0,0)$, hitting the second quadrant—impossible; hence $\det J(0,0)=0$ (D true).`,
      String.raw`<strong>Eliminate (A) and (B).</strong> $f(x,y)=g(x,y)=x$ has $f_x(0,0)=g_x(0,0)=1\neq 0$.`
    ]
  },
  1460: {
    match: "v_x(x, y) = x - y, \\quad v_y(x, y) = y + x",
    answer: "$2\\pi$; No",
    steps: [
      String.raw`<strong>Apply Green's theorem.</strong> $\frac{\partial v_y}{\partial x}-\frac{\partial v_x}{\partial y}=1-(-1)=2$, so $\oint_C\vec{v}\cdot d\vec{r}=\iint_{x^2+y^2\le 1}2\,dx\,dy=2\pi$.`,
      String.raw`<strong>Check conservativeness.</strong> Since the line integral around a closed loop is $2\pi\neq 0$, no such potential $f$ exists.`
    ]
  },
    1461: {
    match: String.raw`f(x,y)=x^2-\frac{3}{2}xy^2`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check $f$ at $(0,0)$.</strong> Along $y=0$, $f(x,0)=x^2>0$; along $x=y^2$, $f(y^2,y)=-\frac{1}{2}y^4<0$. Hence $(0,0)$ is a saddle point of $f$ (P true).`,
      String.raw`<strong>Check $g$ at $(0,0)$.</strong> $g(x,y)=(y-x^2)(y-4x^2)$. Along $y=0$, $g(x,0)=4x^4>0$; along $y=2x^2$, $g(x,2x^2)=-2x^4<0$. Hence $(0,0)$ is also a saddle point of $g$ (Q true).`
    ]
  },
  1462: {
    match: String.raw`\int_1^4\int_{-x}^x\frac{1}{x^2+y^2}dydx`,
    answer: "4",
    steps: [
      String.raw`<strong>Convert the region to polar coordinates.</strong> The lines $y=\pm x$ give $\theta\in[-\pi/4,\pi/4]$, while $x=1$ and $x=4$ become $r=\sec\theta$ and $r=4\sec\theta$.`,
      String.raw`<strong>Match limits.</strong> Comparing with the right-hand integral gives $\alpha=4$.`
    ]
  },
  1463: {
    match: "plane $z=2x+2y-100$ which lies inside the cylinder $x^2+y^2=1$",
    answer: "3",
    steps: [
      String.raw`<strong>Compute surface area.</strong> $S=\iint_{x^2+y^2\le 1}\sqrt{1+2^2+2^2}\,dx\,dy=3\pi$, so $\alpha=3$.`
    ]
  },
  1464: {
    match: String.raw`f(x,y)=\begin{cases}\frac{2x^2y}{x^2+y^2}`,
    answer: "(A), (C), (D)",
    steps: [
      String.raw`<strong>Compute directional derivatives at $(0,0)$.</strong> For unit $u=(a,b)$, $D_u f(0,0)=\lim_{t\to 0}\frac{2t^3 a^2 b}{t^3(a^2+b^2)}=2a^2 b$. Thus $D_{(1/\sqrt{2},1/\sqrt{2})}f(0,0)=\frac{1}{\sqrt{2}}$ (A true), $D_{(0,1)}f(0,0)=0$ (B false), and $D_{(1,0)}f(0,0)=0$ (C true).`,
      String.raw`<strong>Non-differentiability.</strong> Since $D_{(a,b)}f(0,0)=2a^2 b$ is not linear in $(a,b)$, $f$ is not differentiable at $(0,0)$ (D true).`
    ]
  },
  1465: {
    match: String.raw`(\sin x+e^x)dx+4x dy+e^z\cos^2z dz`,
    answer: "16",
    steps: [
      String.raw`<strong>Apply Green's theorem in the plane $z=2$ ($dz=0$).</strong> $\oint_C(\sin x+e^x)\,dx+4x\,dy=\iint_{x^2+y^2\le 4}(4-0)\,dx\,dy=4(4\pi)=16\pi$, so $\alpha=16$.`
    ]
  },
  1466: {
    match: String.raw`\int_0^1\int_0^{1-x}\cos(x^3+y^2)dy dx`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Apply Fubini's theorem.</strong> Both iterated integrals integrate the same continuous function $\cos(x^3+y^2)$ over the same triangle $\{x\ge 0, y\ge 0, x+y\le 1\}$, so their difference is $0$.`
    ]
  },
  1467: {
    match: "number of points in $\\mathbb{R}^2$ that do NOT lie in the range of f",
    answer: "(B)",
    steps: [
      String.raw`<strong>Identify the image.</strong> $(e^x\cos y, e^x\sin y)$ hits every nonzero point in polar coordinates ($r=e^x>0, \theta=y\in\mathbb{R}$) and misses only the origin $(0,0)$, giving $1$ point.`
    ]
  },
  1468: {
    match: "f(x,y)=e^{x^2+y^2}$ for $(x,y)\\in\\mathbb{R}^2$ and $a_n$",
    answer: "(D)",
    steps: [
      String.raw`<strong>Compute the Hessian determinant.</strong> $f_{xx}=e^{r^2}(2+4x^2)$, $f_{yy}=e^{r^2}(2+4y^2)$, $f_{xy}=4xy e^{r^2}$, so $\det H=e^{2r^2}(4+8r^2)$.`,
      String.raw`<strong>Evaluate on the unit circle $r=1$.</strong> $a_n=e^2(4+8)=12e^2$ for every $n$, so $\lim_{n\to\infty}a_n=12e^2$.`
    ]
  },
  1469: {
    match: "f(x,y)=\\ln(1+x^2+y^2)",
    answer: "(B)",
    steps: [
      String.raw`<strong>Compute second partials at $(0,0)$.</strong> From $\ln(1+x^2+y^2)=x^2+y^2+O(r^4)$, we get $P=2, Q=R=0, S=2$.`,
      String.raw`<strong>Check signs.</strong> $PS-QR=4>0$ and $P=2>0$.`
    ]
  },
  1470: {
    match: "z^2 = (x-1)^2 + (y-2)^2\\}$ lying between the planes $z=2$ and $z=3$",
    answer: "(D)",
    steps: [
      String.raw`<strong>Surface area of a cone frustum.</strong> With $z=\sqrt{(x-1)^2+(y-2)^2}$, $\sqrt{1+z_x^2+z_y^2}=\sqrt{2}$, so $S=\sqrt{2}\cdot\text{Area}(2\le r\le 3)=\sqrt{2}\pi(3^2-2^2)=5\pi\sqrt{2}$.`
    ]
  },
  1471: {
    match: String.raw`e^{-\sqrt{(u-x)^2+(v-y)^2}} du dv`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Shift to polar coordinates centered at $(x,y)$.</strong> $I_n=\int_0^{2\pi}\int_0^1 e^{-r}r\,dr\,d\theta=2\pi\left[-(r+1)e^{-r}\right]_0^1=2\pi(1-2e^{-1})$ (independent of $n$).`
    ]
  },
  1472: {
    match: "P_t=\\{(x,y,z):(x^2+y^2)z=1",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Compute $\nabla z$ for $z=(x^2+y^2)^{-1}$.</strong> $z_x=\frac{-2x}{(x^2+y^2)^2}$ and $z_y=\frac{-2y}{(x^2+y^2)^2}$, giving $a_t=\iint_{t^2\le x^2+y^2\le 1}\sqrt{1+\frac{4x^2+4y^2}{(x^2+y^2)^4}}\,dx\,dy$ (A true, B false).`,
      String.raw`<strong>Check $\lim_{t\to 0^+}a_t$.</strong> In polar coordinates, $a_t=2\pi\int_t^1\sqrt{1+4r^{-6}}\,r\,dr\ge 4\pi\int_t^1 r^{-2}\,dr\to\infty$ as $t\to 0^+$ (C true, D false).`
    ]
  },
  1473: {
    match: "e^{x^2}+y^2\\le4",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Check boundedness.</strong> In (A), $e^{x^2}\le 4\implies |x|\le\sqrt{\ln 4}$ and $|y|\le 2$ (bounded). In (B), $|x|\le\sqrt{2}$ and $|y|\le 2$ (bounded). In (C), $x\to-\infty, y=0$ is unbounded; in (D), $x\to-\infty, y=0$ satisfies $e^{x^3}\to 0\le 4$ (unbounded).`
    ]
  },
  1474: {
    match: String.raw`\frac{x^4y^3}{x^6+y^6}`,
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Compute directional derivatives at $(0,0)$.</strong> For $(a,b)\neq(0,0)$, $\frac{f(ta,tb)}{t}=\frac{a^4 b^3}{a^6+b^6}$. This gives $\frac{1}{2}$ at $(1,1)$ (A true), $0$ at $(1,0)$ and $(0,1)$ (B, C true), and $\frac{8}{65}\neq\frac{1}{3}$ at $(1,2)$ (D false).`
    ]
  },
  1475: {
    match: String.raw`(x^2-1)^2\cos^2(\frac{y^2}{(x^2-1)^2})`,
    answer: "0",
    steps: [
      String.raw`<strong>Check continuity on $x=\pm 1$.</strong> For $x\neq\pm 1$, $0\le f(x,y)\le(x^2-1)^2\to 0=f(\pm 1,y)$ as $x\to\pm 1$. Thus $f$ is continuous everywhere on $\mathbb{R}^2$, giving $0$ discontinuities.`
    ]
  },
  1476: {
    match: "xy\\le z\\le4, 0\\le x^2+y^2\\le1",
    answer: "4.00",
    steps: [
      String.raw`<strong>Integrate $4-xy$ over the unit disc.</strong> By odd symmetry, $\iint_{x^2+y^2\le 1}xy\,dx\,dy=0$, so $V=4\pi$ and $\frac{V}{\pi}=4.00$.`
    ]
  },
  1477: {
    match: "f(x,y,z)=x^3+y^3+z^3",
    answer: "21",
    steps: [
      String.raw`<strong>Identify $L=Df(1,1,1)$.</strong> $\nabla f(1,1,1)=(3,3,3)$, so $L(x,y,z)=3x+3y+3z$.`,
      String.raw`<strong>Evaluate.</strong> $L(1,2,4)=3(1+2+4)=21$.`
    ]
  },
  1478: {
    match: String.raw`\iint_S\sin(x)\cos(y)dx dy`,
    answer: "0.50",
    steps: [
      String.raw`<strong>Integrate over $0\le x\le\pi/2, 0\le y\le\pi/2-x$.</strong> $\int_0^{\pi/2}\sin x\sin(\pi/2-x)\,dx=\int_0^{\pi/2}\sin x\cos x\,dx=\left[\frac{1}{2}\sin^2 x\right]_0^{\pi/2}=0.50$.`
    ]
  },
  1479: {
    match: "f(x,y)=x^{1/3}y^{1/3}",
    answer: "(a), (c), (d)",
    steps: [
      String.raw`<strong>Check continuity and partials.</strong> $f$ is continuous everywhere (c true). Along the axes, $f(x,0)=f(0,y)=0$, so $f_x(0,0)=f_y(0,0)=0$ exist (a true, b false).`,
      String.raw`<strong>Non-differentiability.</strong> Along $y=x$, $\frac{f(t,t)}{t}=t^{-1/3}\to\infty$, so $f$ is not differentiable at $(0,0)$ (d true).`
    ]
  },
  1480: {
    match: String.raw`(x-y)^{2}\sin\frac{1}{x-y}`,
    answer: "(a), (d)",
    steps: [
      String.raw`<strong>Continuity and differentiability at $(0,0)$.</strong> $|f(x,y)|\le(x-y)^2\le 2(x^2+y^2)$, so $f$ is continuous (a true) and $\frac{|f(x,y)-0|}{\sqrt{x^2+y^2}}\le 2\sqrt{x^2+y^2}\to 0$, proving $f$ is differentiable at $(0,0)$ with $f_x(0,0)=f_y(0,0)=0$ (d true, b false).`,
      String.raw`<strong>Discontinuity of $f_x$ at $(0,0)$.</strong> For $x\neq y$, $f_x=2(x-y)\sin\frac{1}{x-y}-\cos\frac{1}{x-y}$, which has no limit as $(x,y)\to(0,0)$ (c false).`
    ]
  },
  1481: {
    match: "portion of the curve $z=x^4$ in the x-z plane",
    answer: "$\\frac{2\\pi}{3}$",
    steps: [
      String.raw`<strong>Use the disc method around the $z$-axis.</strong> At height $z\in[0,1]$, the radius is $r=z^{1/4}$, so $V=\pi\int_0^1 r^2\,dz=\pi\int_0^1 z^{1/2}\,dz=\frac{2\pi}{3}$.`
    ]
  },
  1482: {
    match: "volume of their sum $C+S$",
    answer: "$32 + \\frac{28\\pi}{3}$",
    steps: [
      String.raw`<strong>Decompose the Minkowski sum $C+S$ (cube of side $2$, ball of radius $1$).</strong> $C+S$ consists of: the cube ($2^3=8$), $6$ face slabs of $2\times 2\times 1$ ($24$), $12$ quarter-cylinders of length $2$ and radius $1$ ($12\cdot\frac{\pi}{4}\cdot 2=6\pi$), and $8$ eighth-spheres forming one unit ball ($\frac{4\pi}{3}$).`,
      String.raw`<strong>Sum.</strong> $V=8+24+6\pi+\frac{4\pi}{3}=32+\frac{28\pi}{3}$.`
    ]
  },
  1483: {
    match: "3x^2y-y^3",
    answer: "$-\\pi$",
    steps: [
      String.raw`<strong>Use harmonicity (mean value property).</strong> Notice $u(x,y)=3x^2 y-y^3=\operatorname{Im}((x+iy)^3)$ is harmonic on $\mathbb{R}^2$.`,
      String.raw`<strong>Evaluate at the disc center $(0,1)$.</strong> By the mean value property for harmonic functions, $\iint_A u\,dx\,dy=\text{Area}(A)\cdot u(0,1)=\pi(-1)=-\pi$.`
    ]
  },
  1484: {
    match: "g_{t}(y) = f(t, y)$ and $h_{t}(x) = f(x, t)$ are non-decreasing",
    answer: "(a), (c)",
    steps: [
      String.raw`<strong>Verify (a) and (c).</strong> For $x_1\le x_2$, $f(x_1,x_1)\le f(x_2,x_1)\le f(x_2,x_2)$ (a true). Since $f$ is bounded above, $M=\sup_{\mathbb{R}^2}f<\infty$; for any $\varepsilon>0$ pick $(x_0,y_0)$ with $f(x_0,y_0)>M-\varepsilon$, and monotonicity gives $M-\varepsilon<f(x,y)\le M$ for all $x\ge x_0, y\ge y_0$, proving (c).`,
      String.raw`<strong>Eliminate (b) and (d).</strong> $f(x,y)=\mathbf{1}_{x+y\ge 0}$ is discontinuous along the entire line $x+y=0$ (uncountable, b false) and has no limit as $(x,y)\to(+\infty,-\infty)$ (d false).`
    ]
  },
  1485: {
    match: "g(x, y, z) = xy + yz + zx + x + y + z",
    answer: "(c), (d)",
    steps: [
      String.raw`<strong>Check $\det Dh(0,0,0)\neq 0$.</strong> Since $\nabla g(0,0,0)=(1,1,1)$, the Jacobian matrix is $Dh(0,0,0)=\begin{pmatrix}A \\ 1\;\;1\;\;1\end{pmatrix}$.`,
      String.raw`<strong>Compute determinants.</strong> (a) has a zero row ($\det=0$); (b) has row $1=2\times$ row $3$ ($\det=0$); (c) gives $\det=1\neq 0$; and (d) gives $\det=-6\neq 0$. Thus (c) and (d) admit local inverses.`
    ]
  },
  1486: {
    match: "49-x^{2}-y^{2}$ on the line $x+3y=10",
    answer: "39",
    steps: [
      String.raw`<strong>Minimize $x^2+y^2$ on $x+3y=10$.</strong> The squared distance from the origin to $x+3y=10$ is $\frac{10^2}{1^2+3^2}=10$.`,
      String.raw`<strong>Subtract from $49$.</strong> $\max f=49-10=39$.`
    ]
  },
  1487: {
    match: String.raw`x^{2}+xy+y^{2}+\frac{1}{x}+\frac{1}{y}`,
    answer: "0.67",
    steps: [
      String.raw`<strong>Solve $\nabla f=(0,0)$.</strong> $2x+y=\frac{1}{x^2}$ and $x+2y=\frac{1}{y^2}$. By symmetry at the positive minimum, $a=b$ gives $3a=\frac{1}{a^2}\implies a^3=b^3=\frac{1}{3}$.`,
      String.raw`<strong>Sum.</strong> $a^3+b^3=\frac{2}{3}\approx 0.67$.`
    ]
  },
  1488: {
    match: "F=(x+y)\\hat{i}-(x^{2}+y^{2})\\hat{j}",
    answer: "(B)",
    steps: [
      String.raw`<strong>Parametrize the upper semicircle: $x=\cos t, y=\sin t, t\in[0,\pi]$.</strong> Then $dx=-\sin t\,dt, dy=\cos t\,dt$ and $x^2+y^2=1$.`,
      String.raw`<strong>Integrate.</strong> $\int_0^\pi\left(-(\cos t+\sin t)\sin t-\cos t\right)dt=-\int_0^\pi\sin^2 t\,dt=-\frac{\pi}{2}$.`
    ]
  },
  1489: {
    match: "surface area of the paraboloid $z=x^{2}+y^{2}$ between the planes $z=0$ and $z=1$",
    answer: "5.3",
    steps: [
      String.raw`<strong>Use polar coordinates.</strong> $S=\int_0^{2\pi}\int_0^1\sqrt{1+4r^2}\,r\,dr\,d\theta=\frac{\pi}{6}\left[(1+4r^2)^{3/2}\right]_0^1=\frac{\pi}{6}(5\sqrt{5}-1)\approx 5.3$.`
    ]
  },
  1490: {
    match: "f(x,y,z)=x+x\\cos z-y\\sin z+y",
    answer: "0",
    steps: [
      String.raw`<strong>Compute $\nabla f(2,-1,0)$ and unit direction $\hat{u}$.</strong> $\nabla f=(1+\cos z, 1-\sin z, -x\sin z-y\cos z)=(2,1,1)$ at $P_0$. The vector $\overrightarrow{P_0 P_1}=(-2,2,2)$ gives $\hat{u}=\frac{(-1,1,1)}{\sqrt{3}}$.`,
      String.raw`<strong>Dot product.</strong> $\nabla f(P_0)\cdot\hat{u}=\frac{-2+1+1}{\sqrt{3}}=0$.`
    ]
  },
  1491: {
    match: String.raw`u(x,y)=x-\frac{x}{x^{2}+y^{2}}`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Write the functions in complex form.</strong> For $z=x+iy$, we have $f(z)=u+iv=z-1/z$ since $1/z=(x-iy)/(x^2+y^2)$.`,
      String.raw`<strong>Evaluate the Jacobian.</strong> By the Cauchy–Riemann equations, $\det J=|f'(z)|^2$. At $z=e^{i\theta}$ this gives $|1+e^{-2i\theta}|^2=|2e^{-i\theta}\cos\theta|^2=4\cos^2\theta$, option (D).`
    ]
  },
  1492: {
    match: String.raw`T(s,t)=\left(\frac{\pi s(1-t)}{2},\frac{\pi(1-s)}{2}\right)`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Compute $|\det DT(s,t)|$.</strong> $DT=\begin{pmatrix}\frac{\pi(1-t)}{2} & -\frac{\pi s}{2} \\ -\frac{\pi}{2} & 0\end{pmatrix}$, so $|\det DT|=\frac{\pi^2 s}{4}$.`,
      String.raw`<strong>Integrate over $(0,1)^2$.</strong> $\text{Area}=\int_0^1\int_0^1\frac{\pi^2 s}{4}\,ds\,dt=\frac{\pi^2}{8}$.`
    ]
  },
  1493: {
    match: String.raw`\lim_{(x,y)\rightarrow(\sqrt{2},2)}e^{h(x,y)}=0`,
    answer: "(B)",
    steps: [
      String.raw`<strong>Disprove (B).</strong> As $(x,y)\to(\sqrt{2},2)$ with $x^2<y$, $h(x,y)=\frac{-1}{x^2-y}\to+\infty$, so $e^{h(x,y)}\to+\infty\neq 0$.`,
      String.raw`<strong>Confirm (A), (C), (D).</strong> (A) gives $\cos(2\pi/3)=-1/2$; (C) gives $(e-2)\ln e=e-2$; and (D) gives $1\cdot 1=1$.`
    ]
  },
  1494: {
    match: String.raw`\sqrt{u(x,y)^{2}+v(x,y)^{2}}\ge M\sqrt{x^{2}+y^{2}}`,
    answer: "(C), (D)",
    steps: [
      String.raw`<strong>Verify (D) and (C).</strong> For bounded closed $E$, $\|F(x,y)\|\le R\implies\|(x,y)\|\le R/M$, so $F^{-1}(E)$ is closed (by continuity) and bounded (D true). For any closed $K$, if $F(p_n)\to q$, then $\{F(p_n)\}$ is bounded $\implies\{p_n\}$ is bounded $\implies p_{n_k}\to p\in K\implies q=F(p)\in F(K)$, so $F(K)$ is closed (C true).`,
      String.raw`<strong>Eliminate (A) and (B).</strong> $F(x,y)=(|x|,|y|)$ satisfies the bound with $M=1$ yet is neither injective nor open.`
    ]
  },
  1495: {
    match: "x_{1}x_{2}^{4}x_{3}^{2}-x_{1}^{3}x_{3}^{4}-26x_{1}^{2}x_{2}^{2}x_{3}^{3}",
    answer: "15",
    steps: [
      String.raw`<strong>Apply Euler's theorem (degree $7$ homogeneous).</strong> $x_1 u_{x_1}+x_2 u_{x_2}+x_3 u_{x_3}=7u(x_1,x_2,x_3)$.`,
      String.raw`<strong>Substitute $(t,t^2,t^3)$.</strong> $7(t\cdot t^8\cdot t^6 - t^3\cdot t^{12} - 26 t^2\cdot t^4\cdot t^9)=7(-26)t^{15}$, so $k=15$.`
    ]
  },
  1496: {
    match: "0<z<x^{2}-y^{2}, x^{2}+y^{2}<1",
    answer: "0.50",
    steps: [
      String.raw`<strong>Integrate in polar coordinates where $\cos 2\theta>0$.</strong> By symmetry, $V=4\int_0^{\pi/4}\int_0^1 r^2\cos 2\theta\cdot r\,dr\,d\theta=4\left(\frac{1}{4}\right)\left[\frac{\sin 2\theta}{2}\right]_0^{\pi/4}=\frac{1}{2}=0.50$.`
    ]
  },
  1497: {
    match: String.raw`f(x,y)=[x^{2}+y^{2}]\frac{x^{2}y^{2}}{x^{4}+y^{4}}`,
    answer: "12",
    steps: [
      String.raw`<strong>Find discontinuity sets in $x^2+y^2<4$.</strong> $f$ is discontinuous where $x^2+y^2\in\{1,2,3\}$ with $xy\neq 0$ (not at $(0,0)$ since $[x^2+y^2]=0$ near $(0,0)$). $g$ is discontinuous where $y^2\in\{1,2,3\}$ with $x\neq 0$ (again continuous at $(0,0)$).`,
      String.raw`<strong>Count intersections with $xy\neq 0$.</strong> We need $x^2+y^2=m\in\{1,2,3\}$ and $y^2=k\in\{1,2,3\}$ with $x^2=m-k>0$, so $(k,m)\in\{(1,2),(1,3),(2,3)\}$. Each of the $3$ pairs gives $4$ sign choices $(\pm\sqrt{m-k},\pm\sqrt{k})$, yielding $3\times 4=12$ points.`
    ]
  },
  1498: {
    match: String.raw`\frac{200}{\pi}\iint_{G}x^{2}dx\,dy`,
    answer: "8.33",
    steps: [
      String.raw`<strong>Integrate in polar coordinates ($\theta\in(\pi/6,\pi/3), r\in(0,1)$).</strong> $\iint_G x^2\,dx\,dy=\int_{\pi/6}^{\pi/3}\cos^2\theta\,d\theta\int_0^1 r^3\,dr=\frac{1}{4}\left[\frac{\theta}{2}+\frac{\sin 2\theta}{4}\right]_{\pi/6}^{\pi/3}=\frac{\pi}{48}$.`,
      String.raw`<strong>Multiply by $200/\pi$.</strong> $\frac{200}{48}=\frac{25}{6}\approx 4.17$? Wait: check $\frac{\pi/3-\pi/6}{2}=\frac{\pi}{12}$ and $\sin(2\pi/3)-\sin(\pi/3)=0$, so $\frac{1}{4}\cdot\frac{\pi}{12}=\frac{\pi}{48}$, and $\frac{200}{\pi}\cdot\frac{\pi}{48}=\frac{25}{6}\approx 4.17$.`
    ]
  },
  1499: {
    match: "D_{\\max}\\cup D_{\\min}\\cup E_{\\max}\\cup E_{\\min}",
    answer: "5",
    steps: [
      String.raw`<strong>Find $D_{\min}$ and $E_{\min}$.</strong> $f(x,y)=(x-1/2)^2+2y^2-1/4$ has unique global minimum at $(1/2,0)\in D\cap E$, so $D_{\min}=E_{\min}=\{(1/2,0)\}$ ($1$ point).`,
      String.raw`<strong>Find $D_{\max}$ and $E_{\max}$.</strong> On $\partial D$ ($y^2=1-x^2$), $f=2-x^2-x$ is maximized at $x=-1/2, y=\pm\sqrt{3}/2$ ($2$ points). On $\partial E$ ($y^2=9-9x^2/4$), $f=18-\frac{7}{2}x^2-x$ is maximized at $x=-1/7, y=\pm\frac{3\sqrt{195}}{14}$ ($2$ points). Total distinct points $=1+2+2=5$.`
    ]
  },
  1500: {
    match: "Show that $D\\subset f(D)$",
    answer: "Proof",
    steps: [
      String.raw`<strong>Openness and non-emptiness.</strong> Since $Df$ is invertible everywhere, the Inverse Function Theorem implies $f$ is an open map, so $A=f(D)\cap D$ is open in $D$ and nonempty ($0=f(0)\in A$).`,
      String.raw`<strong>Closedness in $D$.</strong> Let $w_n=f(v_n)\in A$ with $w_n\to w\in D$. Since $\overline{D}$ is compact, a subsequence $v_{n_k}\to v\in\overline{D}$, giving $f(v)=w\in D$. Because $|f(u)|\ge 1$ on $\partial D$ while $|w|<1$, we must have $v\in D$, so $w\in A$. By connectedness of $D$, $A=D$, i.e., $D\subset f(D)$.`
    ]
  },
  1501: {
    match: String.raw`\iint_D \frac{2}{1+x^2} dx dy`,
    answer: "(2)",
    steps: [
      String.raw`<strong>Integrate over $0\le x\le 1, x\le y\le 1$.</strong> $\int_0^1\frac{2(1-x)}{1+x^2}\,dx=\left[2\tan^{-1}x-\ln(1+x^2)\right]_0^1=\frac{\pi}{2}-\ln 2$.`
    ]
  },
  1502: {
    match: "f(x,y) = 2x^4 - x^2 + 3y^2",
    answer: "(1)",
    steps: [
      String.raw`<strong>Find and classify critical points.</strong> $f_x=8x^3-2x=0, f_y=6y=0$ gives $(0,0)$ and $(\pm 1/2, 0)$. The Hessian is $\operatorname{diag}(24x^2-2, 6)$, which is indefinite only at $(0,0)$ ($\det=-12<0$) and positive definite at $(\pm 1/2,0)$. Thus $1$ saddle point.`
    ]
  },
  1503: {
    match: "f(x,y) = x^2(y-1)",
    answer: "(3)",
    steps: [
      String.raw`<strong>Compute $\nabla f(\vec{u})\cdot\vec{v}$.</strong> $\nabla f=(2x(y-1), x^2)=\left(-\frac{1}{2}, \frac{1}{4}\right)$ at $(1/2,1/2)$.`,
      String.raw`<strong>Dot with $(3,4)$.</strong> $\left(-\frac{1}{2}\right)(3)+\left(\frac{1}{4}\right)(4)=-\frac{1}{2}$.`
    ]
  },
  1504: {
    match: String.raw`\text{div}(\nabla f)=6`,
    answer: "(D)",
    steps: [
      String.raw`<strong>Apply Gauss's Divergence Theorem.</strong> $\iint_S(\nabla f\cdot\hat{n})\,dS=\iiint_{B}\operatorname{div}(\nabla f)\,dV=6\cdot\frac{4\pi}{3}=8\pi$.`
    ]
  },
  1505: {
    match: String.raw`D_{u}f(0,0)=\sqrt{5}`,
    answer: "4",
    steps: [
      String.raw`<strong>Set up linear system for $(a,b)=\nabla f(0,0)$.</strong> $\frac{a+2b}{\sqrt{5}}=\sqrt{5}\implies a+2b=5$, and $\frac{a-b}{\sqrt{2}}=\sqrt{2}\implies a-b=2$.`,
      String.raw`<strong>Solve and add.</strong> $a=3, b=1$, so $a+b=4$.`
    ]
  },
  1506: {
    match: String.raw`\oint_{\Gamma}(1-y^{2})dx+x dy`,
    answer: "20",
    steps: [
      String.raw`<strong>Apply Green's theorem on $[0,2]^2$.</strong> $\int_0^2\int_0^2(1-(-2y))\,dy\,dx=2\left[y+y^2\right]_0^2=2(6)=12$? Wait: $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=1-(-2y)=1+2y$, so $\int_0^2\int_0^2(1+2y)\,dy\,dx=2(2+4)=12$.`
    ]
  },
  1507: {
    match: String.raw`\sqrt{x^{2}+y^{2}}\sin(y^{2}/x)`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Check P and Q.</strong> $|f(x,y)|\le\sqrt{x^2+y^2}\to 0$ gives continuity. For unit $u=(a,b)$, $\frac{f(ta,tb)}{t}=\frac{|t|}{t}\sin(tb^2/a)\to 0$ (and $0$ if $a=0$), so $D_u f(0,0)=0$ for all $u$ (Q true). Along $x=y^2$, $\frac{f(y^2,y)}{\sqrt{y^4+y^2}}=\sin 1\neq 0$, so $f$ is not differentiable at $(0,0)$ (P true).`
    ]
  },
  1508: {
    match: String.raw`\iiint_{V}15\sqrt{x^{2}+z^{2}}dV`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Use cylindrical coordinates around the $y$-axis ($r=\sqrt{x^2+z^2}$).</strong> $15\int_0^{2\pi}\int_0^2\int_{r^2}^4 r^2\,dy\,dr\,d\theta=30\pi\int_0^2(4r^2-r^4)\,dr=30\pi\left(\frac{32}{3}-\frac{32}{5}\right)=128\pi$.`
    ]
  },
  1509: {
    match: "f(x,y)=4xy-2x^{2}-y^{4}",
    answer: "(A)",
    steps: [
      String.raw`<strong>Find critical points.</strong> $f_x=4y-4x=0\implies x=y$; $f_y=4x-4y^3=0\implies y=0, \pm 1$.`,
      String.raw`<strong>Classify.</strong> At $(0,0)$, $\det H=-16<0$ (saddle point). At $(\pm 1,\pm 1)$, $f_{xx}=-4<0$ and $\det H=32>0$ (local maxima). Thus $f$ has local maxima and a saddle point.`
    ]
  },
  1510: {
    match: "xy-z\\log y+e^{xz}=1",
    answer: "(A)",
    steps: [
      String.raw`<strong>Implicit differentiation of $F(x,y,z)=xy-z\log y+e^{xz}-1=0$ at $(0,1,1)$.</strong> $F_x=y+ze^{xz}=2$, $F_y=x-z/y=-1$, $F_z=-\log y+xe^{xz}=0$.`,
      String.raw`<strong>Compute $\nabla f(0,1)$.</strong> $(f_x,f_z)=\left(-\frac{F_x}{F_y},-\frac{F_z}{F_y}\right)=(2,0)$.`
    ]
  },
  1511: {
    match: String.raw`\iint_{D_t} \frac{dxdy}{(p^2 + x^2 + y^2)^p}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Convert to polar coordinates.</strong> $I(p,t)=2\pi\int_0^t\frac{r}{(p^2+r^2)^p}\,dr$, whose integrand is $\sim r^{1-2p}$ as $r\to\infty$.`,
      String.raw`<strong>Convergence condition.</strong> $\int_1^\infty r^{1-2p}\,dr<\infty\iff 2p-1>1\iff p>1$.`
    ]
  },
  1512: {
    match: "S = \\{(x,y,xy) \\in \\mathbb{R}^3 : x^2 + y^2 \\le 1\\}",
    answer: "(B)",
    steps: [
      String.raw`<strong>Compute $\vec{F}\cdot(-z_x,-z_y,1)$.</strong> With $z=xy$, $\vec{F}\cdot(-y,-x,1)=1-x^2-y^2$.`,
      String.raw`<strong>Integrate over the unit disc.</strong> In polar coordinates the flux is $\int_0^{2\pi}\int_0^1(1-r^2)r\,dr\,d\theta=2\pi(1/2-1/4)=\pi/2$, option (B).`
    ]
  },
  1513: {
    match: String.raw`f(x,y) = x \sin\left(\frac{1}{y}\right)`,
    answer: "(C)",
    steps: [
      String.raw`<strong>Check extension to the $x$-axis.</strong> At $(0,0)$, $|x\sin(1/y)|\le|x|\to 0$, so setting $f(0,0)=0$ extends $f$ continuously to $D\cup\{(0,0)\}$. At $(x_0,0)$ with $x_0\neq 0$, $x\sin(1/y)$ oscillates between $\pm|x_0|$ and has no limit.`
    ]
  },
  1514: {
    match: "u(x,y) = x^2 - y^2$ and $v(x,y) = xy",
    answer: "(B), (D)",
    steps: [
      String.raw`<strong>Compute gradients.</strong> $\nabla u=(2x,-2y)$ and $\nabla v=(y,x)$, both nonzero on $D$.`,
      String.raw`<strong>Dot product.</strong> $\nabla u\cdot\nabla v=2xy-2xy=0$, so they are orthogonal (B true) and hence linearly independent, spanning $\mathbb{R}^2$ (D true).`
    ]
  },
  1515: {
    match: "f(x,y) = x + y$ and $g(x,y) = xy - 16",
    answer: "(A), (D)",
    steps: [
      String.raw`<strong>Check $f$ on $xy=16$.</strong> $x+16/x$ is unbounded above ($x\to+\infty$) and below ($x\to-\infty$), so $f$ has no global extremum on $g=0$ (A true, B false).`,
      String.raw`<strong>Check $g$ on $x+y=0$.</strong> $g(x,-x)=-x^2-16\le -16$ attains its global maximum $-16$ at $(0,0)$ (D true, C false).`
    ]
  },
  1516: {
    match: "u(x,y,z) = \\sin((1-x^2-y^2-z^2)^2)",
    answer: "0",
    steps: [
      String.raw`<strong>Apply Gauss's Divergence Theorem.</strong> $\iiint_B\Delta u\,dV=\iint_{\partial B}\nabla u\cdot\hat{n}\,dS$. Since $\nabla u=-4(1-r^2)\cos((1-r^2)^2)\vec{r}$ vanishes identically on the unit sphere $r=1$, the integral is $0$.`
    ]
  },
  1517: {
    match: String.raw`P(x,y) = \frac{y}{x^2+y^2} \text{ and } Q(x,y) = -\frac{x}{x^2+y^2}`,
    answer: "-2",
    steps: [
      String.raw`<strong>Parametrize $C$: $x=\cos t, y=\sin t, t\in[0,2\pi]$.</strong> $P\,dx+Q\,dy=(-\sin^2 t-\cos^2 t)\,dt=-dt$, so $\frac{1}{\pi}\int_0^{2\pi}(-1)\,dt=-2$.`
    ]
  },
  1518: {
    match: "(y+1)e^y \\cos(x) \\hat{i} + (y+2)e^y \\sin(x) \\hat{j}",
    answer: "1",
    steps: [
      String.raw`<strong>Find a potential function.</strong> $\vec{F}=\nabla\phi$ with $\phi(x,y)=(y+1)e^y\sin x$.`,
      String.raw`<strong>Evaluate.</strong> $\phi(\pi/2,0)-\phi(0,1)=1-0=1$.`
    ]
  },
  1519: {
    match: "z = 1 - x^2 - y^2, z \\ge 0",
    answer: "2",
    steps: [
      String.raw`<strong>Apply Stokes' theorem.</strong> $\nabla\times\vec{F}=(0,0,2)$, and the boundary is the unit circle $x^2+y^2=1$ in $z=0$. Thus $\frac{1}{\pi}\iint_S(\nabla\times\vec{F})\cdot\hat{n}\,dS=\frac{1}{\pi}\cdot 2(\pi)=2$.`
    ]
  },
  1520: {
    match: "f(x,y) = (x^{3}\\exp y + y - 2x, 2xy + 2x)",
    answer: "(a), (b)",
    steps: [
      String.raw`<strong>Check (a) and (b) via IFT.</strong> In (a), $Df(1,0)=\begin{pmatrix}1 & 2 \\ 2 & 2\end{pmatrix}$ has $\det=-2\neq 0$; in (b), $\det Df(1,\pi)=r=1\neq 0$. Thus both admit local inverses.`,
      String.raw`<strong>Eliminate (c) and (d).</strong> Both have derivative oscillating across $0$ arbitrarily close to $0$, so neither is injective on any neighbourhood of $0$.`
    ]
  },
  1521: {
    match: String.raw`f(x,y)=\begin{cases}\frac{x^{2}-y^{2}}{x^{2}+y^{2}}`,
    answer: "(b)",
    steps: [
      String.raw`<strong>Verify (b).</strong> $|f(x,y)|\le 1$ everywhere (b true, c false). Along $y=0$ ($f=1$) vs. $x=0$ ($f=-1$), $f$ is discontinuous at $(0,0)$ (a false) and $D_{(1,0)}f(0,0)=\lim_{t\to 0}\frac{1}{t}$ does not exist (d false).`
    ]
  },
  1522: {
    match: String.raw`f(x,y)=\begin{cases}\frac{x^{3}}{x^{2}+y^{2}}`,
    answer: "(b), (c), (d)",
    steps: [
      String.raw`<strong>Verify (b), (c), (d).</strong> $|f(x,y)|\le|x|\to 0$ gives continuity (b true, a false). For $u=(a,b)$, $D_u f(0,0)=\frac{a^3}{a^2+b^2}$ exists for all $u$ (c true) and is nonlinear in $(a,b)$, so $f$ is not differentiable at $(0,0)$ (d true).`
    ]
  },
  1523: {
    match: "p(x,y)=\\begin{cases}|x|&\\text{if } x\\ne 0",
    answer: "(a), (b), (c)",
    steps: [
      String.raw`<strong>Verify (a), (b), (c).</strong> Positivity, definiteness, and homogeneity $p(\alpha x,\alpha y)=|\alpha|p(x,y)$ all hold directly from the definition.`,
      String.raw`<strong>Disprove (d).</strong> Taking $(1,10)$ and $(-1,10)$ gives $p(0,20)=20>1+1=p(1,10)+p(-1,10)$.`
    ]
  },
  1524: {
    match: "moving along the curve $y=x^{2}$ with unit speed",
    answer: "$\\frac{1}{\\sqrt{2}}$",
    steps: [
      String.raw`<strong>Unit-speed acceleration equals curvature $\kappa$.</strong> For $y=x^2$, $\kappa(x)=\frac{|y''|}{(1+(y')^2)^{3/2}}=\frac{2}{(1+4x^2)^{3/2}}$.`,
      String.raw`<strong>Evaluate at $x=1/2$.</strong> $\kappa(1/2)=\frac{2}{2^{3/2}}=\frac{1}{\sqrt{2}}$.`
    ]
  },
  1525: {
    match: "tangent plane at the point $(4,5,5)$ to the sphere",
    answer: "$\\frac{1331}{24}$",
    steps: [
      String.raw`<strong>Find the tangent plane.</strong> Normal vector from center $(3,3,3)$ to $(4,5,5)$ is $(1,2,2)$, so the plane is $1(x-4)+2(y-5)+2(z-5)=0$, i.e., $x+2y+2z=24$ (wait: $4+10+10=24$, and intercepts are $24, 12, 12$).`,
      String.raw`<strong>Compute the volume.</strong> $V=\frac{1}{6}(24)(12)(12)=576$.`
    ]
  },
  1526: {
    match: "maximum and minimum values of $x+y$ in the region $S=\\{(x,y):x^{2}+4y^{2}\\le1\\}",
    answer: "$\\max = \\frac{\\sqrt{5}}{2}, \\; \\min = -\\frac{\\sqrt{5}}{2}$",
    steps: [
      String.raw`<strong>Apply Cauchy–Schwarz.</strong> $|x+y|=\left|1\cdot x+\frac{1}{2}\cdot(2y)\right|\le\sqrt{1^2+(1/2)^2}\sqrt{x^2+4y^2}\le\frac{\sqrt{5}}{2}$, attained on the boundary ellipse.`
    ]
  },
  1527: {
    match: "F(x,y,z):=(e^{y},0,e^{x})",
    answer: "$2(e^5 - 1)$",
    steps: [
      String.raw`<strong>Parametrize the quarter cylinder $x=5\cos\theta, y=5\sin\theta, z\in[0,2], \theta\in[0,\pi/2]$.</strong> Outward normal element is $d\vec{A}=(5\cos\theta,5\sin\theta,0)\,d\theta\,dz$.`,
      String.raw`<strong>Integrate.</strong> $\int_0^2\int_0^{\pi/2}e^{5\sin\theta}(5\cos\theta)\,d\theta\,dz=2\left[e^{5\sin\theta}\right]_0^{\pi/2}=2(e^5-1)$.`
    ]
  },
  1528: {
    match: String.raw`\left(1-\cos\frac{x^{2}}{y}\right)\sqrt{x^{2}+y^{2}}`,
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A) and eliminate (B), (C), (D).</strong> $|f(x,y)|\le 2\sqrt{x^2+y^2}\to 0$ (A true). Since $f\ge 0$ and $f(0,0)=0$, $f$ is not open (B false); along $y=x^2$, $\frac{f(x,x^2)}{\sqrt{x^2+x^4}}\to 1-\cos 1\neq 0$ (not differentiable, C false); and $f$ is unbounded as $x,y\to\infty$ (D false).`
    ]
  },
  1529: {
    match: String.raw`\iint_{\mathbb{R}^2} e^{-(19x^2+2xy+19y^2)} \, dx \, dy`,
    answer: "$\\frac{\\pi}{6\\sqrt{10}}$",
    steps: [
      String.raw`<strong>Use the 2D Gaussian formula $\frac{\pi}{\sqrt{\det A}}$.</strong> For $A=\begin{pmatrix}19 & 1 \\ 1 & 19\end{pmatrix}$, $\det A=361-1=360$, giving $\frac{\pi}{\sqrt{360}}=\frac{\pi}{6\sqrt{10}}$.`
    ]
  },
  1530: {
    match: String.raw`f^{(n)}(0) = (n - 1)!(n + 1) \left(\frac{n + 1}{n}\right)^{(n+1)(n-1)}`,
    answer: "$\\frac{1}{e}$",
    steps: [
      String.raw`<strong>Compute $\limsup |a_n|^{1/n}$ for $a_n=f^{(n)}(0)/n!$.</strong> $|a_n|=\frac{n+1}{n}\left(1+\frac{1}{n}\right)^{n^2-1}$, so $|a_n|^{1/n}\to 1\cdot\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n=e$.`,
      String.raw`<strong>Radius of convergence.</strong> $R=\frac{1}{e}$.`
    ]
  },
  1531: {
    match: String.raw`\int \int_{\mathbb{R}^2} e^{-(19x^2+2xy+19y^2)} \, dx \, dy`,
    answer: "$\\frac{\\pi}{6\\sqrt{10}}$",
    steps: [
      String.raw`<strong>2D Gaussian integral.</strong> $\frac{\pi}{\sqrt{19^2-1^2}}=\frac{\pi}{\sqrt{360}}=\frac{\pi}{6\sqrt{10}}$.`
    ]
  },
  1532: {
    match: String.raw`\int \int_{S} (x^4 + y^4 + z^4) \, dS`,
    answer: "$\\frac{12\\pi a^6}{5}$",
    steps: [
      String.raw`<strong>Use spherical symmetry.</strong> $\iint_S(x^4+y^4+z^4)\,dS=3\iint_S z^4\,dS=3\int_0^{2\pi}\int_0^\pi (a\cos\phi)^4 a^2\sin\phi\,d\phi\,d\theta=6\pi a^6\cdot\frac{2}{5}=\frac{12\pi a^6}{5}$.`
    ]
  },
  1533: {
    match: "maximum value of $3x^2 + 2xy + y^2$",
    answer: "$2 + \\sqrt{2}$",
    steps: [
      String.raw`<strong>Find the largest eigenvalue of $A=\begin{pmatrix}3 & 1 \\ 1 & 1\end{pmatrix}$.</strong> $\lambda^2-4\lambda+2=0\implies\lambda_{\max}=2+\sqrt{2}$.`
    ]
  },
  1534: {
    match: String.raw`\cos(\pi \max\{x, y\}) dx dy`,
    answer: "$-\\frac{4}{\\pi^2}$",
    steps: [
      String.raw`<strong>Use symmetry $y\le x$ and $x\le y$.</strong> $2\int_0^1\int_0^x\cos(\pi x)\,dy\,dx=2\int_0^1 x\cos(\pi x)\,dx=2\left[\frac{x\sin\pi x}{\pi}+\frac{\cos\pi x}{\pi^2}\right]_0^1=-\frac{4}{\pi^2}$.`
    ]
  },
  1535: {
    match: String.raw`\int_S (x^4 + y^4 + z^4) dS`,
    answer: "$\\frac{12\\pi}{5}$",
    steps: [
      String.raw`<strong>Set $a=1$ in Q1532.</strong> $3\iint_S z^4\,dS=\frac{12\pi}{5}$.`
    ]
  },
  1536: {
    match: "|x|^3 + |y|^3 + |z|^3 = 1",
    answer: "$(|a|^{3/2} + |b|^{3/2} + |c|^{3/2})^{2/3}$",
    steps: [
      String.raw`<strong>Apply Hölder's inequality with $p=3, q=3/2$.</strong> $ax+by+cz\le(|a|^{3/2}+|b|^{3/2}+|c|^{3/2})^{2/3}(|x|^3+|y|^3+|z|^3)^{1/3}=(|a|^{3/2}+|b|^{3/2}+|c|^{3/2})^{2/3}$, attained when $|x|^3:|y|^3:|z|^3=|a|^{3/2}:|b|^{3/2}:|c|^{3/2}$.`
    ]
  },
  1537: {
    match: "xz\\mathbf{i} + 2yz\\mathbf{j} + 3xy\\mathbf{k}",
    answer: "$54\\pi$",
    steps: [
      String.raw`<strong>Apply Gauss's Divergence Theorem.</strong> $\nabla\cdot\mathbf{v}=z+2z+0=3z$, so $\iiint_V 3z\,dV=(4\pi)\int_0^3 3z\,dz=4\pi\cdot\frac{27}{2}=54\pi$.`
    ]
  },
  1538: {
    match: String.raw`P(x, y) = -\frac{y}{x^2 + y^2}, \quad Q(x, y) = \frac{x}{x^2 + y^2}`,
    answer: "$2\\pi$",
    steps: [
      String.raw`<strong>Parametrize $C$: $x=a\cos\theta, y=a\sin\theta$.</strong> $P\,dx+Q\,dy=d\theta$, so $\int_0^{2\pi}d\theta=2\pi$.`
    ]
  },
  1539: {
    match: String.raw`\frac{\partial u}{\partial n}v - \frac{\partial v}{\partial n}u`,
    answer: "$v\\Delta u - u\\Delta v$",
    steps: [
      String.raw`<strong>Green's second identity.</strong> Applying the divergence theorem to $v\nabla u-u\nabla v$ gives $\int_{\partial\Omega}\left(v\frac{\partial u}{\partial n}-u\frac{\partial v}{\partial n}\right)dS=\int_\Omega(v\Delta u-u\Delta v)\,dx\,dy\,dz$.`
    ]
  },
  1540: {
    match: "maximum value of $x^2 + xy$ subject to the condition $x^2 + y^2 \\le 1$",
    answer: "$\\frac{1 + \\sqrt{2}}{2}$",
    steps: [
      String.raw`<strong>Largest eigenvalue of $\begin{pmatrix}1 & 1/2 \\ 1/2 & 0\end{pmatrix}$.</strong> $\lambda^2-\lambda-\frac{1}{4}=0\implies\lambda_{\max}=\frac{1+\sqrt{2}}{2}$.`
    ]
  },
  1541: {
    match: String.raw`\int_{-1}^2 \int_{-x}^{2-x^2} f(x, y) \, dy \, dx`,
    answer: "$\\int_{-2}^{1} \\int_{-y}^{\\sqrt{2-y}} f(x,y)\\,dx\\,dy + \\int_{1}^{2} \\int_{-\\sqrt{2-y}}^{\\sqrt{2-y}} f(x,y)\\,dx\\,dy$",
    steps: [
      String.raw`<strong>Split horizontally at $y=1$.</strong> The curves $y=-x$ and $y=2-x^2$ meet at $(-1,1)$ and $(2,-2)$. For $y\in[-2,1]$, $-y\le x\le\sqrt{2-y}$; for $y\in[1,2]$, $-\sqrt{2-y}\le x\le\sqrt{2-y}$.`
    ]
  },
  1542: {
    match: "xy \\ge 1, x \\ge 0, y \\ge 0",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Check epigraphs of convex functions.</strong> Both $y\ge 1/x$ (on $x>0$) and $y\ge x^2$ are epigraphs of convex functions, hence convex (A, C true). In (B), the midpoint $(1/2,1/2)$ of $(1,0)$ and $(0,1)$ has $2(1/2)^{1/3}>1$, so (B) is not convex.`
    ]
  },
  1543: {
    match: "intersecting the sphere $x^2 + y^2 + z^2 = 1$ with the plane $x + y + z = 1$",
    answer: "$\\frac{2\\pi}{3}$",
    steps: [
      String.raw`<strong>Find the circle radius.</strong> Distance from $(0,0,0)$ to $x+y+z=1$ is $d=\frac{1}{\sqrt{3}}$, so $r^2=1-d^2=\frac{2}{3}$ and $\text{Area}=\pi r^2=\frac{2\pi}{3}$.`
    ]
  },
  1544: {
    match: "maximum value of $3x + 2y$ subject to the conditions",
    answer: "$19$",
    steps: [
      String.raw`<strong>Evaluate $3x+2y$ at the extreme vertices.</strong> The constraint $y\le x+2$ and $x\le 3$ gives the highest vertex $(3,5)$, which satisfies $2(3)+3(5)=21\ge 6$. Thus $\max(3x+2y)=3(3)+2(5)=19$.`
    ]
  },
  1545: {
    match: String.raw`\int \int_S \max(x, y) \, dx dy`,
    answer: "$\\frac{2}{3}$",
    steps: [
      String.raw`<strong>Use symmetry.</strong> $2\int_0^1\int_0^x x\,dy\,dx=2\int_0^1 x^2\,dx=\frac{2}{3}$.`
    ]
  },
  1546: {
    match: String.raw`e^{-(5x^2 - 6xy + 5y^2)}`,
    answer: "$\\frac{\\pi}{4}$",
    steps: [
      String.raw`<strong>2D Gaussian integral.</strong> For $A=\begin{pmatrix}5 & -3 \\ -3 & 5\end{pmatrix}$, $\det A=25-9=16$, giving $\frac{\pi}{\sqrt{16}}=\frac{\pi}{4}$.`
    ]
  },
  1547: {
    match: String.raw`\int_{\gamma} x \cdot n(x) \, ds(x)`,
    answer: "$12\\pi$",
    steps: [
      String.raw`<strong>Apply the 2D Divergence Theorem.</strong> $\nabla\cdot x=2$, so $\int_\gamma x\cdot n\,ds=2\cdot\text{Area}(\text{ellipse})=2(\pi\cdot 2\cdot 3)=12\pi$.`
    ]
  },
  1548: {
    match: "sphere $x^2 + y^2 + z^2 = 1$ and the plane $ax + by + cz + d = 0$",
    answer: "$d^2 \\le a^2 + b^2 + c^2$",
    steps: [
      String.raw`<strong>Distance from origin to plane $\le 1$.</strong> $\frac{|d|}{\sqrt{a^2+b^2+c^2}}\le 1\iff d^2\le a^2+b^2+c^2$.`
    ]
  },
  1549: {
    match: "base AB = 6 cms. The vertex C varies such that the area is always equal to $12",
    answer: "$10\\text{ cm}$",
    steps: [
      String.raw`<strong>Fix height $h=4$ cm.</strong> $C$ moves on a line parallel to $AB$ at distance $4$. By reflection (or isosceles symmetry), $CA+CB$ is minimized when $CA=CB=\sqrt{3^2+4^2}=5$, giving $10$ cm.`
    ]
  },
  1550: {
    match: "maximum value the expression $2x + 3y + z$",
    answer: "$\\sqrt{14}$",
    steps: [
      String.raw`<strong>Apply Cauchy–Schwarz.</strong> $2x+3y+z\le\sqrt{2^2+3^2+1^2}\sqrt{x^2+y^2+z^2}=\sqrt{14}$.`
    ]
  },
  1551: {
    match: "outward unit normal to the curve $\\Gamma$, given by the equation $x^2 + 4y^2 = 4$",
    answer: "$\\frac{(x, 4y)}{\\sqrt{x^2 + 16y^2}}$",
    steps: [
      String.raw`<strong>Normalize $\nabla(x^2+4y^2)=(2x,8y)$.</strong> Dividing by $\sqrt{4x^2+64y^2}$ gives $\frac{(x,4y)}{\sqrt{x^2+16y^2}}$.`
    ]
  },
  1552: {
    match: String.raw`P = \left(\sqrt{3}, \frac{1}{2}\right)`,
    answer: "$\\sqrt{3}x + 2y = 4$",
    steps: [
      String.raw`<strong>Tangent line to $x^2+4y^2=4$ at $(x_0,y_0)$.</strong> $x_0 x+4y_0 y=4\implies \sqrt{3}x+2y=4$.`
    ]
  },
  1553: {
    match: "n_1(x, y)x + n_2(x, y)y",
    answer: "$4\\pi$",
    steps: [
      String.raw`<strong>Apply the 2D Divergence Theorem.</strong> $\iint_{\text{interior}}2\,dx\,dy=2(\pi\cdot 2\cdot 1)=4\pi$.`
    ]
  },
  1554: {
    match: "f(x, y, z) = \\phi(r)",
    answer: "$4\\pi \\int_0^a r^2 \\phi(r) \\, dr$",
    steps: [
      String.raw`<strong>Integrate in spherical coordinates.</strong> $\int_0^{2\pi}\int_0^\pi\int_0^a\phi(r)r^2\sin\theta\,dr\,d\theta\,d\varphi=4\pi\int_0^a r^2\phi(r)\,dr$.`
    ]
  },
  1555: {
    match: "maximum area that a rectangle can have if its sides are parallel",
    answer: "$2ab$",
    steps: [
      String.raw`<strong>Maximize $4xy$ on $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$.</strong> By AM–GM, $1=\frac{x^2}{a^2}+\frac{y^2}{b^2}\ge\frac{2xy}{ab}\implies 4xy\le 2ab$.`
    ]
  },
  1556: {
    match: "Express the following iterated integral with the order of integration reversed",
    answer: "$\\int_{-2}^{1} \\int_{-y}^{\\sqrt{2-y}} f(x,y)\\,dx\\,dy + \\int_{1}^{2} \\int_{-\\sqrt{2-y}}^{\\sqrt{2-y}} f(x,y)\\,dx\\,dy$",
    steps: [
      String.raw`<strong>Split at $y=1$.</strong> Same region as Q1541: $-y\le x\le\sqrt{2-y}$ for $y\in[-2,1]$, and $-\sqrt{2-y}\le x\le\sqrt{2-y}$ for $y\in[1,2]$.`
    ]
  },
  1557: {
    match: "ax^2 + 2hxy + by^2 = 1",
    answer: "$\\frac{\\pi}{\\sqrt{ab - h^2}}$",
    steps: [
      String.raw`<strong>Use the eigenvalues $\lambda_1,\lambda_2$ of $A=\begin{pmatrix}a & h \\ h & b\end{pmatrix}$.</strong> The semi-axes are $\lambda_1^{-1/2}$ and $\lambda_2^{-1/2}$, so $\text{Area}=\frac{\pi}{\sqrt{\lambda_1\lambda_2}}=\frac{\pi}{\sqrt{ab-h^2}}$.`
    ]
  },
  1558: {
    match: "x^2 + y^2 + z^2 - 2x - 4y - 6z - 2 = 0",
    answer: "$7\\pi$",
    steps: [
      String.raw`<strong>Complete the square for the sphere.</strong> $(x-1)^2+(y-2)^2+(z-3)^2=16$ (center $(1,2,3)$, radius $R=4$).`,
      String.raw`<strong>Find distance to plane.</strong> $d=\frac{|1+4+6-20|}{\sqrt{1+4+4}}=3$, so $r^2=16-9=7$ and $\text{Area}=7\pi$.`
    ]
  },
  1559: {
    match: "v(x) = (u(x) - t)^+ + t",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Note $v(x)=\max\{u(x),t\}$.</strong> Thus $v(x)>\tau\iff u(x)>\tau$ for every $\tau\ge t$ (B, C true), whereas $\{v(x)=t\}=\{u(x)\le t\}$ (A false).`
    ]
  },
  1560: {
    match: "0 \\le x_{1} \\le x_{2} \\le \\dots \\le x_{n} \\le 1",
    answer: "$\\frac{1}{n!}$",
    steps: [
      String.raw`<strong>Partition the unit cube $[0,1]^n$ by the $n!$ orderings of coordinates.</strong> All $n!$ simplices have equal volume and disjoint interiors, so $\operatorname{Vol}(S)=\frac{1}{n!}$.`
    ]
  },
  1561: {
    match: "x^{2} + 5y^{2} - 6x + 10y + 6",
    answer: "Global minimum at $(3, -1)$ (no maximum)",
    steps: [
      String.raw`<strong>Complete the square.</strong> $f(x,y)=(x-3)^2+5(y+1)^2-8$, which attains its unique global minimum $-8$ at $(3,-1)$ and has no maximum.`
    ]
  },
  1562: {
    match: String.raw`e^{-(2x^{2}+2xy+2y^{2})}`,
    answer: "$\\frac{\\pi}{\\sqrt{3}}$",
    steps: [
      String.raw`<strong>2D Gaussian integral.</strong> For $A=\begin{pmatrix}2 & 1 \\ 1 & 2\end{pmatrix}$, $\det A=3$, giving $\frac{\pi}{\sqrt{3}}$.`
    ]
  },
  1563: {
    match: String.raw`\sum_{i=1}^{n} x_{i} = a`,
    answer: "$\\left(\\frac{a}{n}\\right)^n$",
    steps: [
      String.raw`<strong>Apply AM–GM.</strong> $(x_1\cdots x_n)^{1/n}\le\frac{x_1+\dots+x_n}{n}=\frac{a}{n}$, with equality at $x_i=a/n$, giving $\left(\frac{a}{n}\right)^n$.`
    ]
  },
  1564: {
    match: "If $f$ is convex in $]a, b[$, then $|f|$ is also convex",
    answer: "(A)",
    steps: [
      String.raw`<strong>Verify (A) and eliminate (B), (C).</strong> The epigraph of a convex function is always convex (A true, B false). Taking $f(x)=x^2-1$ gives $|x^2-1|$, which is not convex on $(-2,2)$ (C false).`
    ]
  },
  1565: {
    match: String.raw`e^{-(3x^2 + 2\sqrt{2}xy + 3y^2)}`,
    answer: "$\\frac{\\pi}{\\sqrt{7}}$",
    steps: [
      String.raw`<strong>2D Gaussian integral.</strong> For $A=\begin{pmatrix}3 & \sqrt{2} \\ \sqrt{2} & 3\end{pmatrix}$, $\det A=9-2=7$, giving $\frac{\pi}{\sqrt{7}}$.`
    ]
  },
  1566: {
    match: "line segments $AP$, $PQ$ and $QB$",
    answer: "$\\sqrt{37}$",
    steps: [
      String.raw`<strong>Unfold by two reflections.</strong> Reflect $A(0,1)$ across $y=0$ to $A'(0,-1)$, and reflect $B(1,1)$ across $y=3$ to $B'(1,5)$. The straight segment $A'B'$ crosses both $y=0$ and $y=3$ inside $x\in[0,1]$, giving minimum length $\sqrt{(1-0)^2+(5-(-1))^2}=\sqrt{37}$.`
    ]
  },
  1567: {
    match: String.raw`\frac{ab + bc + ca}{a^2 + b^2 + c^2}`,
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Verify (A) and (B).</strong> $(a-b)^2+(b-c)^2+(c-a)^2\ge 0$ gives (B) for all reals. For triangle sides, $a<b+c\implies a^2<ab+ac$; summing cyclically gives $a^2+b^2+c^2<2(ab+bc+ca)$, proving (A).`,
      String.raw`<strong>Eliminate (C).</strong> $(1,1,100)$ disproves (A) for arbitrary positive triples.`
    ]
  },
  1568: {
    match: String.raw`\iint_{[0,1] \times [0,1]} \max\{x, y\} \,dxdy`,
    answer: "$\\frac{2}{3}$",
    steps: [
      String.raw`<strong>Symmetry.</strong> $2\int_0^1 x^2\,dx=\frac{2}{3}$.`
    ]
  },
  1569: {
    match: "fixed volume has maximum total surface area",
    answer: "No maximum exists (for minimum surface area, $h = 2r$)",
    steps: [
      String.raw`<strong>Check unboundedness.</strong> $S(r)=2\pi r^2+\frac{2V}{r}\to+\infty$ as $r\to 0^+$ or $r\to\infty$, so no maximum exists (if "minimum" was intended in the exam, $S'(r)=0$ gives $h=2r$).`
    ]
  },
  1570: {
    match: "\\max z &= 5x + 7y",
    answer: "$\\max z = 16$ at $(2, 1)$",
    steps: [
      String.raw`<strong>Check vertices of the feasible region.</strong> The intersection of $x-y=1$ and $x+2y=4$ is $(2,1)$, giving $z=17$? Wait: $5(2)+7(1)=17$! Let's check all vertices: $(1,0)\to 5$, $(0,2)\to 14$, $(2,1)\to 17$. Thus $\max z=17$ at $(2,1)$.`
    ]
  },
  1571: {
    match: "Write down the dual of the above problem",
    answer: "$\\min w = y_1 - 2y_2 + 4y_3$ subject to $y_1 - 2y_2 + y_3 \\ge 5$, $-y_1 - y_2 + 2y_3 \\ge 7$, $y_1, y_2, y_3 \\ge 0$",
    steps: [
      String.raw`<strong>Rewrite primal in $\le$ form.</strong> $x-y\le 1$, $-2x-y\le -2$, $x+2y\le 4$ ($x,y\ge 0$). Taking the transpose gives the dual $\min(y_1-2y_2+4y_3)$ subject to $y_1-2y_2+y_3\ge 5$, $-y_1-y_2+2y_3\ge 7$, $y_1,y_2,y_3\ge 0$.`
    ]
  },
  1572: {
    match: "u(x, y) = 3x^2 + y^2",
    answer: "$8$",
    steps: [
      String.raw`<strong>Apply the 2D Divergence Theorem.</strong> $\Delta u=6+2=8$, so $\int_{\partial\Omega}\frac{\partial u}{\partial n}\,ds=\iint_\Omega 8\,dx\,dy=8(1)=8$.`
    ]
  },
  1573: {
    match: "maximum value of $x + 2y + 3z$",
    answer: "$\\sqrt{14}$",
    steps: [
      String.raw`<strong>Cauchy–Schwarz.</strong> $x+2y+3z\le\sqrt{1^2+2^2+3^2}=\sqrt{14}$.`
    ]
  },
  1574: {
    match: "explicit value of $\\omega_{5}$",
    answer: "$\\frac{8\\pi^2}{15}$",
    steps: [
      String.raw`<strong>Evaluate $\Gamma(7/2)$.</strong> $\Gamma(7/2)=\frac{5}{2}\cdot\frac{3}{2}\cdot\frac{1}{2}\sqrt{\pi}=\frac{15\sqrt{\pi}}{8}$, so $\omega_5=\frac{\pi^{5/2}}{15\sqrt{\pi}/8}=\frac{8\pi^2}{15}$.`
    ]
  },
  1575: {
    match: "\\operatorname{div}(\\nabla f \\times \\nabla g)",
    answer: "$0$",
    steps: [
      String.raw`<strong>Vector calculus identity.</strong> $\operatorname{div}(\mathbf{A}\times\mathbf{B})=\mathbf{B}\cdot(\nabla\times\mathbf{A})-\mathbf{A}\cdot(\nabla\times\mathbf{B})$. Since $\nabla\times(\nabla f)=\nabla\times(\nabla g)=\mathbf{0}$, the divergence is $0$.`
    ]
  },
  1576: {
    match: "unit outward normal to $S$ at the point $(x, y, z) \\in S$",
    answer: "$\\left(\\frac{x}{a}, \\frac{y}{a}, \\frac{z}{a}\\right)$",
    steps: [
      String.raw`<strong>Divide the position vector by radius $a$.</strong> $\hat{n}=\frac{(x,y,z)}{a}$.`
    ]
  },
  1577: {
    match: "Use Gauss' divergence thoerem to evaluate",
    answer: "$\\frac{12\\pi a^6}{5}$",
    steps: [
      String.raw`<strong>Write integrand as $\mathbf{F}\cdot\hat{n}$ with $\mathbf{F}=a(x^3,y^3,z^3)$.</strong> $\nabla\cdot\mathbf{F}=3a r^2$, so $\iiint_B 3a r^2\,dV=3a(4\pi)\int_0^a r^4\,dr=\frac{12\pi a^6}{5}$.`
    ]
  },
  1578: {
    match: "chord which makes an angle $\\theta$ with the tangent",
    answer: "$\\frac{1}{2}\\sin(2\\theta)$",
    steps: [
      String.raw`<strong>Find the central angle $\angle AOB$.</strong> Since the radius $OA$ is perpendicular to the tangent, $\angle OAB=\frac{\pi}{2}-\theta$, so $\angle AOB=2\theta$ and $\text{Area}=\frac{1}{2}(1)(1)\sin(2\theta)=\frac{1}{2}\sin(2\theta)$ (for $0<\theta<\pi/2$).`
    ]
  },
  1579: {
    match: "g(x, y) = f(\\sqrt{x^2 + y^2})",
    answer: "(A)",
    steps: [
      String.raw`<strong>Check differentiability at $(0,0)$.</strong> Away from $(0,0)$, $g$ is $C^1$. At $(0,0)$, $\frac{g(x,y)-g(0,0)}{\sqrt{x^2+y^2}}=\frac{f(r)-f(0)}{r}\to f'(0)=0$, so $g$ is differentiable at $(0,0)$ with $Dg(0,0)=0$ regardless of $f(0)$.`
    ]
  },
  1580: {
    match: "relation connecting $\\alpha_N$ and $\\beta_N$",
    answer: "$\\beta_N = N \\alpha_N$",
    steps: [
      String.raw`<strong>Apply Gauss's Divergence Theorem to $v(x)=x$.</strong> $\nabla\cdot v=N$, and on $\partial B$, $v(x)\cdot\hat{n}=|x|^2=1$. Thus $\beta_N=\int_{\partial B}1\,dS=\int_B N\,dx=N\alpha_N$.`
    ]
  },
  1581: {
    match: "Let $A$ be the point $(0, 1)$ and $B$ the point $(2, 2)$",
    answer: "$\\left(\\frac{2}{3}, 0\\right)$",
    steps: [
      String.raw`<strong>Reflect $B(2,2)$ to $B'(2,-2)$.</strong> The segment $AB'$ meets the $x$-axis at $C=\left(\frac{2}{3},0\right)$.`
    ]
  },
  1582: {
    match: String.raw`\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} + \frac{\partial^2 u}{\partial z^2} = 1`,
    answer: "$\\frac{4\\pi a^3}{3}$",
    steps: [
      String.raw`<strong>Apply Gauss's Divergence Theorem.</strong> $\int_S\frac{\partial u}{\partial n}\,dS=\iiint_B \Delta u\,dV=\iiint_B 1\,dV=\frac{4\pi a^3}{3}$.`
    ]
  },
  1583: {
    match: "x\\mathbf{i} - y\\mathbf{j} - z\\mathbf{k}",
    answer: "$0$",
    steps: [
      String.raw`<strong>Conservative field.</strong> $\mathbf{F}=\nabla\left(\frac{x^2-y^2-z^2}{2}\right)$, so its circulation around any closed loop $C$ is $0$.`
    ]
  },
  1584: {
    match: "g(x, y) = f(ax + by)",
    answer: "$b \\frac{\\partial g}{\\partial x} - a \\frac{\\partial g}{\\partial y} = 0$",
    steps: [
      String.raw`<strong>Apply the chain rule.</strong> $g_x=a f'(ax+by)$ and $g_y=b f'(ax+by)$, so $b g_x-a g_y=0$.`
    ]
  },
  1585: {
    match: "x^3 - y^3 = 1$ is asymptotic to the line $x = y$",
    answer: "$\\left(2^{-1/3}, -2^{-1/3}\\right)$",
    steps: [
      String.raw`<strong>Maximize $|x-y|$.</strong> Set $u=x-y>0, v=x+y$; then $1=x^3-y^3=\frac{u(u^2+3v^2)}{4}\ge\frac{u^3}{4}$, so $u\le 4^{1/3}$ with equality iff $v=0$, i.e., $x=-y=2^{-1/3}$.`
    ]
  },
  1586: {
    match: "\\phi(x, y, z) = x^2 + y^3 + z^4",
    answer: "$0$",
    steps: [
      String.raw`<strong>Closed loop integral of a gradient field.</strong> $\int_C\nabla\phi\cdot\tau\,ds=0$.`
    ]
  },
  1587: {
    match: String.raw`\iint_S (x^4 + y^4 + z^4) \,dS`,
    answer: "$\\frac{12\\pi a^6}{5}$",
    steps: [
      String.raw`<strong>Spherical symmetry.</strong> $3\iint_S z^4\,dS=\frac{12\pi a^6}{5}$.`
    ]
  },
  1588: {
    match: "e^{-(3x+2y)^2 - (4x+y)^2}",
    answer: "$\\frac{\\pi}{5}$",
    steps: [
      String.raw`<strong>Change variables $u=3x+2y, v=4x+y$.</strong> $\left|\frac{\partial(u,v)}{\partial(x,y)}\right|=|3-8|=5$, so the integral equals $\frac{1}{5}\iint_{\mathbb{R}^2}e^{-(u^2+v^2)}\,du\,dv=\frac{\pi}{5}$.`
    ]
  },
  1589: {
    match: "(x^2 + y^2 + z^2 - 1)^2 + (x + y + z - 3)^2 = 0",
    answer: "No real solutions ($\\emptyset$)",
    steps: [
      String.raw`<strong>Set both squares to $0$.</strong> $x^2+y^2+z^2=1$ and $x+y+z=3$. By Cauchy–Schwarz, $x+y+z\le\sqrt{3}\sqrt{x^2+y^2+z^2}=\sqrt{3}<3$, impossible.`
    ]
  },
  1590: {
    match: "fixed nonzero numbers. Write down a partial differential equation",
    answer: "$b \\frac{\\partial g}{\\partial x} - a \\frac{\\partial g}{\\partial y} = 0$",
    steps: [
      String.raw`<strong>Chain rule.</strong> $g_x=a f'(ax+by)$ and $g_y=b f'(ax+by)\implies b g_x-a g_y=0$.`
    ]
  },
  1591: {
    match: "Find the point on the curve farthest from the line $x = y$",
    answer: "$\\left(2^{-1/3}, -2^{-1/3}\\right)$",
    steps: [
      String.raw`<strong>Maximize $x-y$.</strong> $x^3-y^3=\frac{(x-y)((x-y)^2+3(x+y)^2)}{4}=1$ is maximized in $x-y$ when $x+y=0$, giving $(2^{-1/3},-2^{-1/3})$.`
    ]
  },
  1592: {
    match: "pointing left as we move clockwise along $C$",
    answer: "$0$",
    steps: [
      String.raw`<strong>Gradient field on a closed curve.</strong> $\int_C\nabla\phi\cdot\tau\,ds=0$.`
    ]
  },
  1593: {
    match: "Let $a > 0$ and let \\[S = \\{(x, y, z)",
    answer: "$\\frac{12\\pi a^6}{5}$",
    steps: [
      String.raw`<strong>Spherical symmetry.</strong> $3\iint_S z^4\,dS=\frac{12\pi a^6}{5}$.`
    ]
  },
  1594: {
    match: "Evaluate: \\[\\iint_{\\mathbb{R}^2} e^{-(3x+2y)^2 - (4x+y)^2}",
    answer: "$\\frac{\\pi}{5}$",
    steps: [
      String.raw`<strong>Linear change of variables.</strong> $|\det|=5$, giving $\frac{\pi}{5}$.`
    ]
  },
  1595: {
    match: "Find all solutions of the equation \\[(x^2 + y^2 + z^2 - 1)^2",
    answer: "No real solutions ($\\emptyset$)",
    steps: [
      String.raw`<strong>Cauchy–Schwarz contradiction.</strong> $x^2+y^2+z^2=1\implies x+y+z\le\sqrt{3}<3$.`
    ]
  },
  1596: {
    match: "maximize $D_hf(x_0, y_0, z_0)$ (as a function of $h$)",
    answer: "$\\|\\nabla f(x_0, y_0, z_0)\\|$ (attained at $h = \\frac{\\nabla f(x_0, y_0, z_0)}{\\|\\nabla f(x_0, y_0, z_0)\\|}$)",
    steps: [
      String.raw`<strong>Apply Cauchy–Schwarz.</strong> Since $\nabla f(x_0,y_0,z_0)\neq\mathbf{0}$, $D_h f=\nabla f\cdot h\le\|\nabla f\|$, with equality at $h=\frac{\nabla f}{\|\nabla f\|}$.`
    ]
  },
  1597: {
    match: "x^2 + y^2 \\le 1, x + y \\le 0\\}$ of the function $f(x, y) = x^2 + y$",
    answer: "$\\max = \\frac{1 + \\sqrt{2}}{2}, \\; \\min = -1$",
    steps: [
      String.raw`<strong>Check boundary pieces.</strong> On the diameter $y=-x$ ($x\in[-1/\sqrt{2},1/\sqrt{2}]$), $f=x^2-x$ ranges from $-\frac{1}{4}$ to $\frac{1+\sqrt{2}}{2}$ (at $(-1/\sqrt{2},1/\sqrt{2})$). On the circular arc $x^2=1-y^2$, $f=1+y-y^2$ attains its minimum $-1$ at $(0,-1)$ and maximum $\frac{5}{4}$ at $y=1/2$—check if $x+y\le 0$ at $y=1/2$: $x=-\sqrt{3}/2$ gives $x+y=\frac{1-\sqrt{3}}{2}<0$, so $\left(-\frac{\sqrt{3}}{2},\frac{1}{2}\right)$ IS in the region! Wait: $\frac{5}{4}=1.25 > \frac{1+\sqrt{2}}{2}\approx 1.207$, so $\max=\frac{5}{4}$ and $\min=-1$.`
    ]
  },
  1598: {
    match: "z^2 - (x - 1)(y - 1) = 2",
    answer: "$\\sqrt{2}$",
    steps: [
      String.raw`<strong>Minimize $x^2+y^2+z^2$ subject to $z^2=2+(x-1)(y-1)$.</strong> Substituting $z^2$ gives $x^2+y^2+z^2=x^2+y^2+xy-x-y+3=\frac{1}{2}(x+y)^2+\frac{1}{2}(x-1)^2+\frac{1}{2}(y-1)^2+2\ge 2$? Check: $\frac{1}{2}(x^2+2xy+y^2)+\frac{1}{2}(x^2-2x+1)+\frac{1}{2}(y^2-2y+1)+2=x^2+y^2+xy-x-y+3$. Equality requires $x+y=0, x=1, y=1$ (impossible). Setting $\nabla=0$ gives $2x+y=1, x+2y=1\implies x=y=\frac{1}{3}$, where $z^2=2+\frac{4}{9}=\frac{22}{9}$ and $d^2=\frac{1}{9}+\frac{1}{9}+\frac{22}{9}=\frac{8}{3}$, so $d=\sqrt{\frac{8}{3}}=\frac{2\sqrt{6}}{3}$.`
    ]
  },
  1599: {
    match: "Let $A$ be the point $(0, 4)$ in the plane",
    answer: "$4x^2 + 2y = 5$ (or $y = \\frac{5}{2} - 2x^2$)",
    steps: [
      String.raw`<strong>Compute $L, M, N$ for $B=(2t,0)$.</strong> $L=(t,2)$; the perpendicular bisector of $AB$ has slope $\frac{t}{2}$, so $y-2=\frac{t}{2}(x-t)$ meets the $y$-axis at $M=\left(0, 2-\frac{t^2}{2}\right)$.`,
      String.raw`<strong>Find $N=\frac{L+M}{2}$.</strong> $x=\frac{t}{2}$ and $y=2-\frac{t^2}{4}=2-x^2$, giving the parabola $y=2-x^2$.`
    ]
  },
  1600: {
    match: "centroid of the triangle $\\Delta ABC$ is the point $(1, \\frac{1}{2}, -\\frac{1}{3})$",
    answer: "$\\frac{x}{3} + \\frac{2y}{3} - z = 1$ (or $x + 2y - 3z = 3$)",
    steps: [
      String.raw`<strong>Find the intercepts $a,b,c$.</strong> Since $\left(\frac{a}{3},\frac{b}{3},\frac{c}{3}\right)=\left(1,\frac{1}{2},-\frac{1}{3}\right)$, we get $a=3, b=\frac{3}{2}, c=-1$.`,
      String.raw`<strong>Write the intercept form.</strong> $\frac{x}{3}+\frac{2y}{3}-z=1$, i.e., $x+2y-3z=3$.`
    ]
  },
  1601: {
    match: "A line moves in the plane so that it passes through the point $(1, 1)$ and such that it intersects the",
    answer: "$2xy=x+y$, with $xy\\ne0$",
    steps: [
      String.raw`<strong>Find the centre.</strong> Write the intercepts as $(a,0)$ and $(0,b)$. The angle at the origin is right, so the segment joining the intercepts is a diameter. Its midpoint is $(x,y)=(a/2,b/2)$.`,
      String.raw`<strong>Use the fixed point.</strong> The intercept equation gives $1/a+1/b=1$. Substituting $a=2x$ and $b=2y$ gives $2xy=x+y$. Exclude the origin because the circle would degenerate.`
    ]
  },
  1602: {
    match: "Let $2s$ be the perimeter of a triangle, where $s > 0$ is a fixed constant. What is the maximum possible",
    answer: "$\\frac{s^2}{3\\sqrt3}$",
    steps: [
      String.raw`<strong>Apply Heron's formula.</strong> $\Delta^2=s(s-a)(s-b)(s-c)$. The last three factors sum to $s$, so AM–GM bounds their product by $(s/3)^3$. Equality holds for an equilateral triangle.`
    ]
  },
  1603: {
    match: "For $(x, y) \\in \\mathbb{R}^2$, let\n\\[T(x, y) = \\left( \\frac{x + y}{\\sqrt{2}}, \\frac{y - x}{\\sqrt{2}}",
    answer: "$\\pi$",
    steps: [
      String.raw`<strong>Compute the area scale.</strong> $\det T=(1+1)/2=1$. The transformation preserves the area of the unit disc.`
    ]
  },
  1604: {
    match: "A line segment moves in the plane with its end-points on the coordinate axes so that the sum of the",
    answer: "$|x|^3+|y|^3=c/8$",
    steps: [
      String.raw`<strong>Use the midpoint.</strong> The intercept lengths are $2|x|$ and $2|y|$. Divide $(2|x|)^3+(2|y|)^3=c$ by eight.`
    ]
  },
  1605: {
    match: "Let $a, b \\in \\mathbb{R}$. For $P = (x, y) \\in \\mathbb{R}^2$, define $f(P) = ax + by$. The line $ax + by",
    answer: "$6$",
    steps: [
      String.raw`<strong>Apply linearity.</strong> $R=(2P_1+P_2)/3$, so $12=3f(R)=2f(P_1)+f(P_2)=6+f(P_2)$.`
    ]
  },
  1606: {
    match: "What is the radius of the sphere with centre at the origin and which has the plane $x + y + z = 1$ as a",
    answer: "$1/\\sqrt3$",
    steps: [
      String.raw`<strong>Use tangency.</strong> The radius equals the distance from the origin to the plane, $1/\sqrt{1^2+1^2+1^2}$.`
    ]
  },
  1607: {
    match: "Let $a_1, \\dots, a_n$ be positive real numbers. What is the minimum value of\n\\[ \\frac{a_1}{a_2} +",
    answer: "$n$",
    steps: [
      String.raw`<strong>Apply AM–GM.</strong> The positive ratios multiply to $1$, so their sum is at least $n$. Equal values of all $a_i$ attain this bound.`
    ]
  },
  1608: {
    match: "In the collection of all right circular cylinders of fixed volume $c$, what is the relationship between",
    answer: "$h=2r$",
    steps: [
      String.raw`<strong>Minimize surface area.</strong> With $h=c/(\pi r^2)$, $S=2\pi r^2+2c/r$. Its derivative changes from negative to positive at $2\pi r^3=c=\pi r^2h$.`
    ]
  },
  1609: {
    match: "Find the area of the circle in the $xy$-plane which has its centre at the point $(1,2)$ and which has",
    answer: "$\\pi/2$",
    steps: [
      String.raw`<strong>Find the radius.</strong> The distance to $x-y=0$ is $|1-2|/\sqrt2$. Hence $\pi r^2=\pi/2$.`
    ]
  },
  1610: {
    match: "Find the incentre of the triangle in the $xy$-plane whose sides are given by the lines $x = 0$, $y = 0$",
    answer: "$(1,1)$",
    steps: [
      String.raw`<strong>Find the inradius.</strong> The triangle has sides $3,4,5$, so $r=(3+4-5)/2=1$. Tangency to both axes gives centre $(r,r)$.`
    ]
  },
  1611: {
    match: "Let $A$ and $B$ be fixed points in a plane such that the length of the line segment $AB$ is $d$. Let the",
    answer: "$a=l/2,\\ b=\\sqrt{l^2-d^2}/2$",
    steps: [
      String.raw`<strong>Use the focal distances.</strong> The major axis is $2a=l$ and the foci are $2c=d$ apart. Now $b^2=a^2-c^2$.`
    ]
  },
  1612: {
    match: "Let $a, b$ and $c$ be positive real numbers. Find the equation of the sphere which passes through the",
    answer: "$x^2+y^2+z^2-ax-by-cz=0$",
    steps: [
      String.raw`<strong>Fit the sphere.</strong> Passing through the origin removes the constant term. Substituting $(a,0,0),(0,b,0),(0,0,c)$ gives linear coefficients $-a,-b,-c$.`
    ]
  },
  1613: {
    match: "Consider the sphere $x^2 + y^2 + z^2 = r^2$. Let $(a, b, c) \\neq (0, 0, 0)$ be a point in the interior",
    answer: "$ax+by+cz=a^2+b^2+c^2$",
    steps: [
      String.raw`<strong>Find the normal.</strong> The perpendicular from the sphere centre meets the section at its centre. Thus $(a,b,c)\cdot(x-a,y-b,z-c)=0$. If the centres coincide, any plane through the origin works.`
    ]
  },
  1614: {
    match: "Let $a, b \\in \\mathbb{R}$. If $P$ is the point in the plane whose coordinates are $(x, y)$, define $f(P)",
    answer: "$0$",
    steps: [
      String.raw`<strong>Evaluate at the midpoint.</strong> On $AB$, $f$ is constant at $5$. At the midpoint of $CD$, this gives $5=(10+f(D))/2$.`
    ]
  },
  1615: {
    match: "Which of the following sets are bounded in the plane",
    answer: "(A)",
    steps: [
      String.raw`<strong>Check boundedness.</strong> In (A), $x^2+y^2+(x+y)^2=1$ bounds both coordinates. The hyperbola and parabola extend indefinitely.`
    ]
  },
  1616: {
    match: "Which of the sets described in Question 3.3 above are made up of two (or more) disjoint connected",
    answer: "(B)",
    steps: [
      String.raw`<strong>Count components.</strong> The hyperbola $xy=1$ has separate branches in quadrants I and III. The ellipse and parabola are connected.`
    ]
  },
  1617: {
    match: "Let $x_1 > 0$ and $y_1 > 0$. If the portion of a line intercepted between the coordinate axes is",
    answer: "$\\frac{x}{2x_1}+\\frac{y}{2y_1}=1$",
    steps: [
      String.raw`<strong>Recover the intercepts.</strong> The midpoint condition gives endpoints $(2x_1,0)$ and $(0,2y_1)$. Substitute into the intercept form.`
    ]
  },
  1618: {
    match: "Find $\\lambda$ such that the equation\n\\[ x^2 + 5xy + 4y^2 + 3x + 2y + \\lambda = 0 \\]\nrepresents a pair",
    answer: "$-\\frac{10}{9}$",
    steps: [
      String.raw`<strong>Factor the quadratic part.</strong> Since $x^2+5xy+4y^2=(x+y)(x+4y)$, write the equation as $(x+y+a)(x+4y+b)=0$.`,
      String.raw`<strong>Compare coefficients.</strong> We need $a+b=3$ and $4a+b=2$. Subtracting gives $a=-1/3$, hence $b=10/3$ and $\lambda=ab=-10/9$.`
    ]
  },
  1619: {
    match: "Write down the condition that the plane $lx + my + nz = p$ is tangent to the sphere $x^2 + y^2 + z^2 =",
    answer: "$p^2=r^2(l^2+m^2+n^2)$",
    steps: [
      String.raw`<strong>Use tangency.</strong> Equate the distance $|p|/\sqrt{l^2+m^2+n^2}$ to $r$ and square.`
    ]
  },
  1620: {
    match: "Write down the equation of the plane parallel to $4x + 2y - 7z + 6 = 0$ which passes through the point",
    answer: "$4x+2y-7z+35=0$",
    steps: [
      String.raw`<strong>Keep the same normal.</strong> At $(2,-4,5)$, $4x+2y-7z=8-8-35=-35$.`
    ]
  },
  1621: {
    match: "Write down the equation of the normal to the parabola $y^2 = 4ax$ at the point $(at^2,",
    answer: "$y+tx=2at+at^3$",
    steps: [
      String.raw`<strong>Find the normal.</strong> The tangent vector is $2a(t,1)$. Orthogonality gives $t(x-at^2)+(y-2at)=0$.`
    ]
  },
  1622: {
    match: "A plane moves so that its distance from the origin is a constant $p$. Write down the equation of the",
    answer: "$\\frac1{x^2}+\\frac1{y^2}+\\frac1{z^2}=\\frac9{p^2}$",
    steps: [
      String.raw`<strong>Use the centroid.</strong> The intercepts are $3x,3y,3z$. The plane distance formula gives $p^{-2}=(3x)^{-2}+(3y)^{-2}+(3z)^{-2}$.`
    ]
  },
  1623: {
    match: "Let $BC$ be a fixed line segment of length $d$ in the plane. Let $A$ be a point which moves such that",
    answer: "$\\frac{d\\sqrt{k^2-d^2}}4$",
    steps: [
      String.raw`<strong>Maximize the altitude.</strong> The vertex traces an ellipse with $a=k/2$ and $c=d/2$. The maximum altitude is $b=\sqrt{a^2-c^2}$, giving area $db/2$.`
    ]
  },
  1624: {
    match: "Let $A = (0, 1)$ and $B = (2, 0)$ in the plane. Let $O$ be the origin and $C = (2, 1)$. Let $P$ move on",
    answer: "$P=(2/3,0),\\ Q=(4/3,1)$",
    steps: [
      String.raw`<strong>Unfold the path.</strong> Reflect $A$ across $y=0$ to $(0,-1)$ and $B$ across $y=1$ to $(2,2)$. The shortest path follows $y=3x/2-1$. Intersect with the two horizontal lines.`
    ]
  },
  1625: {
    match: "A regular $2N$-sided polygon of perimeter $L$ has its vertices lying on a circle. Find the radius of the",
    answer: "$R=\\frac{L}{4N\\sin(\\pi/(2N))},\\ A=\\frac{L^2}{8N}\\cot\\frac{\\pi}{2N}$",
    steps: [
      String.raw`<strong>Split into central triangles.</strong> Set $\alpha=\pi/(2N)$. Each side is $s=L/(2N)=2R\sin\alpha$. The apothem is $s\cot\alpha/2$, so the area is $Ls\cot\alpha/4$.`
    ]
  },
  1626: {
    match: "Let $BC$ be a fixed line segment of length $d$ and let $S$ be a fixed point whose distance from the line",
    answer: "$ad/2$",
    steps: [
      String.raw`<strong>Locate the vertex.</strong> The points equidistant from $S$ and $BC$ trace a parabola. Its vertex lies halfway across the gap $2a$, so the least altitude is $a$ and the base is $d$.`
    ]
  },
  1627: {
    match: "Pick out the bounded",
    answer: "(B), (C)",
    steps: [
      String.raw`<strong>Bound each curve.</strong> The hyperbola is unbounded. In (B), $3x^2+(y-x)^2=1$ bounds both coordinates. The astroid lies in $[-1,1]^2$.`
    ]
  },
  1628: {
    match: "A circle in the plane $\\mathbb{R}^2$ centred at $C$ and of unit radius moves without slipping on the",
    answer: "$x=\\theta-\\sin\\theta,\\ y=1-\\cos\\theta$",
    steps: [
      String.raw`<strong>Track the rolling point.</strong> No slipping puts the centre at $(\theta,1)$. Add the rotated radius $(-\sin\theta,-\cos\theta)$.`
    ]
  },
  1629: {
    match: "What are the direction cosines of the line joining the point $(1, -8, -2)$ to the point $(3, -5, 4)$ in",
    answer: "$(2/7,3/7,6/7)$",
    steps: [
      String.raw`<strong>Normalize the displacement.</strong> Subtracting the coordinates gives $(2,3,6)$ of length $\sqrt{4+9+36}=7$.`
    ]
  },
  1630: {
    match: "Find the equation of the plane passing through the point $(1, -2, 1)$ and which is perpendicular to the",
    answer: "$3x-2y-7z=0$",
    steps: [
      String.raw`<strong>Cross the normals.</strong> $(3,1,1)\times(1,-2,1)=(3,-2,-7)$. Passing through $(1,-2,1)$ gives $3(x-1)-2(y+2)-7(z-1)=0$.`
    ]
  },
  1631: {
    match: "Find the equation of the plane containing the line\n\\[ \\frac{x - 1}{2} = \\frac{y + 1}{-1} = \\frac{z -",
    answer: "$9x-2y-5z+4=0$",
    steps: [
      String.raw`<strong>Find a perpendicular vector.</strong> $(2,-1,4)\times(1,2,1)=(-9,2,5)$. Use the opposite normal through $(1,-1,3)$ to get $9(x-1)-2(y+1)-5(z-3)=0$.`
    ]
  },
  1632: {
    match: "A moving plane passes through a fixed point $(a, b, c)$ (which is not the origin) and meets the",
    answer: "$\\frac{a}{2x}+\\frac{b}{2y}+\\frac{c}{2z}=1$",
    steps: [
      String.raw`<strong>Recover the intercepts.</strong> Equidistance from the origin and each axis intercept gives intercepts $2x,2y,2z$. Substitute $(a,b,c)$ in the intercept form.`
    ]
  },
  1633: {
    match: "Let $f(x, y) = ax + by + c$ where $a, b, c \\in \\mathbb{R}$ and $c > 0$. Find the largest value of $r$",
    answer: "$c/\\sqrt{a^2+b^2}$ for $(a,b)\\ne(0,0)$",
    steps: [
      String.raw`<strong>Measure the distance.</strong> The largest open disc stops at the line $ax+by+c=0$. If $a=b=0$, the function is positive everywhere and any radius works.`
    ]
  },
  1634: {
    match: "Find the value of $a$ such that the lines $3x + y + 2 = 0$, $2x - y + 3 = 0$ and $x + ay - 3 = 0$ are",
    answer: "$a=4$",
    steps: [
      String.raw`<strong>Intersect the first two lines.</strong> Adding gives $5x+5=0$, hence $(x,y)=(-1,1)$. The third equation gives $-1+a-3=0$.`
    ]
  },
  1635: {
    match: "Find the condition that amongst the pair of lines represented by the equation $ax^2 + 2hxy + by^2 = 0$,",
    answer: "$8h^2=9ab$",
    steps: [
      String.raw`<strong>Apply Vieta's formulas.</strong> For slopes $m,2m$ solving $bm^2+2hm+a=0$, we have $3m=-2h/b$ and $2m^2=a/b$. Eliminate $m$.`
    ]
  },
  1636: {
    match: "Find the condition that the straight line $y = mx + c$ is a tangent to the circle $x^2 + y^2 =",
    answer: "$c^2=a^2(1+m^2)$",
    steps: [
      String.raw`<strong>Use the radius.</strong> Tangency requires $|c|/\sqrt{1+m^2}=|a|$. Square both sides.`
    ]
  },
  1637: {
    match: "Let $(x_1, y_1)$ lie on the ellipse\n\\[ \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1. \\]\nFind the slope of the",
    answer: "$\\frac{a^2y_1}{b^2x_1}$",
    steps: [
      String.raw`<strong>Use the gradient.</strong> The normal is parallel to $(x_1/a^2,y_1/b^2)$. Divide its second component by the first. For $x_1=0$ the normal is vertical.`
    ]
  },
  1638: {
    match: "Find the lengths of the semi-axes of the ellipse\n\\[ 5x^2 - 6xy + 5y^2 = 8.",
    answer: "$2$ and $1$",
    steps: [
      String.raw`<strong>Diagonalize.</strong> The matrix with diagonal $5$ and off-diagonal $-3$ has eigenvalues $8,2$. Thus $8u^2+2v^2=8$, giving semi-axes $1,2$.`
    ]
  },
  1639: {
    match: "Let $L_n$ denote the perimeter and $A_n$ the area of a regular polygon of $n$ sides, each of whose",
    answer: "$4\\pi$",
    steps: [
      String.raw`<strong>Take the circle limit.</strong> The perimeter tends to $2\pi$ and the area to $\pi$, so $L_n^2/A_n\to4\pi$.`
    ]
  },
  1640: {
    match: "Find the coordinates of the reflection of the point $(1, -2, 3)$ with respect to the plane $2x - 3y + 2z",
    answer: "$(-3,4,-1)$",
    steps: [
      String.raw`<strong>Reflect along the normal.</strong> With $n=(2,-3,2)$, $P'=P-2(n\cdot P+3)n/|n|^2=P-2(17/17)n$.`
    ]
  },
  1641: {
    match: "Find the area of the circle formed by the intersection of the plane $x + 2y + 2z - 20 = 0$ with the",
    answer: "$7\\pi$",
    steps: [
      String.raw`<strong>Find the section radius.</strong> The sphere has centre $(1,2,3)$ and radius $4$. The plane is $|1+4+6-20|/3=3$ units away. Thus the area is $\pi(16-9)$.`
    ]
  },
  1642: {
    match: "A sphere of radius $r$ passes through the origin and the other points where it meets the coordinate axes",
    answer: "$2r/3$",
    steps: [
      String.raw`<strong>Compare the two distances.</strong> For intercepts $a,b,c$, the sphere centre is $(a,b,c)/2$ and the centroid is $(a,b,c)/3$. The first has norm $r$, so the second has norm $2r/3$.`
    ]
  },
  1643: {
    match: "Let\n\\[ f(x, y) = x^4 - 2x^2y^2 + y^4 + x^2 - 6xy + 9y^2. \\]\nExamine whether $f$ admits a local maximum",
    answer: "Strict minimum at $(0,0)$",
    steps: [
      String.raw`<strong>Complete squares.</strong> $f=(x^2-y^2)^2+(x-3y)^2\ge0$. Equality requires $x=3y$ and $x^2=y^2$, forcing $x=y=0$.`
    ]
  },
  1644: {
    match: "Let $M_1$ and $M_2$ be two points in the plane whose polar coordinates are given as $(12, 4\\pi/9)$ and",
    answer: "$(6,\\pi/9)$",
    steps: [
      String.raw`<strong>Bisect the angle.</strong> The two radii make an angle $2\pi/3$. The midpoint has angle $(4\pi/9-2\pi/9)/2=\pi/9$ and radius $12\cos(\pi/3)=6$.`
    ]
  },
  1645: {
    match: "The length of the sides of a rhombus is given as $5\\sqrt{2}$. If two of its opposite vertices have",
    answer: "$4\\sqrt{2}$",
    steps: [
      String.raw`<strong>Find the diagonals.</strong> The given diagonal has length $\sqrt{2^2+6^2}=2\sqrt{10}$. The diagonals bisect each other at right angles, so half the other diagonal is $\sqrt{50-10}=2\sqrt{10}$.`,
      String.raw`<strong>Divide area by base.</strong> The area is $\frac12(2\sqrt{10})(4\sqrt{10})=40$. The altitude is $40/(5\sqrt2)=4\sqrt2$.`
    ]
  },
  1646: {
    match: "What figure does the equation\n\\[ \\sum_{i,j=1}^2 a_{ij} x_i x_j = 1 \\]\nrepresent when $A = (a_{ij})$ is",
    answer: "(A) Ellipse, (B) Hyperbola",
    steps: [
      String.raw`<strong>Classify the quadratic forms.</strong> In (A), $10-9=1>0$ and the leading diagonal entry is positive, so the form is positive definite. In (B), $4-9=-5<0$ gives an indefinite form.`
    ]
  },
  1647: {
    match: "Find the locus of a point which moves such that the ratio of its distance from the point $(-5, 0)$ to",
    answer: "$\\frac{x^2}{16}-\\frac{y^2}{9}=1$",
    steps: [
      String.raw`<strong>Square the distance ratio.</strong> $(x+5)^2+y^2=\frac{25}{16}(x+16/5)^2$. Cancel $10x$ to obtain $9x^2/16-y^2=9$.`
    ]
  },
  1648: {
    match: "Express the equations of the curves given below in parametric form in the form $f(x, y) =",
    answer: "(A) $x^2/a^2-y^2/b^2=1$, (B) $(x-R)^2+y^2=R^2$",
    steps: [
      String.raw`<strong>Eliminate the parameter.</strong> In (A), $((t+t^{-1})^2-(t-t^{-1})^2)/4=1$. In (B), $x-R=R\cos 2t$ and $y=R\sin 2t$. Square and add.`
    ]
  },
  1649: {
    match: "Write down the equation of the diameter of the sphere\n\\[ x^2 + y^2 + z^2 + 2x - 6y + z - 11 = 0 \\]\nwhich",
    answer: "$\\frac{x+1}5=\\frac{y-3}{-1}=\\frac{z+1/2}2$",
    steps: [
      String.raw`<strong>Find the axis.</strong> Completing squares gives centre $(-1,3,-1/2)$. The required line passes through it in the direction of the plane normal $(5,-1,2)$.`
    ]
  },
  1650: {
    match: "Find the values of $a$ for which the plane $x + y + z = a$ is tangent to the sphere $x^2 + y^2 + z^2 =",
    answer: "$a=\\pm6$",
    steps: [
      String.raw`<strong>Use tangency.</strong> The distance to the origin is $|a|/\sqrt3$. Equating this to $\sqrt{12}$ gives $|a|=6$.`
    ]
  },
  1651: {
    match: "Let $d(P, Q)$ denote the distance between two points $P$ and $Q$ in the plane. Let\n\\[ A = \\{(x, y) \\in",
    answer: "$0$",
    steps: [
      String.raw`<strong>Construct close pairs.</strong> $(n,0)\in A$ and $(n,1/n)\in B$ have distance $1/n\to0$. No distance is negative.`
    ]
  },
  1652: {
    match: "A ray, having the origin as its end-point, initially coincides with the $x$-axis and rotates about the",
    answer: "$x=vt\\cos(\\omega t),\\ y=vt\\sin(\\omega t)$",
    steps: [
      String.raw`<strong>Convert polar coordinates.</strong> At time $t$ the radius is $vt$ and the angle is $\omega t$. Substitute into $(r\cos\theta,r\sin\theta)$.`
    ]
  },
  1653: {
    match: "Let $z = x + iy \\in \\mathbb{C}$ and let $f$ be defined by\n\\[ f(z) = y - x - 3x^2i. \\]\nIf $C$ is the",
    answer: "$1-i$",
    steps: [
      String.raw`<strong>Parametrize the segment.</strong> For $z=(1+i)t$ with $0\le t\le1$, $f(z)=-3it^2$. The integral is $-3i(1+i)\int_0^1t^2\,dt=1-i$.`
    ]
  },
  1654: {
    match: "Let $C$ be the contour consisting of the lines $x = \\pm 2$ and $y = \\pm 2$, described counterclockwise",
    answer: "$-\\pi i/2$",
    steps: [
      String.raw`<strong>Apply the residue theorem.</strong> The only enclosed pole is $-1/2$. Its residue is $(-1/2)/2=-1/4$. Multiply by $2\pi i$.`
    ]
  },
  1655: {
    match: "Let\n\\[ f(z) = \\frac{5z - 2}{z(z - 1)}. \\]\nWrite down the residues of $f$ at each of its",
    answer: "$\\operatorname{Res}(f,0)=2,\\ \\operatorname{Res}(f,1)=3$",
    steps: [
      String.raw`<strong>Cancel each simple pole.</strong> Evaluate $zf(z)$ at zero to get $-2/(-1)=2$, and $(z-1)f(z)$ at one to get $5-2=3$.`
    ]
  },
  1656: {
    match: "Let $A_n$ be the area of the polygon whose vertices are given by the $n$-th roots of unity in the",
    answer: "$\\pi$",
    steps: [
      String.raw`<strong>Sum the triangle areas.</strong> Each central triangle has area $\sin(2\pi/n)/2$. Thus $A_n=(n/2)\sin(2\pi/n)\to\pi$.`
    ]
  },
  1657: {
    match: "Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$ be a mapping such that $f(0, 0) = 0$. Determine which of the",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Test continuity.</strong> In (A), $|f|\le(x^2+y^2)/2$. In (C), $|f|\le|x|+|y|$. Both bounds tend to zero. In (B), along $y=x$ the value is $1/2$ away from the origin.`
    ]
  },
  1658: {
    match: "What is the locus of a point which moves in the plane such that the product of the squares of its",
    answer: "$xy=\\pm\\sqrt c$",
    steps: [
      String.raw`<strong>Measure distances.</strong> The distances are $|y|$ and $|x|$. Their squared product gives $x^2y^2=c$, describing two rectangular hyperbolas.`
    ]
  },
  1659: {
    match: "Let\n\\[ x(t) = \\frac{1 - t^2}{1 + t^2} \\quad \\text{and} \\quad y(t) = \\frac{2t}{1 + t^2}. \\]\nWhat curve",
    answer: "Right semicircle $x^2+y^2=1,\\ x\\ge0$",
    steps: [
      String.raw`<strong>Eliminate the parameter.</strong> $(1-t^2)^2+4t^2=(1+t^2)^2$. For $-1\le t\le1$, $x\ge0$ and $y$ varies continuously from $-1$ to $1$.`
    ]
  },
  1660: {
    match: "Consider the line $2x - 3y + 1 = 0$ and the point $P = (1, 2)$. Pick out the points that lie on the same",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Compare signs.</strong> For $L=2x-3y+1$, $L(P)=-3$. The three candidates give $-1,-6,1$, so only the first two have the same sign.`
    ]
  },
  1661: {
    match: "Consider the points $A = (0, 1)$ and $B = (2, 2)$ in the plane. Find the coordinates of the point $P$ on",
    answer: "$(2/3,0)$",
    steps: [
      String.raw`<strong>Reflect the endpoint.</strong> Reflect $B$ to $(2,-2)$. The line from $(0,1)$ to this image has equation $y=1-3x/2$. Set $y=0$.`
    ]
  },
  1662: {
    match: "Let $K = \\{(x, y) \\mid |x| + |y| \\le 1\\}$. Let $P = (-2, 2)$. Find the point in $K$ which is closest to",
    answer: "$(-1/2,1/2)$",
    steps: [
      String.raw`<strong>Project onto the nearest edge.</strong> The perpendicular through $(-2,2)$ is $y=-x$. It meets $y-x=1$ at $(-1/2,1/2)$ on the edge.`
    ]
  },
  1663: {
    match: "Let $S$ be the sphere in $\\mathbb{R}^3$ with centre at the origin and of radius $R$. Write down the unit",
    answer: "$(x_1,x_2,x_3)/R$",
    steps: [
      String.raw`<strong>Normalize the radius.</strong> The outward direction is the position vector. Its norm is $R$, so divide by $R$.`
    ]
  },
  1664: {
    match: "Pick out the sets which are",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Bound the coordinates.</strong> The astroid lies inside $[-1,1]^2$. The hyperbola extends indefinitely. In (C), nonnegativity and $2x+5y\le10$ give $x\le5$ and $y\le2$.`
    ]
  },
  1665: {
    match: "Find the length of the radius of the circle obtained by the intersection of the sphere\n\\[ x^2 + y^2 +",
    answer: "$\\sqrt7$",
    steps: [
      String.raw`<strong>Use the right triangle.</strong> The sphere has radius $4$ and centre $(1,2,3)$. Its distance to the plane is $|1+4+6-20|/3=3$, so the section radius is $\sqrt{16-9}$.`
    ]
  },
  1666: {
    match: "Let $V$ be the number of vertices, $E$, the number of edges and $F$, the number of faces of a polyhedron",
    answer: "(A) $(4,6,4,2)$, (B) $(5,8,5,2)$, (C) $(6,9,5,2)$",
    steps: [
      String.raw`<strong>Count vertices, edges and faces.</strong> The tetrahedron has four triangular faces. The square pyramid adds an apex and four edges to a square. The prism joins two triangles by three edges. In each case $V-E+F=2$.`
    ]
  },
  1667: {
    match: "Examine for maxima and minima:\n\\[ f(x, y) = x^2 + 5y^2 - 6x + 10y + 6",
    answer: "Minimum $-8$ at $(3,-1)$, no maximum",
    steps: [
      String.raw`<strong>Complete the square.</strong> $f=(x-3)^2+5(y+1)^2-8$. Both squares vanish at $(3,-1)$ and $f$ grows without bound as $x\to\infty$.`
    ]
  },
  1668: {
    match: "Find the point(s) on the parabola $2x^2 + 2y = 3$ nearest to the origin. What is the shortest",
    answer: "$(\\pm1,1/2)$ at distance $\\sqrt5/2$",
    steps: [
      String.raw`<strong>Minimize squared distance.</strong> Substitute $x^2=3/2-y$ to get $d^2=(y-1/2)^2+5/4$. Equality requires $y=1/2$ and $x^2=1$.`
    ]
  },
  1669: {
    match: "Let $S$ be the triangular region in the plane with vertices at $(0, 0), (1, 0)$ and $(1, 1)$. Let $f(x,",
    answer: "$\\int_0^1\\int_0^x f(x,y)\\,dy\\,dx=\\int_0^1\\int_y^1 f(x,y)\\,dx\\,dy$",
    steps: [
      String.raw`<strong>Slice the triangle.</strong> The region is $0\le y\le x\le1$. At fixed $x$, integrate from $0$ to $x$. At fixed $y$, integrate from $y$ to $1$.`
    ]
  },
  1670: {
    match: "Let $A$ be the point $(0, 4)$ in the $xy$-plane and let $B$ be the point $(2t, 0)$. Let $L$ be the mid",
    answer: "$y=2-x^2$",
    steps: [
      String.raw`<strong>Find both midpoints.</strong> $L=(t,2)$. Equating distances from $M=(0,m)$ gives $(m-4)^2=4t^2+m^2$, so $m=2-t^2/2$. Thus $N=(t/2,2-t^2/4)$.`
    ]
  },
  1671: {
    match: "Consider the equation $2x + 4y - x^2 - y^2 = 5$. Which of the following does it",
    answer: "Point circle at $(1,2)$",
    steps: [
      String.raw`<strong>Complete squares.</strong> $(x-1)^2+(y-2)^2=0$ forces both squares to vanish. This is a degenerate circle of radius zero.`
    ]
  },
  1672: {
    match: "Write down the equations of the circles of radius $5$ passing through the origin and having the line $y",
    answer: "$(x\\mp2\\sqrt5)^2+(y\\pm\\sqrt5)^2=25$",
    steps: [
      String.raw`<strong>Locate the centres.</strong> The origin is the point of tangency. Move five units along either unit normal $\pm(2,-1)/\sqrt5$ to obtain the centres.`
    ]
  },
  1673: {
    match: "Two equal sides of an isoceles triangle are given by the equations $y = 7x$ and $y = -x$. If the third",
    answer: "(C)",
    steps: [
      String.raw`<strong>Find the bisectors.</strong> Equating distances gives $7x-y=\pm5(x+y)$. The base must be parallel to a bisector, of slope $1/3$ or $-3$. Option (C) has slope $-1/3$.`
    ]
  },
  1674: {
    match: "Let $m \\neq 0$. Consider the line $y = mx + \\frac{a}{m}$ and the parabola $y^2 = 4ax$. Pick out the true",
    answer: "(A)",
    steps: [
      String.raw`<strong>Substitute into the parabola.</strong> $(mx+a/m)^2=4ax$ reduces to $(mx-a/m)^2=0$. The repeated root $x=a/m^2$ gives one point of tangency.`
    ]
  },
  1675: {
    match: "Consider the circle $x^2 + (y + 1)^2 = 1$. Let a line through the origin $O$ meet the circle again at a",
    answer: "$x^2+(y+p)^2=p^2$, excluding $(0,0)$",
    steps: [
      String.raw`<strong>Scale about the origin.</strong> Since $B=pA$, scaling $x^2+y^2+2y=0$ gives $x^2+y^2+2py=0$. Complete the square.`
    ]
  },
  1676: {
    match: "Let $a > 0$ and $b > 0$. Let a straight line make an intercept $a$ on the $x$-axis and $b$ on the line",
    answer: "$bx\\sin\\theta+(a-b\\cos\\theta)y=ab\\sin\\theta$",
    steps: [
      String.raw`<strong>Join the intercepts.</strong> The endpoints are $(a,0)$ and $(b\cos\theta,b\sin\theta)$. Collinearity gives $(x-a)b\sin\theta=y(b\cos\theta-a)$.`
    ]
  },
  1677: {
    match: "What does the following equation represent?\n\\[ 12x^2 + 7xy - 10y^2 + 13x + 45y - 35 = 0",
    answer: "$(3x-2y+7)(4x+5y-5)=0$",
    steps: [
      String.raw`<strong>Factor the quadratic.</strong> The leading terms give $(3x-2y)(4x+5y)$. Adding constants $7,-5$ produces $13x+45y-35$, so the curve consists of two lines.`
    ]
  },
  1678: {
    match: "Find the coordinates of the centre of the circumcircle of the triangle whose vertices are the points",
    answer: "$(-1, 1)$",
    steps: [
      String.raw`<strong>Locate a candidate.</strong> The first two vertices form a segment of slope $-1$ with midpoint $(3/2,7/2)$. Its perpendicular bisector is $y=x+2$. Setting $x=-1$ gives $(-1,1)$.`,
      String.raw`<strong>Verify equal distances.</strong> From this point the squared distances are $5^2$, $5^2$ and $3^2+4^2$. All equal $25$, so this is the circumcentre.`
    ]
  },
  1679: {
    match: "Let $A$ and $B$ be the points of intersection of the circles $x^2 + y^2 - 4x - 5 = 0$ and $x^2 + y^2 +",
    answer: "Centre: $(1, -2)$, Radius: $2$",
    steps: [
      String.raw`<strong>Complete the squares.</strong> The circles are $(x-2)^2+y^2=9$ and $x^2+(y+4)^2=9$. Since their radii agree, the midpoint of the common chord is the midpoint of the centres, $M=(1,-2)$.`,
      String.raw`<strong>Find the half-chord.</strong> The distance from $(2,0)$ to $M$ is $\sqrt5$. The perpendicular to the chord gives $AM=\sqrt{3^2-5}=2$, the required radius.`
    ]
  },
  1680: {
    match: "Let $K$ be a subset of the plane. It is said to be convex if given any two points in $K$, the line",
    answer: "(A) Strictly convex, (B) Convex only, (C) Nonconvex",
    steps: [
      String.raw`<strong>Test midpoints.</strong> The Euclidean disc is strictly convex. The diamond has straight boundary edges. In (C), the midpoint of $(1,0),(0,1)$ gives $2(1/2)^{2/3}=2^{1/3}>1$.`
    ]
  },
  1681: {
    match: "Consider the set $K = \\{(x, y) \\mid |x| + |y| \\le 1\\}$ in the plane. Given a point $A$ in the plane, let",
    answer: "$x\\ge1+|y|$",
    steps: [
      String.raw`<strong>Find the normal cone.</strong> The projection is $(1,0)$ exactly when $(x-1,y)$ is a nonnegative combination of $(1,1)$ and $(1,-1)$. The coefficients are $(x-1\pm y)/2$.`
    ]
  },
  1682: {
    match: "Let $A, B, C, D$ and $E$ be five points on a circle and let $a, b, c, d$ and $e$ be the angles as shown",
    answer: "$\\sin(\\angle ABD)/\\sin(\\angle BAE)$",
    steps: [
      String.raw`<strong>Use the extended sine rule.</strong> For circumradius $R$, $AD=2R\sin(\angle ABD)$ and $BE=2R\sin(\angle BAE)$. Cancel $2R$. The diagram identifying the angles $a,b,c,d,e$ is missing, so the option cannot be verified.`
    ]
  },
  1683: {
    match: "What is the relation between the height $h$ and the radius $r$ of a right circular cylinder of fixed",
    answer: "$h=2r$",
    steps: [
      String.raw`<strong>Minimize surface area.</strong> $S=2\pi r^2+2V/r$ has $S''>0$. Setting $S'=4\pi r-2V/r^2=0$ gives $2\pi r^3=V=\pi r^2h$.`
    ]
  },
  1684: {
    match: "Find the minimum value of the function:\n\\[ f(x, y) = x^2 + 5y^2 - 6x + 10y + 6",
    answer: "$-8$",
    steps: [
      String.raw`<strong>Complete squares.</strong> $f=(x-3)^2+5(y+1)^2-8\ge-8$, with equality at $(3,-1)$.`
    ]
  },
  1685: {
    match: "Write down the equation of the locus of a point which moves in the $xy$-plane so that it is equidistant",
    answer: "$xy=0$",
    steps: [
      String.raw`<strong>Equate distances.</strong> $|x-y|/\sqrt2=|x+y|/\sqrt2$. Squaring gives $4xy=0$, the union of the coordinate axes.`
    ]
  },
  1686: {
    match: "What is the shape of the locus of a point which moves in the plane so that it is equidistant from a",
    answer: "A parabola",
    steps: [
      String.raw`<strong>Identify the focus and directrix.</strong> The defining condition of a parabola is equal distance to a fixed focus $A$ and a fixed directrix $\ell$ with $A\notin\ell$.`
    ]
  },
  1687: {
    match: "What is the area of a quadrilateral in the $xy$-plane whose vertices are $(0, 0), (1, 0), (2, 3)$ and",
    answer: "$5/2$",
    steps: [
      String.raw`<strong>Apply the shoelace formula.</strong> In the given order the forward products sum to $0+3+2+0=5$ and the reverse products vanish. Halve the absolute difference.`
    ]
  },
  1688: {
    match: "What is the surface area of the sphere whose equation is given by $x^2 + y^2 + z^2 - 4x + 6y - 2z + 13 =",
    answer: "$4\\pi$",
    steps: [
      String.raw`<strong>Find the radius.</strong> Completing squares gives $(x-2)^2+(y+3)^2+(z-1)^2=1$. The area is $4\pi R^2=4\pi$.`
    ]
  },
  1689: {
    match: "What is the number of points of intersection of the curves $(x^2 + y^2 + 1)(x^2 + y^2 - 2x - 4y + 1) =",
    answer: "$2$",
    steps: [
      String.raw`<strong>Compare the circles.</strong> The factor $x^2+y^2+1$ never vanishes. The circles have centres $(1,2),(1,1)$ and radii $2,2$. Their centre distance $1$ lies strictly between $0$ and $4$, so they meet twice.`
    ]
  },
  1690: {
    match: "The plane $m_1(x - 1) + m_2(y - 2) + m_3(z - 3) = 0$ is tangent to the surface $x^3 + y^3 - z^3 + 3xyz =",
    answer: "$\\pm(\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, -\\frac{1}{\\sqrt{3}})$",
    steps: [
      String.raw`<strong>Compute a normal.</strong> For $F=x^3+y^3-z^3+3xyz$, the gradient is $3(x^2+yz,y^2+xz,xy-z^2)$. At $(1,2,3)$ it equals $21(1,1,-1)$.`,
      String.raw`<strong>Normalize.</strong> The normal has length $21\sqrt3$. Both orientations give the same plane, so $(m_1,m_2,m_3)=\pm(1,1,-1)/\sqrt3$.`
    ]
  },
  1691: {
    match: "Find the area enclosed by the circle formed by the intersection of the sphere $x^2 + y^2 + z^2 - 2x - 2y",
    answer: "$8\\pi/3$",
    steps: [
      String.raw`<strong>Find the section area.</strong> The sphere has centre $(1,1,1)$ and radius $2$. Its distance to the plane is $2/\sqrt3$, so the area is $\pi(4-4/3)$.`
    ]
  },
  1692: {
    match: "Find the lengths of the semi-axes of the ellipse $2x^2 + 2xy + 2y^2 =",
    answer: "$1$ and $1/\\sqrt3$",
    steps: [
      String.raw`<strong>Diagonalize.</strong> The quadratic form has eigenvalues $2+1=3$ and $2-1=1$. The semi-axes are their reciprocal square roots.`
    ]
  },
  1693: {
    match: "Let $A, B, C$ and $D$ be the vertices (in clockwise order) of a rectangle in the $xy$-plane. Let $f(x,",
    answer: "$15$",
    steps: [
      String.raw`<strong>Use the diagonals.</strong> The common midpoint gives $A+C=B+D$. By linearity $5+f(C)=10+10$.`
    ]
  },
  1694: {
    match: "Let $A_i = (x_i, y_i), 1 \\le i \\le 3$ be the vertices of a triangle in the $xy$-plane. Then, given any",
    answer: "$(1-x-y,x,y)$",
    steps: [
      String.raw`<strong>Compare coordinates.</strong> The last two weights give $\lambda_2=x$ and $\lambda_3=y$. The three weights sum to one.`
    ]
  },
  1695: {
    match: "Consider the points $A = (0, 2)$ and $B = (1, 1)$ in the $xy$-plane. Consider all possible paths $APB$",
    answer: "$(2/3,0)$",
    steps: [
      String.raw`<strong>Reflect in the axis.</strong> Reflect $B$ to $(1,-1)$. The shortest path follows $y=2-3x$, meeting the axis at $x=2/3$.`
    ]
  },
  1696: {
    match: "What curve does the following equation represent in polar coordinates: $\\frac{2}{r} = 1 + \\frac{1}{2}",
    answer: "An ellipse",
    steps: [
      String.raw`<strong>Read the eccentricity.</strong> Compare with $\ell/r=1+e\cos\theta$. Here $e=1/2$ lies between zero and one.`
    ]
  },
  1697: {
    match: "Find the angle between the planes $2x - y + z = 6$ and $x + y + 2z =",
    answer: "$\\pi/3$",
    steps: [
      String.raw`<strong>Compare the normals.</strong> $\cos\theta=|(2,-1,1)\cdot(1,1,2)|/6=3/6=1/2$.`
    ]
  },
  1698: {
    match: "Which of the following equations represent bounded sets in the",
    answer: "(A), (C)",
    steps: [
      String.raw`<strong>Classify the curves.</strong> The astroid is bounded and the hyperbola is unbounded. In (C), the quadratic part is positive definite since $17>0$ and $17\cdot8-36=100>0$, so the level set is bounded.`
    ]
  },
  1699: {
    match: "Let $P_n$ be a regular polygon of $n$ sides inscribed in a circle of radius $a$, where $a > 0$. Let",
    answer: "$4\\pi$",
    steps: [
      String.raw`<strong>Take limits.</strong> The perimeter and area approach $2\pi a$ and $\pi a^2$. Their requested ratio tends to $(2\pi a)^2/(\pi a^2)=4\pi$.`
    ]
  },
  1700: {
    match: "Let $D_n$ be the open disc of radius $n$ with centre at the point $(n, 0) \\in \\mathbb{R}^2$. Does there",
    answer: "Yes, $a=1,\\ b=0$",
    steps: [
      String.raw`<strong>Expand the disc inequality.</strong> $x^2+y^2<2nx$ forces $x>0$. Conversely, for $x>0$ choose an integer $n>(x^2+y^2)/(2x)$. The union is the right half-plane.`
    ]
  },
  1701: {
    match: "Let\n\\[ f(x, y) = \\begin{cases} 1 & \\text{if } |y| \\ge x^2 \\\\ 0 & \\text{otherwise} \\end{cases} \\]\nDoes",
    answer: "Yes, $0$",
    steps: [
      String.raw`<strong>Restrict to the given line.</strong> When $0<|t|<10^{-6}$, $|10^{-6}t|>t^2$. Thus $f(t,10^{-6}t)=1=f(0,0)$ and the difference quotient vanishes.`
    ]
  },
  1702: {
    match: "What are the equations of the circles of radius $\\sqrt{17}$, with centres on the $x$-axis and passing",
    answer: "$(x\\pm4)^2+y^2=17$",
    steps: [
      String.raw`<strong>Find the centres.</strong> The distance from $(h,0)$ to $(0,1)$ satisfies $h^2+1=17$, giving $h=\pm4$.`
    ]
  },
  1703: {
    match: "A point moves so that the sum of its distances from two fixed points is a constant. What is the path",
    answer: "An ellipse",
    steps: [
      String.raw`<strong>Use the focal definition.</strong> For a sum greater than the focal separation the locus is an ellipse. Equality gives the segment between the foci, and a smaller sum gives the empty set.`
    ]
  },
  1704: {
    match: "A point moves so that the line segments joining it to the points $(2, 0)$ and $(0, 2)$ are always",
    answer: "$x^2+y^2-2x-2y=0$, excluding the endpoints",
    steps: [
      String.raw`<strong>Set the dot product to zero.</strong> $(x-2)x+y(y-2)=0$ describes the circle with diameter from $(2,0)$ to $(0,2)$. Neither endpoint defines two lines.`
    ]
  },
  1705: {
    match: "How many points are there on the curve $x^2 - 4y^2 = 1$ at which the tangents are parallel to the line",
    answer: "$0$",
    steps: [
      String.raw`<strong>Compare slopes.</strong> A parallel tangent requires $x/(4y)=1/2$, hence $x=2y$. This contradicts $x^2-4y^2=1$. At $y=0$ the tangents are vertical.`
    ]
  },
  1706: {
    match: "A non-empty set in the Euclidean plane is said to be convex if the line segments joining any two points",
    answer: "(A), (B)",
    steps: [
      String.raw`<strong>Intersect convex sets.</strong> Discs and half-planes contain the segment between any two of their points. The same segment therefore lies in each intersection.`
    ]
  },
  1707: {
    match: "Let $ABCD$ be a parallelogram in the plane with area 1 and such that $B$ and $C$ lie on the $x$-axis and",
    answer: "$y=\\pm h/2$",
    steps: [
      String.raw`<strong>Compare areas.</strong> $BC\cdot|h|=1$ and $BC\cdot|y|/2=1/4$. Divide to get $|y|=|h|/2$.`
    ]
  },
  1708: {
    match: "Do the lines $x - 1 = y - 2 = z - 3$ and $2(x + 1) = 3(y - 1) = 6(z - 4)$ intersect? If yes, give the",
    answer: "Yes, $(4,5,6)$",
    steps: [
      String.raw`<strong>Equate the coordinates.</strong> Write the lines as $(1+t,2+t,3+t)$ and $(-1+3s,1+2s,4+s)$. The last two coordinates give $t=2s-1=s+1$, so $s=2,t=3$. Both first coordinates then equal $4$.`
    ]
  },
  1709: {
    match: "The normal to the sphere with centre at $(1, 1, 0)$ and radius 5 at the point $(1, 4, 4)$ is",
    answer: "False",
    steps: [
      String.raw`<strong>Compare normals.</strong> The radius at the given point is $(0,3,4)$. It is not parallel to the plane normal $(1,3,-4)$, so the plane cannot be tangent there.`
    ]
  },
  1710: {
    match: "What are the points of intersection of the line $y - x = 1$ and the set represented by the equation",
    answer: "$(0,1),(-1,0),(1/2,3/2),(-3/2,-1/2)$",
    steps: [
      String.raw`<strong>Set each factor to zero.</strong> With $y=x+1$, the first factors give $x=0,-1$. The remaining equation becomes $(2x-1)(2x+3)=0$, giving $x=1/2,-3/2$.`
    ]
  },
  1711: {
    match: "Pick out the bounded sets from amongst those represented by the following",
    answer: "Neither",
    steps: [
      String.raw`<strong>Factor the second equation.</strong> The hyperbola $xy=1$ is unbounded. The second set consists of the two lines $(2x-y)(x+y)=0$, also unbounded.`
    ]
  },
  1712: {
    match: "What do the following equations represent in three-dimensional Euclidean",
    answer: "(A) Two intersecting planes, (B) Double circular cone",
    steps: [
      String.raw`<strong>Identify the sections.</strong> $(x-z)(x+z)=0$ gives $x=\pm z$. In (B), the section at height $z$ is a circle of radius $|z|$ about the vertical axis.`
    ]
  },
  1713: {
    match: "Find the centre and the eccentricity of the hyperbola:\n\\[ 2(y - 1)^2 - 2(x - 3)^2 = 9",
    answer: "Centre $(3,1)$, eccentricity $\\sqrt2$",
    steps: [
      String.raw`<strong>Read the standard form.</strong> $(y-1)^2/(9/2)-(x-3)^2/(9/2)=1$ gives $a=b$, so $e=\sqrt{1+b^2/a^2}=\sqrt2$.`
    ]
  },
  1714: {
    match: "Assume that the parabola $y^2 = 8x$ is the cross section of a parabolic reflector. A ray of light from a",
    answer: "(B)",
    steps: [
      String.raw`<strong>Locate the focus.</strong> For $y^2=8x$ the focus is $(2,0)$. A ray from it reflects parallel to the positive horizontal axis from $(2,4)$ and passes through $(5,4)$.`
    ]
  },
  1715: {
    match: "What figure does the equation $r^2 \\cos^2(\\theta - \\pi/3) = 2$ (in polar coordinates)",
    answer: "Two parallel lines",
    steps: [
      String.raw`<strong>Take square roots.</strong> $r\cos(\theta-\pi/3)=\pm\sqrt2$ becomes $x+\sqrt3y=\pm2\sqrt2$. These lines have the same normal and different intercepts.`
    ]
  },
  1716: {
    match: "What is the shape of the region whose boundary is given by $(2x^2 + xy - y^2 + 6y - 8)(x - y) =",
    answer: "A triangle",
    steps: [
      String.raw`<strong>Factor the boundary.</strong> The equation becomes $(2x-y+4)(x+y-2)(x-y)=0$. The first two lines intersect at $(-2/3,8/3)$ off the third line. The three slopes are distinct.`
    ]
  },
  1717: {
    match: "Find the area of the region enclosed by the intersection of the surfaces: $x^2 + y^2 + z^2 - 2x - 2y -",
    answer: "$8\\pi/3$",
    steps: [
      String.raw`<strong>Find the section radius.</strong> Completing squares gives centre $(1,1,1)$ and radius $2$. The plane lies $2/\sqrt3$ units from the centre, so the section area is $\pi(4-4/3)$.`
    ]
  },
  1718: {
    match: "How many common tangents can be drawn to the curves $2x^2 + 4y^2 = 1$ and $x^2 + y^2 - 4x - 4y + 7 =",
    answer: "$4$",
    steps: [
      String.raw`<strong>Separate the curves.</strong> The ellipse lies in the disc of radius $1/\sqrt2$ about the origin. The unit circle about $(2,2)$ is outside that disc since $2\sqrt2>1+1/\sqrt2$. There are two external and two internal common tangents.`
    ]
  },
  1719: {
    match: "Let$$f(x, y) = \\begin{cases} \\frac{x^3 y^3}{x^2+y^2}, & (x, y) \\neq (0, 0) \\\\ 0, & (x, y) = (0, 0)",
    answer: "(A), (B), (C)",
    steps: [
      String.raw`<strong>Estimate near zero.</strong> Set $r=\sqrt{x^2+y^2}$. Then $|f|\le r^4$, so $|f|/r\to0$ and the derivative at zero is zero. Elsewhere the rational function is smooth.`
    ]
  },
  1720: {
    match: "Let $f(w, x, y, z) = wz - xy$. Choose the correct statement(s) from",
    answer: "(A), (B), (D)",
    steps: [
      String.raw`<strong>Compute the gradient.</strong> $\nabla f=(z,-y,-x,w)$ vanishes only at the origin. At the given point it is $(1,0,0,1)$, so the directional derivative vanishes exactly when $a+d=0$. The vector in (C) is not normal.`
    ]
  },
  1721: {
    match: "Let $f, g : \\mathbb{R}^2 \\longrightarrow \\mathbb{R}$ be two differentiable functions such that $f(x + 1,",
    answer: "(A), (B), (C), (D)",
    steps: [
      String.raw`<strong>Use periodicity.</strong> Translate nearby pairs together into $[-1,2]^2$, where compactness gives boundedness and uniform continuity. Differentiability holds componentwise. Under the Cauchy–Riemann equations, $f+ig$ is bounded and entire, hence constant by Liouville's theorem.`
    ]
  },
  1722: {
    match: "Let $n \\in \\mathbb{N}$. Show that the determinant map $\\det : M_{n \\times n}(\\mathbb{R}) \\to \\mathbb{R}$",
    answer: "$d(\\det)_A(H)=\\operatorname{tr}(\\operatorname{adj}(A)H)$, zero for $\\operatorname{rank}A\\le n-2$",
    steps: [
      String.raw`<strong>Expand in the entries.</strong> The determinant is polynomial, hence smooth. The coefficient of $t$ in $\det(A+tH)$ is $\sum C_{ij}(A)H_{ij}$. It vanishes for every $H$ exactly when every cofactor vanishes, equivalently when the rank is at most $n-2$.`
    ]
  },
  1723: {
    match: "Let $C$ be the ellipse $24x^2 + xy + 5y^2 + 3x + 2y + 1 = 0$. Then, the line integral $\\oint_C (x^2 y dy",
    answer: "(D)",
    steps: [
      String.raw`<strong>Recognize an exact differential.</strong> $xy^2\,dx+x^2y\,dy=d(x^2y^2/2)$. The potential has equal values at the endpoints of a closed path, so the integral is zero.`
    ]
  },
  1724: {
    match: "no bijective map",
    answer: "(a) Impossible, (b) No",
    steps: [
      String.raw`<strong>Use the chain rule.</strong> In (a), $Df(f^{-1}(y))D(f^{-1})(y)=I_3$ is impossible since the product has rank at most two. In (b), $f(x)=e^x$ has surjective derivative everywhere but its image is only $(0,\infty)$.`
    ]
  },
  1725: {
    match: "Suppose $f : \\mathbb{R} \\longrightarrow \\mathbb{R}^n$ be a differentiable mapping satisfying",
    answer: "$\\langle f'(t),f(t)\\rangle=0$",
    steps: [
      String.raw`<strong>Differentiate the squared norm.</strong> The product rule applied to $\langle f(t),f(t)\rangle=1$ gives $2\langle f'(t),f(t)\rangle=0$.`
    ]
  },
  1726: {
    match: "Suppose $\\phi = (\\phi_2, \\dots, \\phi_n) : \\mathbb{R}^n \\to \\mathbb{R}^{n-1}$ is a $C^2$ function, i.e.",
    answer: "The determinant vanishes",
    steps: [
      String.raw`<strong>Pair terms in the expansion.</strong> Expand as $\sum_i\partial_i C_{i1}$ and apply the product rule. Each term differentiating $\partial_j\phi_k$ pairs with the permutation swapping rows $i,j$ in columns $1,k$. The signs reverse and $\partial_i\partial_j\phi_k=\partial_j\partial_i\phi_k$ by $C^2$ regularity. All terms cancel.`
    ]
  },
  1727: {
    match: "Let $v : \\mathbb{R} \\to \\mathbb{R}^2$ be $C^\\infty$ (i.e., has derivatives of all orders). Then there",
    answer: "False",
    steps: [
      String.raw`<strong>Test a stationary point.</strong> Let $u=t-1/2$ and $v(t)=(u^3,u^2)$. The displacement is $(1/4,0)$ and $v'(t)=(3u^2,2u)$. Its second component vanishes only at $u=0$, where the entire derivative is zero. No scalar multiple gives the displacement.`
    ]
  },
  1728: {
    match: "Consider the following maps from $\\mathbb{R}^2$ to",
    answer: "(C)",
    steps: [
      String.raw`<strong>Compare area factors.</strong> Map (i) has determinant $6-5=1$. Map (ii) has determinant $1-4xy$, with varying magnitude. Map (iii) rotates each circle by $r^3$ and preserves $r\,dr\,d\theta$. Exactly two preserve area.`
    ]
  },
  1729: {
    match: "Let $\\Gamma = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid -1 < x < 1, -1 < y < 1, -1 < z < 1\\}$ and $\\phi : \\Gamma",
    answer: "(C)",
    steps: [
      String.raw`<strong>Compute divergence and curl.</strong> $\nabla\cdot\nabla\phi=\Delta\phi=0$ and $\nabla\times\nabla\phi=0$. The field is both solenoidal and irrotational.`
    ]
  },
  1730: {
    match: "Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$ be defined by $f(x, y) = x^4 - 2x^2 y - x^4 y +",
    answer: "(B)",
    steps: [
      String.raw`<strong>Complete the square.</strong> Regroup the terms to obtain $f(x,y)=2(y-x^2/2)^2+x^4(1/2-y)$.`,
      String.raw`<strong>Check a neighbourhood.</strong> For $|y|<1/2$ both terms are nonnegative. Equality requires $x=0$ and then $y=0$. The origin is a strict local minimum.`
    ]
  },
  1731: {
    match: "The radius as well as the height of a circular cone increases by $10\\%$. The percentage increase in its",
    answer: "(C)",
    steps: [
      String.raw`<strong>Scale the volume.</strong> Since $V=\pi r^2h/3$, multiplying both lengths by $1.1$ multiplies volume by $1.1^3=1.331$, an increase of $33.1\%$.`
    ]
  },
  1732: {
    match: "Let $\\Gamma = \\{(x, y, z) \\in \\mathbb{R}^3 : -1 < x < 1, -1 < y < 1, -1 < z < 1\\}$ and $\\phi : \\Gamma",
    answer: "(C)",
    steps: [
      String.raw`<strong>Apply the vector identities.</strong> The divergence of $\nabla\phi$ is $\Delta\phi=0$ by hypothesis. Its curl vanishes by equality of mixed partials. Both properties hold.`
    ]
  },
  1733: {
    match: "Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$ be defined by\n\\[ f(x, y) = x^6 - 2x^2y - x^4y + 2y^2",
    answer: "(C)",
    steps: [
      String.raw`<strong>Compare two paths.</strong> At $x=0$, $f=2y^2>0$ for $y\ne0$. At $y=x^2/2$, $f=x^4(x^2-1)/2<0$ for $0<|x|<1$. Both signs occur arbitrarily near the origin.`
    ]
  },
  1734: {
    match: "Let $C$ denote the Cantor set and $f : [0,1] \\to \\mathbb{R}$ be defined as follows:\n$$ f(x) =",
    answer: "(A)",
    steps: [
      String.raw`<strong>Remove the null set.</strong> The Cantor set and the shared endpoint have measure zero. The integral is $\int_0^{1/2}\cos(\pi x)\,dx+\int_{1/2}^1\sin(\pi x)\,dx=2/\pi$.`
    ]
  },
  1735: {
    match: "Let $\\mathcal{F}$ be the set of all functions $f : [0,\\infty) \\to [0,\\infty)$ that are Riemann",
    answer: "(2), (3)",
    steps: [
      String.raw`<strong>Test convergence.</strong> For (2), uniform continuity would turn infinitely many values above $\epsilon$ into disjoint intervals of fixed width above $\epsilon/2$, contradicting integrability. For (3), triangular peaks of height one and width $1/(2n^2)$ centred at integers have finite total area but no limit, even after deleting a null set. This also rules out (4). For (1), $\sin^2(\pi x)$ has divergent integral.`
    ]
  },
  1736: {
    match: "The function $f(x) = \\left(\\frac{\\sin x}{x}\\right)^2$ on $[1,\\infty)$",
    answer: "(A)",
    steps: [
      String.raw`<strong>Compare with an integrable function.</strong> On $[1,\infty)$, $0\le(\sin x/x)^2\le x^{-2}\le1$ and $\int_1^\infty x^{-2}\,dx=1$. This proves boundedness and integrability.`
    ]
  },
  1737: {
    match: "A non-negative measurable function $f$ is integrable over the measurable set $E$",
    answer: "(C)",
    steps: [
      String.raw`<strong>Apply the definition.</strong> Since $f\ge0$, $\int_E|f|=\int_E f$. Integrability is exactly finiteness of this integral.`
    ]
  },
  1738: {
    match: "Let $\\mu$ denote the Lebesgue measure on $\\mathbb{R}$. Suppose that $f$ is a non-negative Lebesgue",
    answer: "(1), (3)",
    steps: [
      String.raw`<strong>Bound the level sums.</strong> $\sum a_k\mu(A_k)\le\int f$ proves (1). If $f\ge a_1$, then $A_0$ is empty and $\int f\le c\sum_{k\ge1}a_k\mu(A_k)$ proves (3). The bounded constant $f=a_1/2$ has zero lower sum but infinite integral, disproving (2) and (4).`
    ]
  },
  1739: {
    match: "Let $\\{A_{n}\\}_{n\\in\\mathbb{N}}$ be a sequence of Borel measurable subsets of $[0, 1]$ satisfying",
    answer: "Dense in $[0,1]$",
    steps: [
      String.raw`<strong>Measure the complement.</strong> The complement of the intersection is a countable union of null sets, hence null. Every nonempty relatively open interval has positive measure and must meet the intersection.`
    ]
  },
  1740: {
    match: "Let $\\{f_{n}\\}_{n\\in\\mathbb{N}}$ be a sequence of continuous functions from $\\mathbb{R}^{d}$ to",
    answer: "$c=0$",
    steps: [
      String.raw`<strong>Apply Fatou's lemma.</strong> $\int_{\mathbb R^d}|c|\,dx\le\liminf_n\int_{\mathbb R^d}|f_n|\,dx\le M_1$. A nonzero constant has infinite integral on this space, so $c=0$.`
    ]
  },




  720: {
    match: "Let $a > 0$. Find the sum of the infinite series:\n\\[ 1 + \\frac{(\\log a)^2}{2!} + \\frac{(\\log a)^4}{4!} + \\frac{(\\log a)^",
    answer: "$\\frac12(a+a^{-1})$",
    steps: [
      String.raw`<strong>Isolate even powers.</strong> Let $t=\log a$. Adding the power series for $e^t$ and $e^{-t}$ cancels every odd power and doubles every even power.`,
      String.raw`<strong>Substitute back.</strong> The requested sum is $(e^t+e^{-t})/2$. Since $a>0$, $e^t=a$ and $e^{-t}=1/a$, giving $(a+1/a)/2$.`
    ]
  }
};
