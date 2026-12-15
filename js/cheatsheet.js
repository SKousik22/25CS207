/* =====================================================================
   COMPLEXITY CHEAT SHEET

   Real reference content, not placeholders - this tab is useful from day one.
   Figures follow Horowitz-Sahni and CLRS for the algorithms in 25CS207.
   n = input size, V = vertices, E = edges, W = knapsack capacity.
   ===================================================================== */
const CHEAT_GROUPS = [
  {
    title: "Searching and sorting",
    unit: "1.2",
    rows: [
      { name: "Linear search",        tech: "Brute force",      best: "O(1)",        avg: "O(n)",         worst: "O(n)",        space: "O(1)",      note: "Works on unsorted data" },
      { name: "Binary search",        tech: "Divide & Conquer", best: "O(1)",        avg: "O(log n)",     worst: "O(log n)",    space: "O(1)",      note: "Needs sorted input; O(log n) stack if recursive" },
      { name: "Merge sort",           tech: "Divide & Conquer", best: "O(n log n)",  avg: "O(n log n)",   worst: "O(n log n)",  space: "O(n)",      note: "Stable; worst case guaranteed" },
      { name: "Quick sort",           tech: "Divide & Conquer", best: "O(n log n)",  avg: "O(n log n)",   worst: "O(n²)",       space: "O(log n)",  note: "Worst case on already-sorted input with poor pivot" },
      { name: "Strassen's matrix multiplication", tech: "Divide & Conquer", best: "O(n^2.81)", avg: "O(n^2.81)", worst: "O(n^2.81)", space: "O(n²)", note: "n^log₂7 ≈ n^2.807, beats the ordinary O(n³)" }
    ]
  },
  {
    title: "Greedy method",
    unit: "1.2",
    rows: [
      { name: "Job sequencing with deadlines", tech: "Greedy", best: "O(n log n)", avg: "O(n²)",       worst: "O(n²)",       space: "O(n)", note: "O(n log n) using disjoint sets" },
      { name: "Fractional knapsack",           tech: "Greedy", best: "O(n log n)", avg: "O(n log n)",  worst: "O(n log n)",  space: "O(1)", note: "Cost is the sort by value/weight ratio" },
      { name: "Prim's MST",                    tech: "Greedy", best: "O(E log V)", avg: "O(V²)",       worst: "O(V²)",       space: "O(V)", note: "O(V²) with a matrix, O(E log V) with a heap" },
      { name: "Kruskal's MST",                 tech: "Greedy", best: "O(E log E)", avg: "O(E log E)",  worst: "O(E log E)",  space: "O(V)", note: "Sort edges, then union-find" }
    ]
  },
  {
    title: "Dynamic programming",
    unit: "2.1",
    rows: [
      { name: "Optimal binary search tree",  tech: "DP", best: "O(n³)",      avg: "O(n³)",      worst: "O(n³)",      space: "O(n²)",    note: "O(n²) with Knuth's optimisation" },
      { name: "Matrix chain multiplication", tech: "DP", best: "O(n³)",      avg: "O(n³)",      worst: "O(n³)",      space: "O(n²)",    note: "n = number of matrices" },
      { name: "0/1 Knapsack",                tech: "DP", best: "O(nW)",      avg: "O(nW)",      worst: "O(nW)",      space: "O(nW)",    note: "Pseudo-polynomial; O(W) space if rolled" },
      { name: "All pairs shortest path",     tech: "DP", best: "O(V³)",      avg: "O(V³)",      worst: "O(V³)",      space: "O(V²)",    note: "Floyd-Warshall; handles negative edges, no negative cycles" },
      { name: "Travelling salesperson",      tech: "DP", best: "O(n²·2ⁿ)",   avg: "O(n²·2ⁿ)",   worst: "O(n²·2ⁿ)",   space: "O(n·2ⁿ)",  note: "Held-Karp; far better than O(n!) brute force" },
      { name: "Longest common subsequence",  tech: "DP", best: "O(mn)",      avg: "O(mn)",      worst: "O(mn)",      space: "O(mn)",    note: "m, n are the two string lengths" },
      { name: "Reliability design",          tech: "DP", best: "O(n·c)",     avg: "O(n·c)",     worst: "O(n·c)",     space: "O(c)",     note: "c = cost budget" }
    ]
  },
  {
    title: "Backtracking",
    unit: "2.2",
    rows: [
      { name: "N-Queens",        tech: "Backtracking", best: "—", avg: "—", worst: "O(n!)",      space: "O(n)",  note: "Pruning cuts this far below n! in practice" },
      { name: "Sum of subsets",  tech: "Backtracking", best: "—", avg: "—", worst: "O(2ⁿ)",      space: "O(n)",  note: "State space tree of all subsets" },
      { name: "Graph colouring", tech: "Backtracking", best: "—", avg: "—", worst: "O(mⁿ·n)",    space: "O(n)",  note: "m = number of colours" },
      { name: "Hamiltonian cycle", tech: "Backtracking", best: "—", avg: "—", worst: "O(n!)",    space: "O(n)",  note: "Tries every vertex ordering" }
    ]
  },
  {
    title: "Branch and bound",
    unit: "2.3",
    rows: [
      { name: "Travelling salesperson (B&B)", tech: "Branch & Bound", best: "—", avg: "—", worst: "O(n²·2ⁿ)", space: "O(2ⁿ)", note: "Reduced cost matrix gives the bound" },
      { name: "0/1 Knapsack (LC B&B)",        tech: "Branch & Bound", best: "—", avg: "—", worst: "O(2ⁿ)",    space: "O(2ⁿ)", note: "Bound from the fractional (greedy) solution" }
    ]
  },
  {
    title: "Disjoint sets",
    unit: "1.1",
    rows: [
      { name: "Find (no optimisation)",            tech: "Disjoint sets", best: "O(1)", avg: "O(n)",    worst: "O(n)",    space: "O(n)", note: "Degenerate tree" },
      { name: "Union by rank + path compression",  tech: "Disjoint sets", best: "O(1)", avg: "O(α(n))", worst: "O(α(n))", space: "O(n)", note: "α is the inverse Ackermann function — under 5 for any real n" }
    ]
  }
];

