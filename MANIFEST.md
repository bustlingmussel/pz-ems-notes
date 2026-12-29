# PZ EMS Notes - Project Manifest

This file describes what the app is, how it works, and how to change it. Read it before making any edit. It is separate from `manifest.webmanifest`, which is only the installable-app (PWA) descriptor.

## 1. What the app is

A single-page, offline, dark-theme web app for writing EMS roleplay notes for Project Zomboid. The user marks injuries and treatments on a body diagram, and the app writes three copyable text fields in a fixed style:

- **Treatment**: a date/time line, a vitals line, then an arrival sentence followed by the treatment sentences.
- **Medicine used**: a supply list such as `1x Suture Needle, 2x Bandages, 1x Dose Painkillers`.
- **Clinical notes**: a CT scan note when needed and a return note.

It is used mostly on an Android phone. Everything must work offline, with touch-friendly controls and copy buttons.

## 2. Hosting and files

- Repository: `bustlingmussel/pz-ems-notes`, branch `main`, served by GitHub Pages at `https://bustlingmussel.github.io/pz-ems-notes/`.
- `index.html`: the whole app (HTML, CSS, JS in one file). All app changes go here.
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: installable-app data and icons.
- `sw.js`: service worker. Network first, falls back to its cache, so a new `index.html` is picked up when the device is online. If you add a new file the app needs, add it to the `F` list in `sw.js`.
- `CHANGELOG.md`: one entry per app version.
- `README.txt`: first-time install steps.
- `pz_ems_notes.html`: an old stray copy of the app. It is unused.

## 3. How the app works

### Data

All data is stored in the browser's `localStorage`:

- `pzems_v1`: `{cur, pts[]}`. Each patient has `id, name, dt, gdt, bt, don, ts, bvm, hbm, heavy, off, sy{}, am, ho, at{}, v{pulse,bp,hb,bv}, parts{}, meds{}, tx, sp, cn, tE, sE, cE, pend{}, eb{}, lg`. `heavy` and `off` are the breathing heavily and off color symptoms (older fields); the other symptoms live in `sy`. `am` is the arrival method (`amb`, `walk`, `fu`) and `ho` the destination (`RGH`, `FC`); missing values mean ambulance and RGH. `don` is the Donated blood checkbox and `ts` the Test strip checkbox (missing means off). `bvm` and `hbm` remember whether the blood volume and the haemoglobin were away from their defaults (5000 and 15) the last time the text was refreshed (see Test strip). `at` remembers which symptom triggers were active last time (see Symptoms). `pend`, `eb` and `lg` drive the edited-text highlights (see Edited text highlights). `meds` maps a medicine id to a count or checkbox value (for example `pain: 2`, `ivabx: 1`, `ogt: true`); ids that are no longer in `MEDS` are ignored. `load()` also deletes the leftover vitamins entries (`meds.vit` and `meds.vit_o`) from every saved patient, drops any `pend` entry that is not a key in the current format (see Edited text highlights), and the app saves once at startup so the cleanup is stored. Each part in `parts` is `{i:{injuries}, c:{poultice and replace-bandage ticks}}`.
- `pzems_cal`: `{r, g, k}`, the saved game-clock calibration (see section 4).

`tE`, `sE` and `cE` are "user edited" flags for Treatment, Medicine used and Clinical notes. When a flag is set, the app stops overwriting that field until the user taps Regenerate.

Export backup and Import backup write and read a JSON file `{app:'pzems', data, cal}`.

### Defaults

A new patient (`newPatient()`) starts with the default vitals (pulse 62, BP 124/82, Hb 15, V 5000), arrival Ambulance to RGH, no symptoms, no blood donation, no test strip, no injuries and no medicines. Pressing + New (and Reset on an existing patient) also calls `resetUI()`, which puts every collapsible section back to its default open or closed state and hides the recalibration panel. Each `<details>` element records its default in `data-def` (captured when the page loads; the Medicine subcategories get theirs when they are drawn, with Non-emergency medicine defaulting to closed). Any new collapsible section is covered automatically, as long as its default is the `open` attribute in the HTML or the `collapsed` flag in `MEDS`. Switching between existing patients does not reset the sections.

