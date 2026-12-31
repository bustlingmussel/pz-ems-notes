# PZ EMS Notes - How the app behaves

This file describes the data the app stores, what each part of the page does, and how the three text fields are built. It is the companion to MANIFEST.md (files, code layout and how to make changes). Read both before editing.

## 1. How the app works

### Data

All data is stored in the browser's `localStorage`:

- `pzems_v1`: `{cur, pts[]}`. Each patient has `id, name, dt, gdt, bt, don, ts, bvm, hbm, heavy, off, sy{}, am, ho, ar, at{}, au{}, v{pulse,bp,hb,bv}, parts{}, meds{}, tx, sp, cn, tE, sE, cE, pend{}, eb{}, lg`. `heavy` and `off` are the breathing heavily and off color symptoms (older fields); the other symptoms live in `sy`. `am` is the arrival method (`amb`, `walk`, `fu`) and `ho` the destination (`RGH`, `FC`); missing values mean ambulance and RGH. `don` is the Donated blood checkbox and `ts` the Test strip checkbox (missing means off). `ar` is true for an archived patient (missing means not archived; see Patient list and archive). `bvm` and `hbm` remember whether the blood volume and the haemoglobin were away from their defaults (5000 and 15) the last time the text was refreshed (see Test strip). `at` remembers which symptom triggers were active last time, plus the triggers of the non-exclusive swaps (`xunc`, `xamb`, `xdon`, `xrem`, `xiv`), and `au` remembers which symptoms the app ticked on its own (see Symptoms and auto-checks and Non-exclusive swaps). `pend`, `eb` and `lg` drive the edited-text highlights (see Edited text highlights). `meds` maps a medicine id to a count or checkbox value (for example `pain: 2`, `ivabx: 1`, `ogt: true`); ids that are no longer in `MEDS` are ignored. `load()` (in `core.js`) also deletes the remaining vitamins entries (`meds.vit` and `meds.vit_o`) from every saved patient, drops any `pend` entry that is not a key in the current format (see Edited text highlights), makes sure the current patient is not archived (see Patient list and archive), and the app saves once at startup so the cleanup is stored. Each part in `parts` is `{i:{injuries}, c:{poultice and replace-bandage ticks}}`.
- `pzems_cal`: `{r, g, k}`, the saved game-clock calibration (see Game clock below).

`tE`, `sE` and `cE` are "user edited" flags for Treatment, Medicine used and Clinical notes. When a flag is set, the app stops overwriting that field until the user taps Regenerate.

Export backup and Import backup write and read a JSON file `{app:'pzems', data, cal}`.

### Defaults

A new patient (`newPatient()`) starts with the default vitals (pulse 62, BP 124/82, Hb 15, V 5000), arrival Ambulance to RGH, no symptoms, no blood donation, no test strip, not archived, no injuries and no medicines. Pressing + New (and Reset on an existing patient) also calls `resetUI()`, which puts every collapsible section back to its default open or closed state and hides the recalibration panel. Each `<details>` element records its default in `data-def` (captured when the page loads; the Medicine subcategories get theirs when they are drawn, with Non-emergency medicine defaulting to closed). Any new collapsible section is covered automatically, as long as its default is the `open` attribute in the HTML or the `collapsed` flag in `MEDS`. Switching between existing patients does not reset the sections.

### Page layout

Top to bottom, each block is a collapsible card (`<details class="card">`) except the patient picker and the status line:

1. Patient picker (dropdown of the non-archived patients, + New, Archive).
2. **Patient Info** (closed by default), with four subcategories that are all open by default (see below).
3. **Treatment** (open by default): the body diagram and the selected part's injury options panel.
4. **Medicine** (closed by default), with subcategories that are open by default except Non-emergency medicine, which is closed (see Medicine panel).
5. **MDT** (open by default): the Treatment text field, the Medicine used field and the Clinical notes field together, each with its own Copy button.
6. **Tools** (closed by default): four labeled groups that are not collapsible, so every group is visible whenever Tools is open. Patient records: Archived (n), Delete, and Undo delete (only when a deletion can be undone). Notes and reset: Regenerate, Reset. Game clock: Recalibrate and its panel. Backups: Export backup, Import backup.
7. The status message line (`#msg`), kept outside the Tools card so copy and backup messages stay visible when Tools is closed.
8. The version footer, which opens the notes viewer when tapped.