/* Recurrences solved by the Master theorem: T(n) = aT(n/b) + f(n) */
const MASTER_CASES = [
  { when: "f(n) = O(n^(log_b a − ε))",  then: "T(n) = Θ(n^log_b a)",      label: "Case 1 — leaves dominate" },
  { when: "f(n) = Θ(n^log_b a)",        then: "T(n) = Θ(n^log_b a · log n)", label: "Case 2 — balanced" },
  { when: "f(n) = Ω(n^(log_b a + ε))",  then: "T(n) = Θ(f(n))",           label: "Case 3 — root dominates (needs a·f(n/b) ≤ c·f(n))" }
];

const MASTER_EXAMPLES = [
  { rec: "T(n) = 2T(n/2) + n",      res: "Θ(n log n)", note: "Merge sort — case 2" },
  { rec: "T(n) = 2T(n/2) + 1",      res: "Θ(n)",       note: "Binary tree traversal — case 1" },
  { rec: "T(n) = T(n/2) + 1",       res: "Θ(log n)",   note: "Binary search — case 2" },
  { rec: "T(n) = 7T(n/2) + n²",     res: "Θ(n^2.81)",  note: "Strassen's — case 1" },
  { rec: "T(n) = 9T(n/3) + n",      res: "Θ(n²)",      note: "Case 1" },
  { rec: "T(n) = 3T(n/4) + n log n", res: "Θ(n log n)", note: "Case 3" }
];

/* Asymptotic notation, in one line each */
const NOTATIONS = [
  { sym: "O(g)",  name: "Big oh",     mean: "Upper bound. f(n) ≤ c·g(n) for all n ≥ n₀.",                 use: "Worst case — \"no slower than\"" },
  { sym: "Ω(g)",  name: "Omega",      mean: "Lower bound. f(n) ≥ c·g(n) for all n ≥ n₀.",                 use: "Best case — \"no faster than\"" },
  { sym: "Θ(g)",  name: "Theta",      mean: "Tight bound. c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀.",      use: "When upper and lower bounds match" },
  { sym: "o(g)",  name: "Little oh",  mean: "Strict upper bound. f(n) < c·g(n) for every c > 0.",         use: "Grows strictly slower" }
];

/* Growth rate ladder, slowest to fastest */
const GROWTH = ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)", "O(n³)", "O(2ⁿ)", "O(n!)"];