### Page layout

Top to bottom, each block is a collapsible card (`<details class="card">`) except the patient picker and the status line:

1. Patient picker (dropdown, + New, Delete).
2. **Patient Info** (closed by default), with four subcategories that are all open by default (see below).
3. **Treatment** (open by default): the body diagram and the selected part's injury options panel.
4. **Medicine** (closed by default), with subcategories that are open by default except Non-emergency medicine, which is closed (see Medicine panel).
5. **MDT** (open by default): the Treatment text field, the Medicine used field and the Clinical notes field together, each with its own Copy button.
6. **Tools** (closed by default): Regenerate, Reset, Recalibrate, Export backup, Import backup and the recalibration panel.
7. The status message line (`#msg`), kept outside the Tools card so copy and backup messages stay visible when Tools is closed.
8. The version footer.

Naming note: the card called Treatment is the diagram and injury options. The Treatment text field (the generated text) lives inside MDT. "MDT" means the generated Treatment text, Medicine used and Clinical notes together.

### Patient Info panel

Four collapsible subcategories, in this order, all open by default:

- **Patient name & date**: patient name, date & time, game date & time.
- **Vitals**: a two-column grid of label-over-control cells, left column then right column, row by row: Pulse and Blood pressure (systolic, with the "Blood pressure" label); Haemoglobin and the diastolic number (its label slot holds a thin line instead of text, `.bpl`, so the two numbers read as one stacked blood pressure and the row height is unchanged); Blood volume and Blood type (a full-width dropdown with the "Compatible: ..." hint directly under it, hidden when no blood type is set); then the Test strip and Donated blood checkboxes side by side, styled like the Symptoms checkboxes.
- **Symptoms**: unconscious, breathing heavily, coughing, bleeding, in pain, limping, nauseous, running fever, off color. The order is deliberate (airway/breathing/circulation first, then complaints) and is the order they appear in the treatment sentence. The list is the `SY` array.
- **Arrival**: arrival method dropdown (Ambulance default, Walk in, Follow up) and destination dropdown (Riverside General Hospital default = `RGH`, Fallas Clinic = `FC`).

### Symptoms and auto-checks

Symptoms are plain checkboxes the user can always change. `autoSym()` runs at the start of every `refreshOut()` and checks a box once when its trigger switches from off to on: unconscious when adrenaline count > 0, in pain when painkiller doses > 0, bleeding when any part has a laceration or abrasion (fractures, glass and bullets count, because they imply those), limping when a thigh (femur) or shin (tibia/fibula) is fractured. It never unchecks anything. If the user unchecks a box while its trigger is still on, it stays unchecked until the trigger turns off and on again. Records saved before this feature get their `at` filled from the current state without auto-checking anything.

### Test strip

The Test strip checkbox follows the same pattern. `refreshOut()` compares the blood volume with its default 5000 and the haemoglobin with its default 15, and ticks Test strip once when either moves away from its default. The two values are tracked separately (`bvm`, `hbm`). The user can still tick and untick it freely; after an untick it stays unticked until that value has gone back to its default and been changed again. A patient with no `bvm` or `hbm` yet (saved before this feature) only has it recorded, so nothing is ticked retroactively.

The Test strip also controls what the vitals line of the treatment text shows (see Treatment text).

### Edited text highlights

When the user edits Treatment, Medicine used or Clinical notes by hand, that field stops following the generated text (`tE`, `sE`, `cE`). So that this is never silent, `refreshOut()` compares each edited field's newly generated text with the previously generated text (`lg`, saved per patient). If a change would alter it, the control that caused the change is added to that field's pending list (`pend.tx`, `pend.sp`, `pend.cn`) and the screen shows it:

- The edited field gets an orange border (class `need`, set by `showPend()`).
- The change itself gets the class `chg`, painted by `paintChg()`: a checkbox turns orange (and its label text gets an orange highlight), and a number field, stepper or dropdown gets an orange outline and its label is highlighted. An injury or poultice change also outlines that body part on the diagram, and highlights the option in the part panel while that part is selected.

The pending list holds keys, not text. Key formats: `id:<element id>` (vitals inputs, blood type, Test strip, Donated blood, arrival dropdowns, game date), `m:<medicine id>` (stepper), `mc:<medicine id>` (checkbox), `mo:<medicine id>` (its dropdown), `sy:<symptom id>`, `k:<part id>:<injury>`, `c:<part id>:<poultice or replace-bandage option>`, and `x:other` when no control can be named (it keeps the border but highlights nothing). Keys come from a capture-phase listener on `document` (`whyOf()` and the `WHY` variable) that names the control the user just touched. `WHY` is cleared after each refresh and on a zero-delay timer, so a stale key cannot leak into a later automatic refresh.

A field's highlights are cleared when the field is not edited (Regenerate clears the edited flags), when the generated text equals the user's text, or when it equals the generated text the user's edit started from (`eb`, recorded at the first keystroke). A control stays highlighted while any edited field still lists it. `paintChg()` removes every `chg` class and repaints from the pending lists, and it runs at the end of `showPend()` and after `drawSym()`, `drawMeds()`, `drawBody()` and `drawPanel()`, so highlights survive redraws and show up when a body part is selected later. New saved fields for this feature default to empty, so older patients and backups work without migration.

### Body diagram and injuries

- The diagram is an SVG. Patient's left is the diagram's right.
- Parts: head, neck, upper torso, lower torso, groin, and left/right upper arm, forearm, hand, thigh, shin, foot.
- Selecting a part shows its name with the bone underneath in small text (Head -> Skull, Neck -> Cervical spine, Upper torso -> Ribs, Lower torso -> Lumbar spine, Groin -> Pelvis, Upper arm -> Humerus, Forearm -> Radius/ulna, Hand -> Wrist, Thigh -> Femur, Shin -> Tibia/fibula, Foot -> Ankle).
- Injury toggles per part: bruising, abrasion, laceration, fracture, burn, bullet, glass, infection, bandage removal, suture removal, plaster cast removal.
- Rules (in `eff()`): glass and bullet imply laceration; fracture implies abrasion; infection only counts when the part has a wound or a bandage removal; a part can hold several conditions.
- Poultice options: comfrey under Fracture, plantain under Laceration and under Burn, wild garlic under Infection. Each poultice checkbox sits under its injury row and is always shown and usable, whether or not that injury is ticked. A poultice ticked while its injury is not present is a standalone poultice (`eff().px`): it gets its own treatment sentence and counts in the supplies. Unticking an injury does not clear its poultice. Bandage removal can include replacing the bandage (that tick is not a poultice and still clears when bandage removal is unticked).
- Plaster casts apply only to limb parts. Head, neck, torso and groin cannot take a cast.
- In the part panel, a disabled injury row dims only its own checkbox, so a poultice under it stays readable.

### Supplies (Medicine used)

- One bandage per part with a laceration, abrasion, burn or bandage replacement.
- One suture needle per laceration.
- Poultices count separately and supplement bandages. Each ticked poultice counts once, including standalone ones (a part with standalone plantain under both Laceration and Burn counts two).
- One plaster cast per eligible fracture.
- Removals do not count as wounds or use supplies.
- Test strip adds `1x Haemoglobin Test Strip` after the medicine lines.
- A blood donation adds `1x Sterile Syringe` and then `1x Empty Blood Bag` at the very end.

### Treatment text

The vitals line is `P: 62, BP: 124/82` by default. When Test strip is ticked it becomes `P: 62, BP: 124/82, Hb: 15, V: 5000`, so haemoglobin and blood volume only appear when a test strip was used.

After the date line and vitals line, the sentences are built in this order by `gen()`:

0. Arrival sentence: `PT <transported by ambulance | presented> to <RGH | FC> <and admitted to ER | requesting treatment | for follow-up>, <symptoms>.` Ambulance gives `transported by ambulance` and `and admitted to ER`; Walk in gives `presented` and `requesting treatment`; Follow up gives `presented` and `for follow-up`. Checked symptoms are written as a list with an Oxford comma: `PT transported by ambulance to RGH and admitted to ER, unconscious, bleeding, and in pain.` With no symptoms the comma and list are omitted. The sentence is always present. When Donated blood is ticked the sentence becomes `PT presented to RGH requesting blood donation.` whatever the arrival method, with no symptoms attached; the symptoms move to their own sentence (see the donation line below).
1. Removals and bandage replacements.
2. Infection groups, merged across injury types.
3. Glass, bullet, laceration and burn treatment, then abrasions. Abrasions that sit on a cast-eligible fracture are not listed here, because the fracture sentence covers their bandage.
4. Fractures. Non-cast parts with comfrey get `Comfrey poultice applied to skull fracture.` Cast-eligible fractures get one sentence per treatment set: `Both femurs, lower leg bones, and ankles fractured, administered comfrey poultices, bandages, and plaster casts for each.` Items in the list: comfrey poultices (only if applied), bandages (only if the fracture's abrasion is the part's bandage source, so not when a laceration or burn on the same part already supplies it), and plaster casts. `for each` is added when more than one part is in the set, and items go singular when only one part is. Parts with different comfrey/bandage/infection status become separate sentences. Then `Additional fracture observed on skull.` for non-cast parts.
4b. Standalone poultices (ticked without their injury), one sentence per kind in this order: `Comfrey poultice applied to left thigh.`, `Plantain poultices applied to head and neck.`, `Wild garlic poultice applied to neck.` Body parts are listed with `names()`.
5. Bruising.
6. Fluids and blood: `Fluid resuscitation performed with saline solution, blood transfused with O-.`
7. Single-item medicine sentences, each its own sentence: `Adrenaline shot administered for resuscitation.` (several: `Two adrenaline shots administered for resuscitation.`), `First dose of IV antibiotics administered for sepsis.` (second dose likewise), `Third dose of IV antibiotics administered, sepsis cured.`, `Stomach pump performed with orogastric tube.`, and `Provided lemongrass to treat food poisoning.` (the same sentence for any lemongrass dose count).
8. Dose medicines, grouped by dose count and listed from the lowest count up: `Administered one dose each of painkillers and sleeping pills and two doses each of antibiotics.` This covers painkillers, antibiotics, beta blockers and every non-emergency medicine except lemongrass.
9. Mobility aids (wheelchair, crutches).

Donation line: when Donated blood is ticked, the treatment body is split into two lines. The first line is the donation: `PT presented to RGH requesting blood donation. PT's O+ blood taken, no issues.` (with no blood type set, `PT's blood taken, no issues.`). If there are any symptoms or any other treatment sentences, they go on a second line after it so it is clear they are not related to the donation. That line starts with the symptoms as `PT unconscious, bleeding, and in pain.` (the symptom list goes through `jn()`), followed by steps 1 to 9 above. With no symptoms and no other treatment there is no second line. The Test strip has no treatment sentence; it only adds its supply line and the Hb and V values in the vitals line.

Wording that is intentionally fixed:

