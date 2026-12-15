// Paste this into script.google.com, set FOLDER_ID, then Deploy > Web app.
//
// Expected Drive layout (names are up to you, numbers keep the order):
//   Main folder
//   ├── Module 1 - Foundations              <- each folder here is a MODULE
//   │   ├── Unit 1.1 - Asymptotic Notation  <- each folder inside is a UNIT
//   │   │   ├── Lecture 1 Notes.pdf
//   │   │   ├── Slides.pptx
//   │   │   ├── growth.py
//   │   │   └── links.txt                   <- videos, LeetCode, GfG, blogs (one per line)
//   │   └── Unit 1.2 - Recurrences
//   ├── Module 2 - Divide and Conquer
//   ├── Coding Exercises                    <- the Coding exercises tab (one folder per class session)
//   │   ├── 2026-12-05 - Merge sort         <- date first (YYYY-MM-DD or DD-MM-YYYY), then the topic
//   │   │   ├── merge_sort.c
//   │   │   └── links.txt                   <- LeetCode / Codeforces / HackerRank / GfG problems
//   │   └── 2026-12-08 - Quick sort
//   ├── Lab Programs                        <- the Lab programs tab (one file per program)
//   │   ├── 01 - Quick and merge sort.c
//   │   └── 02 - Linear and binary search.c
//   └── Question Papers                     <- the Question papers tab (one folder per year)
//       ├── 2024-25
//       │   ├── Mid-1.pdf
//       │   └── End Sem.pdf
//       └── 2023-24
//
// links.txt (or a Google Doc named "links"), one link per line:
//   Title | URL | optional note
//   Two Sum | https://leetcode.com/problems/two-sum/ | Easy
//   video: Lecture 3 recording | https://youtu.be/xxxx | 47 min
//   https://www.geeksforgeeks.org/merge-sort/           (title is taken from the link)
// Lines starting with # are ignored.

const FOLDER_ID = '1U3zo44EH4tczjOASvQ6jdFttNHkaVGL9';
const CACHE_SECONDS = 1800;           // Drive is re-read at most every 30 min; add ?refresh=1 to the /exec URL to update now

// ---------- Assignment tracker ----------
// One Google Sheet per section. The id is the long part of the sheet's URL:
// https://docs.google.com/spreadsheets/d/THIS_PART/edit
// Add tab: 'Sheet name' if the marks are not on the first tab.
//
// Sheet layout (row 1 = headings):
//   Roll No | Name | A1: Sorting | A2: Recurrences | ... | Remarks (optional)
//   MAX     |      | 10          | 10              |       <- optional row with maximum marks
//   23CS101 | Asha | 9           | NS              |       <- a number = marks; blank/NS/AB = not submitted;
//                                                           other text (e.g. Pending) = submitted, not graded
// Columns named Total, Email, S.No, Section, PIN, Phone etc. are ignored.
const MARK_SHEETS = [
  { section: 'Section 8',  id: '1cVwwgSTmQvkB8zAoW8SC9_m9wfFDpON5226-yi5yDkg' },
  { section: 'Section 16', id: '1aZ5LlNAOHNT75t1u-hCwmYQzucBJoqqnhey9sTBhpvw' }
];