Naming note: the card called Treatment is the diagram and injury options. The Treatment text field (the generated text) lives inside MDT. "MDT" means the generated Treatment text, Medicine used and Clinical notes together.

### Patient list and archive

- The dropdown lists the patients that are not archived, newest first by their Date & time field (`dt`; ties by id), using `byNew`. Each entry is `plabel()`: the typed name, or the automatic label (see Automatic labels for unnamed patients), or `Unnamed patient`, then ` - ` and the short date as month and day, such as `Name - Dec 29`. There is no time and no year. Editing the name or the date changes the open entry's label at once. The order is redone the next time `drawTop()` runs, for example after switching patients.
- Archived patients keep `ar:true` and stay in the saved data and in Export backup. They only leave the dropdown.
- **Archive** (beside + New) archives the open patient, opens the newest non-archived patient, and creates a blank patient if there is none left. It needs no confirmation because Restore undoes it.
- **Archived (n)** (Tools, `n` is the number of archived patients, kept by `arcN()`) loads `patients.js` on its first tap. Records are grouped by the month and year of their Date & time field, newest first, with undated records in a separate group at the bottom. Tap a heading to expand or collapse it. Search matches names (including automatic labels) and dates without regard to case, and matching groups open automatically.
- **Restore** unarchives a patient and opens it. **Delete** asks for confirmation both in Tools > Patient records (for the open patient) and in the archive (for an archived patient).
- **Undo delete** (Tools > Patient records) appears only when there is a deleted record to restore. It restores the most recently deleted record, including its notes, to its original list. An active record is opened; an archived record returns to the archive without changing the open patient. Only one deletion can be undone. The undo record is held in memory, not in backups, and is cleared by undoing the deletion, reloading, or closing the app. The button is hidden again after an undo or reload. Canceling a deletion leaves the previous undo state unchanged. If deleting the last active patient created a blank record, undo also removes that blank record if it is still unchanged.
- The open patient (`S.cur`) is never archived. `load()` enforces this at startup: it adds a blank patient if every saved patient is archived, and if the saved current patient is archived or missing it picks the newest non-archived one. Delete in Tools > Patient records follows the same rule when it picks the next patient.

### Automatic labels for unnamed patients

- When a patient's `name` is empty, `autoLabel()` (in `core.js`) builds a short label from the injuries, and `plabel()` uses it before falling back to `Unnamed patient`. The label is worked out each time it is needed and is never saved in `name`, so it follows the injuries and a typed name always wins.
- Each injured body part counts once, by its most serious injury, in this order: bullet, glass, fracture, laceration, burn, infection, abrasion, bruising, suture removal, cast removal, bandage removal. An injury that another one implies (a laceration from glass or a bullet, an abrasion from a fracture) is not counted separately, and a cast removal on a part that cannot take a cast is ignored.
- The label names the most serious injury type present. One part gives a part tag and the injury, such as `R.Hand Glass Shards`, `L.Forearm Fracture` or `Head Burn`. Part tags are Head, Neck, Chest, Abdomen and Groin, or R. or L. followed by Upper Arm, Forearm, Hand, Thigh, Shin or Foot. The same injury on a left and right pair gives `L+R Hand Burns`. The same injury on two other parts gives `Head + R.Hand Burns`. Three or more parts give `Several Burns`.
- When other parts have less serious injuries, their number is added at the end, such as `Abdomen Bullet +2`.
- A patient with no countable injuries shows `Unnamed patient`.
- The label shows in the dropdown, the Name field, the archive list and its search, and in the messages that name a patient.
- Name field: while no name is typed, the field shows the label in italics (`nameShow()` in `ui.js`). Tapping into the field clears it at once so nothing has to be deleted before typing. Leaving the field with nothing typed shows the label again. `refreshOut()` ends with `labelRefresh()`, which updates the open dropdown entry and the Name field after every injury change, and `drawTop()` calls `nameShow(1)` when a patient is opened.

