/* =====================================================================
   COURSE CONTENT  (used when CONFIG.scriptUrl is empty)

   One entry per MODULE, each with its UNITS, each with its ITEMS.
   An item needs a title and a url. Everything else is optional:

     { title: "Lecture 3 Notes", url: "https://drive.google.com/..." }
     { type: "video", title: "Lecture 4 recording", url: "https://youtu.be/...", note: "48 min" }

   type is worked out from the link if you leave it out
   (YouTube = video, LeetCode/GfG problems = practice, .pdf = notes, GitHub = code ...).
   You can always set it yourself: notes, slides, code, video, practice, reading, link.
   note shows in the Details column.
   Practice problems (LeetCode, Codeforces, GfG ...) go in js/exercises.js instead,
   so they appear in the Coding exercises tab, organised by class session.

   The entries below are SAMPLES. Links marked "#" are placeholders.
   ===================================================================== */
const CONTENT = [
  /* ============ MODULE 1 : UNIT 1 ============ */
  {
    title: "Module 1 – Introduction, Divide & Conquer and Greedy",
    units: [
      {
        title: "Unit 1 – Foundations of Algorithm Analysis",
        items: [
          { type: "notes", title: "Expressing Algorithms: Pseudo-code and Flowcharts", url: "https://drive.google.com/file/d/108WOd5CTBvBJlv9pi420Yc62z2keSlSu/view?usp=sharing" },
          { type: "notes", title: "Performance analysis – space & time complexity", url: "https://drive.google.com/file/d/1uDK9nX82Zylz4__iHmPdKizRT63rw7wY/view?usp=drive_link" },
          { type: "notes", title: "Asymptotic notations – Big-O, Ω, Θ", url: "https://drive.google.com/file/d/1OR4taI0UTH2WVHJX1LzoOj4u7WeNbVFR/view?usp=drive_link" },
          { type: "notes", title: "Probabilistic Analysis and Randomized Algorithms", url: "https://drive.google.com/file/d/1Ki4_kiBCs8iFSF2iKvo3onKrf1TbjnIZ/view?usp=drive_link" },
          { type: "notes", title: "Substitution method", url: "#" },
          { type: "notes", title: "Recurrence tree method", url: "#" },
          { type: "notes", title: "Master's theorem", url: "#" },
          { type: "notes", title: "Disjoint sets", url: "#" },


           {type: "blog", title: "Space Complexity and Auxiliary Space", url: "https://www.geeksforgeeks.org/dsa/g-fact-86/"},
           {type: "blog", title: "How are variables stored in and retrieved from a program stack?", url: "https://cs.stackexchange.com/questions/76871/how-are-variables-stored-in-and-retrieved-from-the-program-stack"}
        ]
      },
      /* ============ MODULE 1 : UNIT 2 ============ */
      {
        title: "Unit 2 – Divide & Conquer and Greedy",
        items: [
          { type: "slides", title: "Divide and conquer – Introduction", url: "#" },
          { type: "slides", title: "Binary search", url: "#" },
          { type: "slides", title: "Merge sort", url: "#" },
          { type: "slides", title: "Quick sort", url: "#" },
          { type: "slides", title: "Strassen's matrix multiplication", url: "#" },
          { type: "slides", title: "Greedy method – General approach", url: "#" },
          { type: "slides", title: "Job sequencing with deadlines", url: "#" },
          { type: "slides", title: "Fractional knapsack", url: "#" },
          { type: "slides", title: "Minimum spanning tree", url: "#" }
        ]
      }
    ]
  },
  /* ============ MODULE 2 : UNIT 1 ============ */
  {
    title: "Module 2 – DP, Backtracking & Branch and Bound",
    units: [
      {
        title: "Unit 1 – Dynamic Programming",
        items: [
          { type: "slides", title: "Dynamic programming – General method", url: "#" },
          { type: "slides", title: "Optimal binary search trees", url: "#" },
          { type: "slides", title: "Matrix chain multiplication", url: "#" },
          { type: "slides", title: "0/1 Knapsack", url: "#" },
          { type: "slides", title: "Reliability design", url: "#" },
          { type: "slides", title: "All pairs shortest path (Floyd-Warshall)", url: "#" },
          { type: "slides", title: "Travelling salesman problem", url: "#" },
          { type: "slides", title: "Longest common subsequence", url: "#" }
        ]
      },
      /* ============ MODULE 2 : UNIT 2 ============ */
      {
        title: "Unit 2 – Backtracking",
        items: [
          { type: "slides", title: "Backtracking – General method", url: "#" },
          { type: "slides", title: "N-Queens problem", url: "#" },
          { type: "slides", title: "Sum of subsets", url: "#" },
          { type: "slides", title: "Graph colouring", url: "#" },
          { type: "slides", title: "Hamiltonian cycle", url: "#" }
        ]
      },
      /* ============ MODULE 2 : UNIT 3 ============ */
      {
        title: "Unit 3 – Branch & Bound and NP-Completeness",
        items: [
          { type: "slides", title: "Branch and Bound – Introduction", url: "#" },
          { type: "slides", title: "Branch and Bound for Travelling Salesperson", url: "#" },
          { type: "slides", title: "0/1 Knapsack by Branch and Bound", url: "#" },
          { type: "slides", title: "Basic concepts – Classes P and NP", url: "#" },
          { type: "slides", title: "Non-deterministic algorithms", url: "#" },
          { type: "slides", title: "Classes NP-Hard and NP-Complete", url: "#" },
          { type: "slides", title: "NP-Hard problems – Catalogue & reductions", url: "#" },
          { type: "slides", title: "The Clique decision problem", url: "#" },
          { type: "slides", title: "Cook's theorem – SAT is NP-Complete", url: "#" }
        ]
      }
    ]
  }
];