function doGet(e) {
  var p = (e && e.parameter) || {};

  // --- Assignment tracker lookup ---
  if (p.roll !== undefined) return json(lookupRoll(p.roll));

  // --- Course data ---
  var cache = CacheService.getScriptCache();
  var fresh = p.refresh;
  var body = fresh ? null : cache.get('course');
  if (!body) {
    body = JSON.stringify(build());
    if (body.length < 100000) cache.put('course', body, CACHE_SECONDS);
  }
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function build() {
  const root = DriveApp.getFolderById(FOLDER_ID);
  const modules = [];
  // Loose files in the top folder (syllabus, marks sheets...) are NOT modules; only Module folders are.
  const exercises = [], labs = [], papers = [];
  folders(root).forEach(function (mf) {
    const fname = mf.getName().trim();
    if (/^(coding\s*)?(exercises|practice)$/i.test(fname)) {
      folders(mf).forEach(function (sf) { exercises.push({ title: sf.getName(), items: readItems(sf, true) }); });
      return;
    }
    // "Lab Programs" folder: one file per program, named "01 - Quick sort.c"
    if (/^lab(\s*programs?|s)?$/i.test(fname) || /^practicals?$/i.test(fname)) {
      readItems(mf, true).forEach(function (it) { labs.push(it); });
      return;
    }
    // "Question Papers" folder: one subfolder per year, files named "Mid-1.pdf"
    if (/^(question\s*)?papers?$/i.test(fname) || /^previous\s*papers?$/i.test(fname)) {
      folders(mf).forEach(function (yf) {
        papers.push({ year: yf.getName(), items: readItems(yf, true) });
      });
      const loose = readItems(mf, false);
      if (loose.length) papers.push({ year: 'Other', items: loose });
      return;
    }
    const units = [];
    const own = readItems(mf, false);
    if (own.length) units.push({ title: 'General', items: own });
    folders(mf).forEach(function (uf) {
      units.push({ title: uf.getName(), items: readItems(uf, true) });
    });
    modules.push({ title: mf.getName(), units: units });
  });
  return { modules: modules, exercises: exercises, labs: labs, papers: papers,
           updated: new Date().toISOString() };
}

function folders(parent) {
  const out = [], it = parent.getFolders();
  while (it.hasNext()) out.push(it.next());
  return out.sort(byName);
}

function readItems(folder, deep) {
  const files = [], links = [], it = folder.getFiles();
  while (it.hasNext()) {
    const f = it.next(), name = f.getName(), mime = f.getMimeType();
    if (/^links(\.txt)?$/i.test(name)) { links.push.apply(links, parseLinks(readText(f))); continue; }
    if (mime === 'application/vnd.google-apps.shortcut') continue;
    // marks sheets / spreadsheets are never course materials
    if (mime === 'application/vnd.google-apps.spreadsheet' || /\.(xlsx|xls|csv)$/i.test(name)) continue;
    files.push({ kind: 'file', id: f.getId(), name: name, mimeType: mime, size: f.getSize(),
                 modifiedTime: f.getLastUpdated().toISOString(), url: f.getUrl() });
  }
  files.sort(byName);
  let items = files.concat(links);
  if (deep) folders(folder).forEach(function (sub) { items = items.concat(readItems(sub, true)); });
  return items;
}

function readText(f) {
  if (f.getMimeType() === MimeType.GOOGLE_DOCS) return DocumentApp.openById(f.getId()).getBody().getText();
  return f.getBlob().getDataAsString();
}

function parseLinks(text) {
  return text.split(/\r?\n/).map(function (l) { return l.trim(); })
    .filter(function (l) { return l && l.charAt(0) !== '#'; })
    .map(function (line) {
      const p = line.split('|').map(function (s) { return s.trim(); });
      let title = p[0], url = p[1] || '', note = p.slice(2).join(' | ');
      if (!/^https?:\/\//i.test(url)) {
        if (!/^https?:\/\//i.test(title)) return null;
        note = p.slice(1).join(' | '); url = title; title = '';
      }
      let type = '';
      const m = title.match(/^(notes|slides|code|video|practice|reading|link)\s*:\s*/i);
      if (m) { type = m[1].toLowerCase(); title = title.slice(m[0].length); }
      return { kind: 'link', type: type, title: title, url: url, note: note };
    })
    .filter(Boolean);
}

function byName(a, b) {
  const x = a.getName ? a.getName() : a.name, y = b.getName ? b.getName() : b.name;
  return x.localeCompare(y, undefined, { numeric: true, sensitivity: 'base' });
}

// ---------- Assignment tracker lookup: returns only one student's row ----------
function lookupRoll(roll) {
  var norm = function (v) { return String(v || '').replace(/\s+/g, '').toUpperCase(); };
  var want = norm(roll);
  if (!want) return { error: 'Enter your roll number.' };
  for (var k = 0; k < MARK_SHEETS.length; k++) {
    var s = MARK_SHEETS[k];
    if (!s.id || /^SPREADSHEET_ID/.test(s.id)) continue;
    var book = SpreadsheetApp.openById(s.id);
    var sheet = s.tab ? book.getSheetByName(s.tab) : book.getSheets()[0];
    if (!sheet) continue;
    var rows = sheet.getDataRange().getDisplayValues();
    if (rows.length < 2) continue;
    var head = rows[0].map(function (h) { return String(h).trim(); });
    var find = function (re) { return head.findIndex(function (h) { return re.test(h); }); };
    var rollCol = find(/^roll/i), nameCol = find(/^(student\s*)?name$/i);
    var remCol = find(/^(remarks?|comments?)$/i);
    if (rollCol < 0) continue;
    var ignore = /^(total|email|e-mail|pin|password|phone|mobile|contact|s\.?\s*no\.?|sl\.?\s*no\.?|section|sr\.?\s*no\.?)$/i;
    var isMax = function (r) { return /^max$/i.test(String(r[rollCol]).trim()); };
    var maxRow = rows.find(isMax);
    // the MAX row is not a student, so it must never be returned as one
    var row = rows.slice(1).find(function (r) { return !isMax(r) && norm(r[rollCol]) === want; });
    if (!row) continue;
    var assignments = [];
    head.forEach(function (h, i) {
      if (!h || i === rollCol || i === nameCol || i === remCol || ignore.test(h)) return;
      assignments.push({ title: h, value: String(row[i]).trim(), max: maxRow ? String(maxRow[i]).trim() : '' });
    });
    return {
      found: true, section: s.section, roll: row[rollCol], name: nameCol >= 0 ? row[nameCol] : '',
      remarks: remCol >= 0 ? row[remCol] : '', assignments: assignments,
      updated: DriveApp.getFileById(s.id).getLastUpdated().toISOString()
    };
  }
  return { found: false };
}