### Patient Info panel

Four collapsible subcategories, in this order, all open by default:

- **Patient name & date**: patient name (it shows the automatic label in italics while no name is typed), date & time, game date & time.
- **Vitals**: a two-column grid of label-over-control cells, left column then right column, row by row: Pulse and Blood pressure (systolic, with the "Blood pressure" label); Haemoglobin and the diastolic number (its label slot holds a thin line instead of text, `.bpl`, so the two numbers read as one stacked blood pressure and the row height is unchanged); Blood volume and Blood type (a full-width dropdown with the "Compatible: ..." hint directly under it, hidden when no blood type is set); then the Test strip and Donated blood checkboxes side by side, styled like the Symptoms checkboxes.
- **Symptoms**: unconscious, breathing heavily, coughing, bleeding, in pain, limping, nauseous, running fever, off color. The order is deliberate (airway/breathing/circulation first, then complaints) and is the order they appear in the treatment sentence. The list is the `SY` array.
- **Arrival**: arrival method dropdown (Ambulance default, Walk in, Follow up) and destination dropdown (Riverside General Hospital default = `RGH`, Fallas Clinic = `FC`). The arrival method also changes by itself in some cases (see Non-exclusive swaps).

### Symptoms and auto-checks

Symptoms are plain checkboxes the user can always change. `autoSym()` (in `ui.js`) runs at the start of every `refreshOut()` and watches these triggers: unconscious when adrenaline count > 0, in pain when painkiller doses > 0, bleeding when any part has a laceration or abrasion (fractures, glass and bullets count, because they imply those), limping when a thigh (femur), shin (tibia/fibula) or foot (ankle) is fractured and Unconscious is not ticked, coughing and running fever when cold and flu tablets > 0, nauseous when lemongrass > 0.

- When a trigger switches from off to on, the box is checked and `au[symptom]` is set to record that the app did it.
- When a trigger switches from on to off (for example the last laceration is removed) and `au[symptom]` is set, the box is unchecked again and `au[symptom]` is cleared. If another source still causes the trigger (a second laceration, another bleeding injury), the trigger stays on and nothing changes.
- Any manual tick or untick of a symptom (the `symbody` change handler in `main.js`) clears `au[symptom]`. The app then never changes that box when the trigger goes off, so a symptom the user set by hand stays as they left it.
- If the user unchecks a box while its trigger is still on, it stays unchecked until the trigger turns off and on again.
- Limping is the one trigger that depends on another symptom: while Unconscious is ticked, the limping trigger counts as off, so a leg fracture added then does not tick Limping. When Unconscious is unticked (by hand, or because adrenaline went back to 0), the trigger turns on and Limping is ticked for the fracture as usual. The user can still tick Limping by hand while Unconscious is ticked.
- Records saved before the trigger tracking existed get `at` filled from the current state without auto-checking anything. A trigger added in a later version (coughing, running fever, nauseous and the swap triggers below) is only recorded, not applied, for a record that has been refreshed before. The exception is the foot fracture, which joined the existing limping trigger: a saved patient with a foot fracture can get limping ticked the next time its text refreshes. Symptoms ticked by versions before 1.9.3 have no `au` mark, so they are not removed automatically.

### Non-exclusive swaps

A non-exclusive swap changes another control once, at the moment its trigger turns on (off to on), and then leaves it alone, so the user can change it back by hand. They run in `autoSym()` after the symptom auto-checks, and their triggers are remembered in `at`:

- Adrenaline used, or Unconscious ticked (by hand or by the adrenaline auto-tick): the arrival method becomes Ambulance (`xamb`).
- Donated blood ticked: the arrival method becomes Walk in (`xdon`).
- A bandage, suture or plaster cast removal on any part (a cast removal only counts on a part that can take a cast): the arrival method becomes Follow up (`xrem`).
- IV antibiotics at the second or third dose (`meds.ivabx` of 2 or more): the arrival method becomes Follow up (`xiv`). The first dose does not change it. Going from the second to the third dose does not swap again.
- Unconscious added: Limping is unticked (`xunc`), whether the app or the user had ticked it. The app does not tick it again while Unconscious stays ticked (see Symptoms and auto-checks).
- Turning a trigger off never undoes a swap. If several triggers turn on in the same refresh, Ambulance is applied first, then Walk in, then Follow up (removals, then IV antibiotics), so the later one wins.

