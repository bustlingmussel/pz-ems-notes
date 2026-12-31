# PZ EMS Notes - Project Manifest

This file describes what the app is, how the code is laid out, and how to change it. Read it before making any edit. How the app behaves (data, patient list, text generation, medicines, highlights, game clock) is in MANIFEST-behavior.md, which is also required reading before changing behavior. This file is separate from `manifest.webmanifest`, which is only the installable-app (PWA) descriptor.

## 1. What the app is

A single-page, offline, dark-theme web app for writing EMS roleplay notes for Project Zomboid. The user marks injuries and treatments on a body diagram, and the app writes three copyable text fields in a fixed style:

- **Treatment**: a date/time line, a vitals line, then an arrival sentence followed by the treatment sentences.
- **Medicine used**: a supply list such as `1x Suture Needle, 2x Bandages, 1x Dose Painkillers`.
- **Clinical notes**: a CT scan note when needed and a return note.

It is used mostly on an Android phone. Everything must work offline, with touch-friendly controls and copy buttons.

## 2. Hosting and files

- Repository: `bustlingmussel/pz-ems-notes`, branch `main`, served by GitHub Pages at `https://bustlingmussel.github.io/pz-ems-notes/`.
- `index.html`: the page markup, the version footer, and the `<script>` and stylesheet tags. It holds no logic.
- `style.css`: all styles.
- The app code is split into six classic scripts, loaded in this order:
  - `core.js`: the `$` helper, section defaults and `resetUI()`, the storage key, `selPart`, the clock calibration (`CAL`, `estGame()`), the patient list helpers (`autoLabel()`, `plabel()`, `byNew`, `arcN()`), `newPatient()`, `load()`, `save()`, `cur()`, and `let S=load()`.
  - `data.js`: injury lists, `BASES`, `PARTS` and the body layout, bone names, `jn()`, the symptom list `SY`, the medicine list `MEDS`, and the blood compatibility table `BT_OK`.
  - `gen.js`: `eff()`, `names()`, `medTexts()` and `gen()`, which build the three text fields.
  - `highlights.js`: the edited-text highlight system (`WHY`, `whyOf()`, `paintChg()`, `showPend()`) and `refreshOut()`, which ends by calling `labelRefresh()`.
  - `ui.js`: the drawing code (`drawSym()`, `autoSym()`, which also does the non-exclusive swaps, `drawMeds()`, `showBT()`, `drawBody()`, `drawPanel()`, `nameShow()`, `labelRefresh()`, `drawTop()`, `renderAll()`).
  - `main.js`: `initCal()` and `initMeds()`, all event wiring (including Archive, the Name field focus and blur handlers, and the two on-demand loaders), `copyText()`, Export and Import backup, service worker registration, and the startup calls.
- Two on-demand scripts are not in the `index.html` script list. `main.js` loads each one the first time its button is tapped, and each is self-contained (it injects its own styles and defines one `window` function):
  - `viewer.js`: opened by tapping the version footer (`#ver`). A full-screen overlay with three tabs (Changelog, Manifest, Behavior) that fetch `CHANGELOG.md`, `MANIFEST.md` and `MANIFEST-behavior.md` on demand and show them with light formatting. Defines `window.openViewer`.
  - `patients.js`: opened by the Archived (n) button in Tools. A searchable full-screen list of archived patients, with expandable month-and-year groups and Restore and Delete. Defines `window.openArchive`. Both delete buttons use `deletePatient()` in `main.js`, which keeps one deleted record in memory for Undo delete.
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: installable-app data and icons.
- `sw.js`: service worker. It precaches the app shell, notes, and exact URLs of the required assets in a versioned cache. Versioned assets use an exact cached copy first; other requests try the network first. Only app-page navigation can fall back to `index.html`. When changing a resource URL, update the precache list to match.
- `CHANGELOG.md`: the newest entries. `CHANGELOG-archive.md`: older entries (1.9.1 and earlier).
- `MANIFEST.md` (this file) and `MANIFEST-behavior.md`.
- `README.txt`: first-time install steps.
- `pz_ems_notes.html`: an old stray copy of the app. It is unused.

## 3. Code layout rules

- The scripts are plain (not modules), so top-level `const`, `let` and `function` names are shared between files. The order in `index.html` is the order they run, so a file can only use at load time what an earlier file defined. Functions that are only called later (from events or from `main.js`) can live in any file. The on-demand scripts use the shared names (`S`, `cur`, `save`, `renderAll`, `plabel`, `byNew`, `arcN`, `$`) at call time.
- Keep the startup order intact. `core.js` must define `CAL` and `estGame()` before `newPatient()` is used, and `let S=load()` stays after them, because creating a new patient calls `estGame()`. Moving it earlier breaks the whole app on a fresh browser.
- `main.js` runs last and calls `initCal()`, `initMeds()` and `renderAll()`. Anything that needs the page to be drawn belongs there or after it.
- New medicines, symptoms, injuries and body parts go in `data.js`. Wording changes go in `gen.js`. New drawing code goes in `ui.js`. New listeners go in `main.js`. Rarely used screens should be on-demand scripts like `viewer.js` and `patients.js`, so the main files stay small.
- Each script tag in `index.html` carries `?v=<app version>`. When a file changes, bump the version in all the tags (and the stylesheet tag), so a changed file is never served from a stale browser cache. The `viewer.js` and `patients.js` tags are created in `main.js`, so their `?v=` is bumped there when those files change. Keep `VERSION` in `sw.js` in sync with the app version and update the on-demand URLs in its precache list whenever their loader versions change. The service worker matches cached asset URLs including their query strings.
- The viewer only understands the simple Markdown these notes use: `#` to `###` headings, `-` bullets (an indented bullet is shown slightly inset), `**bold**`, `` `code` ``, and plain paragraphs. Numbered lines show as plain paragraphs, and tables, links and nested numbering are not supported. Keep the three notes files within that.

