/* ===== Edit this file for course settings. No API keys needed. ===== */
const CONFIG = {
  courseTitle: "Design and Analysis of Algorithms",
  classTag:    "25CS207 · II-II (2nd Year, 2nd Semester) · Winter 2026-27",
  instructor:  "Kousik Samanta",
  office: "NB-420 · N-Block · VFSTR",

  // Where the materials come from:
  //  - Leave scriptUrl empty to use js/content.js (type your modules, units and links there).
  //  - Or paste your Google Apps Script web app URL to load the Drive folder
  //    (Module folders > Unit folders > files + links.txt). See README.md.
  
  scriptUrl:   "https://script.google.com/macros/s/AKfycbxX-iqNYBo6kMnP-AfEWR-Lxk7RP_frNa8usLmsMKoJ_csv-JeyvO6-hphSl4DEi-a_/exec",

  // Assignment tracker: the Apps Script web app URL that reads your marks sheets.
  // It can be the same deployment as scriptUrl (set MARK_SHEETS in Code.gs).
  // Leave empty to show sample data.
  trackerUrl:  "https://script.google.com/macros/s/AKfycbxX-iqNYBo6kMnP-AfEWR-Lxk7RP_frNa8usLmsMKoJ_csv-JeyvO6-hphSl4DEi-a_/exec",

  // Syllabus PDF download link (Google Drive "anyone with link" sharing URL).
  // The syllabus file should be in the same Drive folder. Paste the direct link here.
  syllabusUrl: "https://drive.google.com/uc?export=download&id=1kWv9xy1eu5xS-rJ9yWA2rES9Rtvi0O7K",
  // Reference books shown at the bottom of the page.
  books: [
    "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein, \"Introduction to Algorithms\", 3rd Edition, MIT Press, 2009.",
    "Ellis Horowitz and Sartaj Sahni, \"Fundamentals of Computer Algorithms\", 1st Edition, Computer Science Press, 1978 (Galgotia Publications, Indian reprint)."
  ]
};
