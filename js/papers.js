/* =====================================================================
   QUESTION PAPERS

   One entry per paper:
     year    "2024-25"           - papers are grouped by this, newest first
     exam    "Mid-1" | "Mid-2" | "End Sem" | "Supplementary" | anything you like
     units   ["1.1", "1.2"]      - which units it covers; drives the unit filter
     url     link to the PDF ("#" shows Soon)
     note    optional, e.g. "with solutions" or "60 marks"

   Unit codes: 1.1 Introduction · 1.2 D&C and Greedy · 2.1 Dynamic Programming
               2.2 Backtracking · 2.3 Branch & Bound and NP-Completeness

   The entries below are SAMPLES showing the usual exam pattern. Replace the
   "#" links with your own files, or load them from Drive (see README).
   ===================================================================== */
const QPAPERS = [
  { year: "2025-26", exam: "Mid-1",    units: ["1.1", "1.2"],                      url: "#" },
  { year: "2025-26", exam: "Mid-2",    units: ["2.1", "2.2", "2.3"],               url: "#" },
  { year: "2025-26", exam: "End Sem",  units: ["1.1", "1.2", "2.1", "2.2", "2.3"], url: "#" },

  { year: "2024-25", exam: "Mid-1",    units: ["1.1", "1.2"],                      url: "#" },
  { year: "2024-25", exam: "Mid-2",    units: ["2.1", "2.2", "2.3"],               url: "#" },
  { year: "2024-25", exam: "End Sem",  units: ["1.1", "1.2", "2.1", "2.2", "2.3"], url: "#" },
  { year: "2024-25", exam: "Supplementary", units: ["1.1", "1.2", "2.1", "2.2", "2.3"], url: "#" },

  { year: "2023-24", exam: "Mid-1",    units: ["1.1", "1.2"],                      url: "#" },
  { year: "2023-24", exam: "Mid-2",    units: ["2.1", "2.2", "2.3"],               url: "#" },
  { year: "2023-24", exam: "End Sem",  units: ["1.1", "1.2", "2.1", "2.2", "2.3"], url: "#" }
];

/* Unit names for the filter chips and the badges on each paper. */
const UNIT_NAMES = {
  "1.1": "Introduction",
  "1.2": "D&C and Greedy",
  "2.1": "Dynamic Programming",
  "2.2": "Backtracking",
  "2.3": "Branch & Bound, NP"
};
