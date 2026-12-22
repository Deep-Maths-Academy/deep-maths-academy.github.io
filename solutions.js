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
  }
};