The symptom enables in the list above (coughing, running fever and nauseous from medicines, limping from a foot fracture) follow the normal auto-check rules in Symptoms and auto-checks, including unticking when the cause is removed.

### Test strip

The Test strip checkbox follows the same pattern as the tick-once part of the symptoms. `refreshOut()` compares the blood volume with its default 5000 and the haemoglobin with its default 15, and ticks Test strip once when either moves away from its default. The two values are tracked separately (`bvm`, `hbm`). The user can still tick and untick it freely; after an untick it stays unticked until that value has gone back to its default and been changed again. A patient with no `bvm` or `hbm` yet (saved before this feature) only has it recorded, so nothing is ticked retroactively. Test strip is never unticked automatically.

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
- A wound and its matching removal are exclusive on the same part, in both directions (`WX` and the `RX` check in `drawPanel()` in `ui.js`). Plaster cast removal pairs with a fracture. Suture removal pairs with a laceration, glass and bullet. Bandage removal pairs with a laceration, glass, bullet, abrasion, burn, and a fracture (which implies an abrasion). While one side is present the other is disabled with a short note: a removal shows "not with wounds", and a wound shows "not with removals". Implied conditions count. Only an unticked box is disabled, so a saved part that already has both ticked keeps working and can be fixed by unticking one. Other combinations, such as cast removal with a laceration or with bandage removal, are allowed.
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

0. Arrival sentence: `PT <transported by ambulance | presented> to <RGH | FC> <and admitted to ER | requesting <issue> treatment | for <issue> follow-up>, <symptoms>.` Ambulance gives `transported by ambulance` and `and admitted to ER`; Walk in gives `presented` and `requesting <issue> treatment`; Follow up gives `presented` and `for <issue> follow-up`, for example `PT presented to RGH for sepsis follow-up.` (see Arrival issue below). Checked symptoms are written as a list with an Oxford comma: `PT transported by ambulance to RGH and admitted to ER, unconscious, bleeding, and in pain.` With no symptoms the comma and list are omitted. The sentence is always present. When Donated blood is ticked the sentence becomes `PT presented to RGH requesting blood donation.` whatever the arrival method, with no symptoms attached; the symptoms move to their own sentence (see the donation line below).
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

Arrival issue: for Walk in and Follow up, `gen()` names the single most serious issue (`iss` in `gen.js`, four lists `A`, `B`, `Rm` and `M`, checked in that order, first match wins). The order is the same for Walk in and Follow up, because an injury is a bigger complaint than a removal:

- `A`: adrenaline (resuscitation), IV antibiotics at any dose (sepsis), bullet wound, blood bag (blood loss), fracture.
- `B`: glass wound, burn, laceration, fresh infection, lemongrass (food poisoning), orogastric tube (poisoning), saline (fluid loss), abrasion.
- `Rm`, the removals: plaster cast removal, suture removal, bandage replacement (a bandage removal with a replacement, including a dirty bandage replaced for infection), bandage removal. They are worded `requesting plaster cast removal` or `for plaster cast removal`, without the words treatment or follow-up.
- `M`: painkillers (pain), antibiotics (infection), beta blockers (heart condition), cold and flu, heartburn or antacid (heartburn), diarrhea, laxative or fiber (constipation), stomach cramp, probiotic (digestive issue), antiparasitic (parasite), sleeping pills (insomnia), antidepressants (depression), and wheelchair or crutches (`requesting mobility assistance` or `for mobility follow-up`).

An infection on a part with a bandage removal is never named, because the bandage replacement covers it; only an infection on a part without a bandage removal counts. Bruising is never named, because it has no treatment. The noun is always singular, even for several parts (`requesting burn treatment`). With no match the wording stays `requesting treatment` and `for follow-up`. Ambulance and blood donation sentences do not use it. To name a new injury or medicine, add it to the right list in `gen.js`.

