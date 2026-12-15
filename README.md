# Course Materials Website (II-II, Instructor: Kousik Samanta)

The site has three tabs:

* **Course materials**: each Module is a table card and each Unit a subtable inside it, holding notes,
  slides, code, videos and readings or blogs.
* **Coding exercises**: one table per class session (newest first) with that day's practice problems
  (LeetCode, Codeforces, HackerRank, GfG, CodeChef …) and your C code from class.
* **Assignment tracker**: a student types a roll number and sees their weekly assignment marks.

## Files
| File | What it is |
|---|---|
| `index.html`, `css/style.css`, `js/app.js` | The website (no need to edit) |
| `js/config.js` | Course name, semester, instructor, Drive script URL |
| `js/content.js` | Modules, units and links, typed by hand (used when no Drive URL is set) |
| `js/exercises.js` | Class sessions for the Coding exercises tab, typed by hand (used when no Drive URL is set) |
| `js/exercises-tab.js` | Coding exercises page (no need to edit) |
| `js/labs.js` | The 13 lab programs from the syllabus — add your C code links here |
| `js/papers.js` | Previous years' question papers, and the unit names used on the badges |
| `js/cheatsheet.js` | Complexity tables, Master theorem, asymptotic notation — already filled in |
| `js/extra-tabs.js` | Lab programs, Question papers and Cheat sheet pages (no need to edit) |
| `apps-script/Code.gs` | Optional backend that reads your Google Drive folder |
| `google-sites-embed.html` | Everything in one file, for Google Sites (Insert > Embed > Embed code) |
| `js/tracker.js` | Assignment tracker page (no need to edit) |
| `marks-sheet-template.csv` | Starting layout for a section's marks sheet (File > Import in Google Sheets) |
| `assets/favicon.svg` | Tab icon |

You can add material in either of two ways.

---

## Option A: type it into `js/content.js` (simplest)

```js
{
  title: "Divide and Conquer",                 // Module
  units: [
    {
      title: "Merge Sort & Quick Sort",        // Unit
      items: [
        { title: "Lecture 3 Notes", url: "https://drive.google.com/file/d/…/view" },
        { title: "Lecture 3 recording", url: "https://youtu.be/…", note: "47 min" },
        { title: "Sort an Array", url: "https://leetcode.com/problems/sort-an-array/", note: "Medium" },
        { title: "Merge Sort", url: "https://www.geeksforgeeks.org/merge-sort/" }
      ]
    }
  ]
}
```

* The **type** is detected from the link: YouTube/NPTEL → Video, LeetCode/GfG problems/Codeforces/HackerRank/CodeChef → Practice,
  GitHub/Colab → Code, Google Slides or `.pptx` → Slides, `.pdf`/Google Docs → Notes, Wikipedia/Medium/GfG articles/blogs → Reading.
  To set it yourself, add `type: "notes" | "slides" | "code" | "video" | "practice" | "reading" | "link"`.
* `note` goes into the Details column. Notes that start with *Easy*, *Medium* or *Hard* are coloured.
* `url: "#"` shows the row as **Soon** (a placeholder).
* A unit with no items shows "Materials for this unit will be posted here."
* Modules and units are numbered automatically (Module 2, Unit 2.1 …).
* **Course at a glance** is built from this same list, so there is nothing separate to keep in step.
  Each module card opens into its units, and each unit into its topics, in the order you wrote them here.
  Clicking a topic opens Course materials, expands its module and highlights that row for a moment.
  Those rows have their own links too (`#t-<module>-<unit>-<topic>`), so you can send a student
  straight to one item.

## Option B: load straight from Google Drive

1. In Drive, make a main folder laid out like this:
   ```
   DAA 2026-27/
   ├── Module 1 - Foundations/
   │   ├── Unit 1.1 - Asymptotic Notation/
   │   │   ├── Lecture 1 Notes.pdf
   │   │   ├── Big-O Slides.pptx
   │   │   ├── growth_rates.py
   │   │   └── links.txt
   │   └── Unit 1.2 - Recurrences/
   └── Module 2 - Divide and Conquer/
   ```
   Folder numbers set the order. "Module 1 -" and "Unit 1.1 -" are stripped from the displayed titles.
   Files placed directly in a module folder appear under a "General" unit.
   Share the main folder as "Anyone with the link: Viewer" (or your college domain only).
2. **Links go in `links.txt`** (or a Google Doc named `links`) inside the unit folder, one per line:
   ```
   # Title | URL | optional note
   Two Sum | https://leetcode.com/problems/two-sum/ | Easy
   video: Lecture 3 recording | https://youtu.be/xxxx | 47 min
   https://www.geeksforgeeks.org/merge-sort/
   ```
   A line that is just a URL gets its title from the link. Start a title with `video:`, `practice:` and so on to set the type.
