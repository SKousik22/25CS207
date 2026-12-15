/* =====================================================================
   CODING EXERCISES  (the "Coding exercises" tab; used when CONFIG.scriptUrl is empty)

   One entry per CLASS SESSION. Add a new one after each class:

     {
       date: "2026-12-14",                 // YYYY-MM-DD (shows as Mon, 14 Dec 2026)
       title: "Merge sort & inversions",   // topic of the session
       items: [
         { title: "Sort an Array", url: "https://leetcode.com/problems/sort-an-array/", note: "Medium" },
         { title: "merge_sort.c", url: "https://drive.google.com/file/d/.../view", type: "code" }
       ]
     }

   Problem links are recognised automatically (LeetCode, Codeforces, HackerRank,
   GeeksforGeeks, CodeChef ...). For your own code files, add type: "code".
   note shows next to the problem; Easy / Medium / Hard get coloured.
   Sessions are numbered by date; the newest shows first on the site.

   The entries below are SAMPLES. Links marked "#" are placeholders.
   ===================================================================== */
const EXERCISES = [
  {
    date: "2026-12-01", title: "Warm-up: loops, arrays and input in C",
    items: [
      { title: "Watermelon", url: "https://codeforces.com/problemset/problem/4/A", note: "Rating 800" },
      { title: "Theatre Square", url: "https://codeforces.com/problemset/problem/1/A", note: "Rating 1000" },
      { title: "Solve Me First", url: "https://www.hackerrank.com/challenges/solve-me-first/problem", note: "Easy" },
      { type: "code", title: "fast_io_template.c", url: "#", note: "scanf/printf template" }
    ]
  },
  {
    date: "2026-12-03", title: "Recurrences and fast exponentiation",
    items: [
      { title: "Pow(x, n)", url: "https://leetcode.com/problems/powx-n/", note: "Medium" },
      { type: "code", title: "power_recursive.c", url: "#" },
      { type: "code", title: "power_iterative.c", url: "#" }
    ]
  },
  {
    date: "2026-12-05", title: "Insertion sort and merge sort",
    items: [
      { title: "Insertion Sort - Part 1", url: "https://www.hackerrank.com/challenges/insertionsort1/problem", note: "Easy" },
      { title: "Sort an Array", url: "https://leetcode.com/problems/sort-an-array/", note: "Medium" },
      { title: "Reverse Pairs", url: "https://leetcode.com/problems/reverse-pairs/", note: "Hard" },
      { type: "code", title: "merge_sort.c", url: "#", note: "Done in class" }
    ]
  },
  {
    date: "2026-12-08", title: "Quick sort and selection",
    items: [
      { title: "Kth Largest Element in an Array", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", note: "Medium" },
      { type: "code", title: "quick_sort_lomuto.c", url: "#" },
      { type: "code", title: "quickselect.c", url: "#" }
    ]
  },
  {
    date: "2026-12-10", title: "Binary search on arrays and answers",
    items: [
      { title: "Binary Search", url: "https://leetcode.com/problems/binary-search/", note: "Easy" },
      { title: "Search in Rotated Sorted Array", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", note: "Medium" },
      { title: "Koko Eating Bananas", url: "https://leetcode.com/problems/koko-eating-bananas/", note: "Medium" },
      { type: "code", title: "binary_search_variants.c", url: "#" }
    ]
  },
  {
    date: "2026-12-14", title: "Greedy: interval scheduling",
    items: [
      { title: "Non-overlapping Intervals", url: "https://leetcode.com/problems/non-overlapping-intervals/", note: "Medium" },
      { title: "Minimum Number of Arrows to Burst Balloons", url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/", note: "Medium" },
      { title: "Jump Game", url: "https://leetcode.com/problems/jump-game/", note: "Medium" },
      { type: "code", title: "activity_selection.c", url: "#" }
    ]
  }
];