## 4. Instructions for future changes

### Version and changelog

- Every change to app code or markup bumps the version in the footer (`<div id="ver">vX.Y.Z</div>`) and in the `?v=` of every script and stylesheet tag in `index.html`, and adds an entry at the top of `CHANGELOG.md`. Use a patch bump for fixes and a minor bump for new features.
- Keep about the newest four to six entries in `CHANGELOG.md`. When it grows past that, move the oldest entries into `CHANGELOG-archive.md`.
- Documentation-only changes do not bump the app version.

### Coding rules

- Keep it self-contained with no external requests, dark theme only, mobile first.
- Keep copyable output plain text. No invented wording. If a wording rule is unclear, ask.
- Lists of three or more items in any generated text use an Oxford comma (see the wording rules in MANIFEST-behavior.md).
- New saved fields must have safe defaults, because older saved patients and old backups will not have them. A new field should also be set explicitly in `newPatient()`.
- Do not rename `pzems_v1` or `pzems_cal` without a migration. When a saved id is retired (like vitamins), remove its leftovers in `load()`.
- The open patient (`S.cur`) must never be an archived one. Anything that archives, deletes or restores patients must pick the new current patient from the non-archived ones with `byNew`, and create a blank patient if none are left (see MANIFEST-behavior.md).
- Report status in the page's `#msg` line instead of relying only on `alert()`. Keep `#msg` outside any collapsible card so messages stay visible.
- Any new control that changes the generated text should be nameable by `whyOf()` (a `data-` attribute it already reads, or an entry in `WHYID`) and findable by `paintChg()`, so the edited-text highlight can mark it. Any new function that redraws controls should call `paintChg()` at its end.
- The user's terms for automatic changes: a "non-exclusive swap" changes another control once, when its trigger turns on, and the user can then change it back by hand. An "exclusive" rule disables the conflicting control instead (see `drawPanel()`). Build a non-exclusive swap in `autoSym()` and remember its trigger in `pt.at`, so it fires only when the trigger turns on. For a record that has been refreshed before, a trigger the record has not seen yet is only recorded, never applied.

### Testing before pushing

1. Run `node --check` on each script.
2. Run the scripts in the load order inside one Node `vm` context with a small DOM stub (the stub needs `document.addEventListener`, `getElementById` returning element objects with `classList`, `closest` and `querySelector`, and a fake `localStorage`), once with empty storage and once with a real backup file. Call `gen()` for each patient. When code is moved between files, also run the original single script the same way and compare the outputs; they must be identical.
3. For wording changes, also run sample injury sets (one side, both sides, mixed bones, comfrey, infection, fracture with laceration, non-cast fractures, removals, each arrival method, symptoms, standalone poultices, new medicines, lemongrass, each IV antibiotic dose, blood donation with and without a blood type and with and without symptoms or other treatment, test strip on and off, lists of two and of three or more) and read the output. For the edited-text highlights, set `WHY` to a key such as `mc:saline`, change a value, call `refreshOut()` and check `pend` and the `need` and `chg` classes.
4. For patient list changes, test the order and labels, archiving the open patient, archiving every patient, restoring, deleting the last active patient, and loading saved data whose current patient is archived or where every patient is archived.
5. Do not claim a feature works on the phone unless it was actually run there.

### Publishing

- Push to `main`. Send only the files that changed, plus `index.html` (the version footer and `?v=` tags) and `CHANGELOG.md`, in a single push so there is one approval. Add `MANIFEST.md` or `MANIFEST-behavior.md` in the same push when the docs change, as long as the push is not too large for one call (about 50 KB has worked). If it is too large, push the changed script files first, then `index.html` and `CHANGELOG.md` last, because `index.html` is what makes the app load them.
- GitHub Pages redeploys in a minute or two. Ask the user to close and reopen the app twice so the service worker loads the new copy, and check the footer version.
- The GitHub connector adds a trailing newline to pushed files that do not end in one. To verify a push, list the repository files and compare each file's git blob SHA with `sha1("blob <bytes>\0" + content)` (content ending in one newline).
- Every push needs the user's approval first. The confirmation must list every file in the push, with the same arguments as the real call.

## 5. Known limits

- Records live only in the browser that created them. Different devices or sites have separate data, so use Export and Import backup to move them.
- The game clock is an estimate. The rate drifts whenever the game is paused, closed, or sped up (for example while sleeping).
- The blood compatibility table follows standard red-cell rules and is not confirmed as an in-game mechanic.