Donation line: when Donated blood is ticked, the treatment body is split into two lines. The first line is the donation: `PT presented to RGH requesting blood donation. PT's O+ blood taken, no issues.` (with no blood type set, `PT's blood taken, no issues.`). If there are any symptoms or any other treatment sentences, they go on a second line after it so it is clear they are not related to the donation. That line starts with the symptoms as `PT unconscious, bleeding, and in pain.` (the symptom list goes through `jn()`), followed by steps 1 to 9 above. With no symptoms and no other treatment there is no second line. The Test strip has no treatment sentence; it only adds its supply line and the Hb and V values in the vitals line.

Wording that is intentionally fixed:

- **Lists of three or more always use an Oxford comma** (`A, B, and C`); lists of two use only `and` (`A and B`). This applies everywhere text is generated: symptoms, body parts, bones, removals, treatments, medicines and the return note. The shared `jn()` helper does this, and `names()` calls it. Any new list must go through `jn()`, or follow the same rule if it is built by hand (as the fracture treatment list and the return note are). Hard-coded phrases follow it too (`stitched, bandaged, and treated with plantain poultice`). The Medicine used supply list is an inventory list with no `and` and is not affected.
- **Body parts on the same side are grouped.** `names()` (in `gen.js`) and `bones()` (in `data.js`) both build a list of `{s: side, t: text}` entries and hand it to `sj()` (in `data.js`). Parts on the same side are joined under one side word, in body order: `right upper arm, forearm, and hand`, `right thigh, shin, and foot`, `left upper arm and forearm`. A single part keeps its full name (`right hand`). A left and right pair of the same part still merges to `both hands`. Parts with no side (head, neck, torso, groin) are plain entries. Each group is an item in the outer list, in order of first appearance. With two items, a group that itself contains `and` or a comma is joined with `, and` (`right upper arm and forearm, and left hand`). With three or more items, a group that contains `and` or a comma switches the outer list to semicolons (`right upper arm and forearm; left hand; and head`); otherwise it is a normal Oxford-comma list. New code that lists body parts must go through `names()` or `bones()`, not `jn()` on individual part names.
- Infected wound with no poultice: `infection treated with sterilized bandage`.
- Infection with wild garlic: `infection treated with wild garlic poultice`.
- No comma between an injury phrase and its action unless the existing code already adds one. Example: `Laceration on left forearm stitched, infection treated with sterilized bandage.`
- Vitals line: `P: 62, BP: 124/82` (commas between items), with `, Hb: 15, V: 5000` appended only when Test strip is ticked.
- Game date line: `July 29th 1997, 3:00 PM`. Any game year above 1997 is written as `1997.X`, where X is the years past 1997 (1998 -> `1997.1`, 1999 -> `1997.2`). Only the treatment line does this; the game date field and the clock keep the real year.
- Bone names: hand fracture = wrist, foot fracture = ankle, singular for one side (`Left wrist fractured`). When left and right are both selected they merge as `both ...` using the plural in `BASES[...].bp`: wrists, ankles, femurs, humeri, forearm bones, lower leg bones. When every item in a list is a pair, `both` is said once (`Both femurs, lower leg bones, and ankles`). Non-paired bones are grouped by side as above (`Right femur, tibia/fibula, and ankle`, `Right wrist and left femur`). `bones()` returns a one-item array, so `jn(bones(...))` still works. Other body-part wording (`both hands`, `both thighs`) comes from `names()`.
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

## 2. Game clock

The in-game date comes from a real-time estimate, not from the game.

- Hard-coded reference: `REF_REAL` and `REF_GAME`, plus a default `RATE` (game minutes per real minute), all in `core.js`.
- Recalibrate > Set computes `k = (entered game time - REF_GAME) / (now - REF_REAL)`, saves `{r: now, g: entered, k}`, and the estimate then uses `k`. A rate outside 0.5-20, or a calibration within 30 minutes of the reference, keeps the previous rate.
- Restore default clears the saved calibration.
- When the user reports a new real-time/game-time pair, update the three constants in `core.js` and bump the version.