3. Go to script.google.com > New project. Paste `apps-script/Code.gs` and set `FOLDER_ID` (the last part of the folder's URL).
4. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Approve the prompt and copy the URL.
5. Paste that URL into `scriptUrl` in `js/config.js`.

The script caches results for 5 minutes. To see new uploads immediately, open the web app URL once with `?refresh=1` on the end.
If you change Code.gs later: Deploy > Manage deployments > Edit > New version.

## Coding exercises (per class session)

Practice problems live here, not in Course materials. Add one session after each class.

**Typed by hand** in `js/exercises.js`:

```js
{
  date: "2026-12-14",                       // YYYY-MM-DD
  title: "Greedy: interval scheduling",
  items: [
    { title: "Jump Game", url: "https://leetcode.com/problems/jump-game/", note: "Medium" },
    { title: "Watermelon", url: "https://codeforces.com/problemset/problem/4/A", note: "Rating 800" },
    { type: "code", title: "activity_selection.c", url: "https://drive.google.com/file/d/…/view" }
  ]
}
```

**From Google Drive**: inside the main folder, make a folder named `Coding Exercises`, and inside it one folder
per class, named with the date first: `2026-12-14 - Greedy` (or `14-12-2026 - Greedy`, or `Session 12 - Greedy`).
Drop that day's `.c` files in it and list the problems in a `links.txt`, one per line, exactly as for units:

```
Jump Game | https://leetcode.com/problems/jump-game/ | Medium
Watermelon | https://codeforces.com/problemset/problem/4/A | Rating 800
```

* Sessions are numbered by date, the newest is shown first, and today's session gets a **Today** badge.
* The platform is detected from the link, and students can filter by it. Code files can be viewed or downloaded.
* You can link students straight to one session: `yoursite/#session-12`.

## Lab programs

`js/labs.js` already holds all 13 programs from the syllabus PRACTICES sections, tagged with the unit
and the technique. The only thing missing is your code: replace `url: "#"` with a link to the `.c` file
(Drive, GitHub, anywhere). Add `input: "..."` if you want a sample-input file button next to it.

From Drive instead: make a folder called **Lab Programs** (or **Practicals**) and drop one file per
program in it, named so they sort correctly — `01 - Quick and merge sort.c`, `02 - ...`.

## Question papers

`js/papers.js` holds one entry per paper. The `units` list is what drives the filter chips, so a student
revising Backtracking can pull up every paper that covered it:

```js
{ year: "2024-25", exam: "Mid-2", units: ["2.1", "2.2", "2.3"], url: "https://..." }
```

Unit codes are `1.1` Introduction, `1.2` D&C and Greedy, `2.1` Dynamic Programming,
`2.2` Backtracking, `2.3` Branch & Bound and NP-Completeness. Their display names live in
`UNIT_NAMES` in the same file.

From Drive instead: make a folder called **Question Papers**, one subfolder per year
(`2024-25`), and put the PDFs inside (`Mid-1.pdf`, `End Sem.pdf`).

## Cheat sheet

This tab is the one that needs nothing from you — `js/cheatsheet.js` is already filled with the time
and space complexity of all 24 algorithms in the course, the three Master theorem cases with six
worked recurrences, the four asymptotic symbols and the growth-rate ladder. Figures follow
Horowitz-Sahni and CLRS. Edit the file if you teach a bound differently.

## Assignment tracker

The **Assignment tracker** tab lets a student enter a roll number and see which weekly assignments they've completed,
the marks for each and their totals. The marks come from your Google Sheets, one per section. The script sends back
**only that student's row**, so the sheets themselves stay private: don't share them publicly.

1. **Make one sheet per section** (import `marks-sheet-template.csv` to start). Row 1 holds the headings:

   | Roll No | Name | A1: Sorting | A2: Recurrences | … | Remarks |
   |---|---|---|---|---|---|
   | MAX | | 10 | 10 | | |
   | 23CS101 | Asha Roy | 9 | NS | | |

   * Add a new column each week for the new assignment. The heading is shown as the assignment's name.
     Lab records work the same way — just name the column, e.g. `Lab Record 3`.
   * The **MAX** row (optional) gives the maximum marks, used for "40 / 80" and the percentage.
   * In a student's cell, a **number** = marks (counted as completed); **blank, NS, AB or -** = not submitted;
     **any other text** such as *Pending* or *Late* = submitted but not graded yet.
   * **Remarks** (optional) is shown under the student's table.
   * Columns named Total, Email, PIN, Phone, S.No or Section are ignored, so you can keep them for yourself.
2. **Connect the sheets.** In `apps-script/Code.gs`, set the two ids in `MARK_SHEETS`. The id is the long part of
   the sheet URL, `https://docs.google.com/spreadsheets/d/<id>/edit`. Add `tab: 'Tab name'` if the marks aren't on
   the first tab. If you aren't using the Drive materials feature, you can leave `FOLDER_ID` as it is.
3. **Deploy** as in Option B, step 4 (or Manage deployments > Edit > New version if it's already deployed).
   Approve the new permission for Google Sheets.
4. **Paste the web app URL** into `trackerUrl` in `js/config.js`. It can be the same URL as `scriptUrl`.

Edits to the sheet show up on the site immediately; there's no caching for marks.
Students can link straight to the tracker with `yoursite/#tracker`.

## Syllabus download button

A **Syllabus** button sits under the stats in the header. It stays hidden until you give it a link:

1. Put the syllabus PDF in your Drive folder (the same one as the materials is fine).
2. Right-click it > **Share** > **Anyone with the link** > Viewer, then **Copy link**.
3. Paste it into `syllabusUrl` in `js/config.js`:

   ```js
   syllabusUrl: "https://drive.google.com/file/d/<file-id>/view",
   ```

To make it download straight away instead of opening Drive's preview, use this form instead:
`https://drive.google.com/uc?export=download&id=<file-id>`.

## Reference books

The numbered list at the bottom of the page comes from `books` in `js/config.js`. Add, remove or
reword entries there; the section hides itself if the list is empty.

## Hosting
* **GitHub Pages / Netlify:** upload the whole folder.
* **Google Sites:** `google-sites-embed.html` already contains copies of `config.js` and `content.js` near the bottom
  (look for `const CONFIG` and `const CONTENT`). Edit them there, then paste the whole file into Insert > Embed > Embed code.