- **Lists of three or more always use an Oxford comma** (`A, B, and C`); lists of two use only `and` (`A and B`). This applies everywhere text is generated: symptoms, body parts, bones, removals, treatments, medicines and the return note. The shared `jn()` helper does this, and `names()` calls it. Any new list must go through `jn()`, or follow the same rule if it is built by hand (as the fracture treatment list and the return note are). Hard-coded phrases follow it too (`stitched, bandaged, and treated with plantain poultice`). The Medicine used supply list is an inventory list with no `and` and is not affected.
- Infected wound with no poultice: `infection treated with sterilized bandage`.
- Infection with wild garlic: `infection treated with wild garlic poultice`.
- No comma between an injury phrase and its action unless the existing code already adds one. Example: `Laceration on left forearm stitched, infection treated with sterilized bandage.`
- Vitals line: `P: 62, BP: 124/82` (commas between items), with `, Hb: 15, V: 5000` appended only when Test strip is ticked.
- Game date line: `July 29th 1997, 3:00 PM`. Any game year above 1997 is written as `1997.X`, where X is the years past 1997 (1998 -> `1997.1`, 1999 -> `1997.2`). Only the treatment line does this; the game date field and the clock keep the real year.
- Bone names: hand fracture = wrist, foot fracture = ankle, singular for one side (`Left wrist fractured`). When left and right are both selected they merge as `both ...` using the plural in `BASES[...].bp`: wrists, ankles, femurs, humeri, forearm bones, lower leg bones. When every item in a list is a pair, `both` is said once (`Both femurs, lower leg bones, and ankles`). Non-paired bones keep the side prefix (`Right wrist and left femur`). Other body-part wording (`both hands`, `both thighs`) comes from `names()`.
- In the three text fields the patient is always `PT`, never `patient`. (Interface labels such as "Patient name" keep the full word.)

The Medicine used list follows the same order as the treatment text.

### Medicine panel

A collapsible card, closed by default. Inside it, each type is its own collapsible subcategory (`details.msub`). All are open by default except Non-emergency medicine, which is closed (it carries `collapsed:true` in `MEDS`). The contents come from the `MEDS` array:

- **Emergency medicine**: adrenaline shot, painkillers, antibiotics, beta blockers.
- **Blood & fluids**: blood bag, saline solution, IV antibiotics, orogastric tube.
- **Mobility aids**: wheelchair, crutches.
- **Non-emergency medicine**: sleeping pills, antidepressants, antacid tablets, antiparasitic tablets, cold and flu tablets, diarrhea medication, fiber supplement, heartburn medication, laxative, probiotic supplement, stomach cramp medication, lemongrass.

`drawMeds()` remembers which subcategories were open or closed and restores that after a redraw (for example when the blood type changes or another patient is selected). Adrenaline shot and the dose medicines use up/down steppers; the rest use checkboxes. The blood bag dropdown lists only red-cell-compatible types for the patient's blood type (`BT_OK`). `-` means no type set, which shows all eight. `optSel()` picks the shown type: a type the user chose by hand (`meds.blood_o`) if it is still in the list, otherwise the patient's own blood type, otherwise the first type in the list. Adrenaline is stored as a count in `meds.adren`; older records stored `true`, which is read as 1.

IV antibiotics is a stepper with its own labels (`lbl`) and a maximum (`max`): None, First dose, Second dose, Third dose (stored as 0 to 3 in `meds.ivabx`). Steppers use `max` when it is set and 20 otherwise. The treatment sentence is `First dose of IV antibiotics administered for sepsis.` (second likewise) and `Third dose of IV antibiotics administered, sepsis cured.` Only one dose is given at a time, so the supply line is always `1x Dose IV Antibiotics`, whichever dose is selected. The orogastric tube is a checkbox (`meds.ogt`) with the sentence `Stomach pump performed with orogastric tube.` and supply line `1x Orogastric Tube`. Lemongrass is a normal stepper (`meds.lemon`) but, like adrenaline, is flagged `sep:1` so it gets its own sentence; its supply line is `1x Dose Lemongrass` or `2x Doses Lemongrass`.

### Clinical notes

Built in this order (symptoms are no longer written here; they go in the arrival sentence):

- If any fracture is on a part that cannot take a cast: `PT advised to contact radiology to schedule CT scan.` (`CT scans` when more than one such part).
- If the IV antibiotic dose is the first or second (the app treats IV antibiotics as meaning sepsis is present; there is no separate sepsis switch): `PT instructed to avoid smoking during recovery.` The third dose (sepsis cured) does not add it.
- The return note: `PT advised to return in a few days for bandage, suture, and plaster cast removal.` It names every removal present (bandage, suture, plaster cast), using an Oxford comma for three and `and` for two. The time is the longest present: bandage = `a few hours`, suture = `a couple days`, plaster cast = `a few days`.

## 4. Game clock

The in-game date comes from a real-time estimate, not from the game.

- Hard-coded reference: `REF_REAL` and `REF_GAME`, plus a default `RATE` (game minutes per real minute).
- Recalibrate > Set computes `k = (entered game time - REF_GAME) / (now - REF_REAL)`, saves `{r: now, g: entered, k}`, and the estimate then uses `k`. A rate outside 0.5-20, or a calibration within 30 minutes of the reference, keeps the previous rate.
- Restore default clears the saved calibration.
- When the user reports a new real-time/game-time pair, update the three constants in `index.html` and bump the version.

## 5. Instructions for future changes

### Version and changelog

- Every change to `index.html` bumps the version in the footer (`<div id="ver">vX.Y.Z</div>`) and adds an entry at the top of `CHANGELOG.md`. Use a patch bump for fixes and a minor bump for new features.
- Documentation-only changes do not bump the app version.

### Coding rules

- Keep it one self-contained file with no external requests, dark theme only, mobile first.
- Keep copyable output plain text. No invented wording. If a wording rule is unclear, ask.
- Lists of three or more items in any generated text use an Oxford comma (see the wording rules in section 3).
- Keep the startup order intact. `let S=load();` must run after `CAL` and `estGame()` are defined, because creating a new patient calls `estGame()`. Moving it earlier breaks the whole app on a fresh browser.
- New saved fields must have safe defaults, because older saved patients and old backups will not have them. A new field should also be set explicitly in `newPatient()`.
- Do not rename `pzems_v1` or `pzems_cal` without a migration. When a saved id is retired (like vitamins), remove its leftovers in `load()`.
- Report status in the page's `#msg` line instead of relying only on `alert()`. Keep `#msg` outside any collapsible card so messages stay visible.
- Any new control that changes the generated text should be nameable by `whyOf()` (a `data-` attribute it already reads, or an entry in `WHYID`) and findable by `paintChg()`, so the edited-text highlight can mark it. Any new function that redraws controls should call `paintChg()` at its end.

### Testing before pushing

1. Extract the main `<script>` and run `node --check` on it.
2. Run it with a small DOM stub in Node (the stub needs `document.addEventListener`, and element objects with `classList`, `closest` and `querySelector` if the highlights are being checked), once with empty storage and once with a real backup file, and call `gen()` for each patient. For wording changes, also run sample injury sets (one side, both sides, mixed bones, comfrey, infection, fracture with laceration, non-cast fractures, removals, each arrival method, symptoms, standalone poultices, new medicines, lemongrass, each IV antibiotic dose, blood donation with and without a blood type and with and without symptoms or other treatment, test strip on and off, lists of two and of three or more) and read the output. For the edited-text highlights, set `WHY` to a key such as `mc:saline`, change a value, call `refreshOut()` and check `pend` and the `need` and `chg` classes.
3. Do not claim a feature works on the phone unless it was actually run there.

### Publishing

- Push changes to `main` with `index.html` and `CHANGELOG.md` (plus `MANIFEST.md` when the docs change). One commit is preferred, but a push with all three files is too large to send in one call, so push them as separate commits. GitHub Pages redeploys in a minute or two. Ask the user to close and reopen the app twice so the service worker loads the new copy, and check the footer version.
- The GitHub connector adds one trailing newline to pushed files. To verify a push, compare the file's git blob SHA with `sha1("blob <bytes>\0" + content + "\n")`.
- Every push needs the user's approval first. The confirmation must list every file in the push, with the same arguments as the real call.

## 6. Known limits

- Records live only in the browser that created them. Different devices or sites have separate data, so use Export and Import backup to move them.
- The game clock is an estimate. The rate drifts whenever the game is paused, closed, or sped up (for example while sleeping).
- The blood compatibility table follows standard red-cell rules and is not confirmed as an in-game mechanic.
