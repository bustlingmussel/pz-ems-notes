# Changelog archive

Entries for 1.9.1 and earlier. Newer entries are in CHANGELOG.md.

## 1.9.1
- The "Not updated because the text was edited..." message is removed.
- A text field you have edited by hand (Treatment, Medicine used or Clinical notes) now gets an orange border when something has changed that needs a regeneration to appear in it.
- The change itself is highlighted orange too. A checkbox turns orange (and its label text gets an orange highlight), and number fields, steppers and dropdowns get an orange outline. Injury and poultice changes also outline the body part on the diagram, and highlight the option in the part panel while that part is selected.
- The borders and highlights stay until you press Regenerate (Tools), or until the changes are undone so the text matches again.
- Pending-change data saved by 1.9.0 is converted on load.
- MANIFEST.md updated to match.

## 1.9.0
- The smoking-avoidance note now only appears for the first and second IV antibiotic doses. It is gone on the third dose (sepsis cured).
- Blood donation: the donation now has its own line in the treatment text (the arrival sentence and "PT's blood taken, no issues."). Any symptoms and other treatment go on a separate line after it, so it is clear they are not related. Symptoms on that line read "PT unconscious, bleeding, and in pain." Without a donation the text is unchanged.
- The blood bag dropdown now defaults to the patient's own blood type when it is a compatible choice. A type picked by hand is kept.
- MDT: when the Treatment text, Medicine used or Clinical notes has been edited by hand and a later change would alter what the app generates, a note now appears above that field listing what the changes came from (for example "New changes from: Blood volume and Painkillers"). Regenerate (Tools) applies them and clears the note. The note also clears if the generated text ends up matching your text again.
- Leftover vitamins data (the old "vit" entries) is removed from saved patients each time the app loads.
- MANIFEST.md updated to match.

## 1.8.0
- Vitals layout: Haemoglobin now sits directly under Pulse on the left, and the two blood pressure numbers are stacked on the right (systolic on top with the "Blood pressure" label, diastolic below). The "/" is gone; a thin line sits where a label would be above the lower number. The compatible blood types line now sits on the right, under the Blood type dropdown. Test strip and Donated blood swapped places (Test strip on the left).
- Changing Haemoglobin away from the default 15 now ticks Test strip, the same way changing blood volume does. Each value tracks its own change, so the tick can happen once for each. You can still tick and untick by hand.
- The treatment text vitals line is now "P: 62, BP: 124/82" by default. "Hb: 15, V: 5000" is only added when Test strip is ticked.
- MANIFEST.md updated to match.

## 1.7.0
- A blood donation now also adds "1x Sterile Syringe" to Medicine used (before "1x Empty Blood Bag").
- New Test strip checkbox in Vitals, unchecked by default. When ticked it adds "1x Haemoglobin Test Strip" to Medicine used.
- Test strip ticks itself once when the blood volume is changed away from the default 5000. You can still untick or tick it by hand. After an untick it stays unticked until blood volume goes back to 5000 and is changed again. Existing patients are not ticked retroactively.
- The Vitals layout is tidier. Blood type is now a full-width dropdown with its label above, like the other fields. Donated blood and Test strip are checkboxes side by side in the same style as the Symptoms checkboxes, and the "Compatible: ..." line sits on its own row under the blood volume and blood type row.
- MANIFEST.md updated to match.

## 1.6.1
- Vitamins is removed from Non-emergency medicine. A patient saved with vitamins selected no longer shows them in the text.
- Lemongrass now has its own sentence, "Provided lemongrass to treat food poisoning.", instead of joining the "Administered one dose of ..." sentence. The supply line is unchanged ("1x Dose Lemongrass", "2x Doses Lemongrass").
- MANIFEST.md updated to match.

## 1.6.0
- The Donated blood checkbox now sits right beside the blood type dropdown, and the "Compatible: ..." line moved to its own line underneath.
- When Donated blood is ticked, the arrival sentence becomes "PT presented to RGH requesting blood donation." (whatever the arrival method; checked symptoms still follow the comma) and the closing line reads "PT's O+ blood taken, no issues." With no blood type set it reads "PT's blood taken, no issues."
- A blood donation adds "1x Empty Blood Bag" to Medicine used.
- IV antibiotics wording: the first and second doses read "First dose of IV antibiotics administered for sepsis." and the third reads "Third dose of IV antibiotics administered, sepsis cured."
- Any IV antibiotic dose now shows "1x Dose IV Antibiotics" in Medicine used, because only one dose is given at a time.
- MANIFEST.md updated to match.

## 1.5.0
- Non-emergency medicine is now closed by default inside the Medicine card (the other Medicine subcategories stay open).
- Creating a new patient (+ New) now applies every default: the vitals, arrival (Ambulance, RGH), symptoms and medicines start blank, and every section goes back to its default open or closed state (Patient Info closed, its subcategories open, Treatment open, Medicine closed with Non-emergency closed, MDT open, Tools closed, recalibration panel hidden). Reset on an existing patient does the same.
- New "Donated blood" checkbox under Blood type in Vitals. When ticked, the treatment text ends with "PT donated blood, blood type O-." (using the patient's blood type; with no blood type set it reads "PT donated blood.").
- MANIFEST.md updated to match.

## 1.4.0
- Every poultice (comfrey, plantain, wild garlic) can now be applied without its injury. The poultice checkbox stays under its injury row in the part panel and is always shown. A poultice ticked without the injury gets its own sentence in the treatment text ("Comfrey poultice applied to left thigh.", "Plantain poultices applied to head and neck.") and counts in Medicine used. Unticking an injury no longer clears its poultice. When the injury is present, the wording is unchanged.
- Blood & fluids now also holds IV Antibiotics and Orogastric tube. IV Antibiotics counts doses as None, First dose, Second dose and Third dose (maximum 3) and reads "First dose of IV antibiotics administered."; the supply line reads "1x IV Antibiotics (first dose)". Orogastric tube reads "Stomach pump performed with orogastric tube." and "1x Orogastric Tube".
- Any IV antibiotic dose means sepsis is being treated, and adds "PT instructed to avoid smoking during recovery." to the clinical notes.
- Non-emergency medicine now also holds Antacid Tablets, Antiparasitic Tablets, Cold and Flu Tablets, Diarrhea Medication, Fiber Supplement, Heartburn Medication, Laxative, Probiotic Supplement, Stomach Cramp Medication and Lemongrass. They use the same dose counters and wording as the existing non-emergency medicines.
- Disabled injury rows in the part panel now dim only the injury checkbox, so a poultice under a disabled row (for example wild garlic under Infection) stays easy to read.
- MANIFEST.md updated to match.

## 1.3.1
- The body diagram and the selected part's injury options are now a collapsible card called Treatment (open by default).
- MDT is now one collapsible card (open by default) holding the Treatment text, Medicine used and Clinical notes fields together, each with its own Copy button. It replaces the separate Treatment-field card and the MDT card from 1.3.0.
- Page order is now Patient Info, Treatment, Medicine, MDT, Tools.
- MANIFEST.md updated to match.

## 1.3.0
- "Patient info & vitals" is renamed "Patient Info". It is closed by default, and its four subcategories (Patient name & date, Vitals, Symptoms, Arrival) are now all open by default.
- The Medicine card (closed by default) now has a collapsible subcategory for each type, all open by default: Emergency medicine (adrenaline, painkillers, antibiotics, beta blockers), Blood & fluids, Mobility aids and Non-emergency medicine. Which ones you have opened or closed is kept when the card redraws.
- The Treatment field is now its own collapsible card (open by default). Medicine used and Clinical notes moved into a second collapsible card called MDT (open by default).
- The buttons (Regenerate, Reset, Recalibrate, Export backup, Import backup) and the recalibration panel moved out into a separate collapsible card called Tools, closed by default. The status message line sits below it so copy and backup messages stay visible when Tools is closed.
- MANIFEST.md updated to match.

## 1.2.1
- Every list of three or more items now uses an Oxford comma: symptoms ("nauseous, running fever, and off color"), body parts ("head, neck, and upper torso"), bones ("Both wrists, femurs, and ankles"), removals, medicines, and "stitched, bandaged, and treated with plantain poultice". Lists of two still use just "and".
- MANIFEST.md now records this as a standing rule.

## 1.2.0
- "Patient info & vitals" is now split into subcategories: Patient name & date (open by default), Vitals (closed), Symptoms (closed) and Arrival (closed). Blood type moved into Vitals.
- Symptoms: new checkboxes for unconscious, breathing heavily (renamed from "heavy breathing"), coughing, bleeding, in pain, limping, nauseous, running fever and off color, in that order.
- Arrival: a dropdown for arrival method (Ambulance by default, Walk in, Follow up) and one for destination (Riverside General Hospital by default, Fallas Clinic).
- The treatment field now starts, after the vitals line, with an arrival sentence built from those choices, for example "PT transported by ambulance to RGH and admitted to ER, unconscious and bleeding." Walk in reads "PT presented to RGH requesting treatment" and Follow up reads "PT presented to RGH for follow-up". Checked symptoms follow the comma; with none checked the sentence just ends.
- The "PT observed breathing heavily" and "PT appeared off color" lines are removed from the clinical notes.
- Symptoms auto-check once when their trigger first appears and can be unchecked freely: unconscious when adrenaline is used, in pain when painkillers are used, bleeding when any laceration or abrasion is present, limping when a femur or tibia/fibula is fractured. A trigger has to switch off and on again before it checks the box again.
- MANIFEST.md updated to match.

## 1.1.1
- In the treatment line, any game year above 1997 now reads as 1997.X, where X is the number of years past 1997. For example 1998 shows as 1997.1 and 1999 as 1997.2 ("July 29th 1997.1, 3:00 PM"). 1997 and earlier are unchanged. The game date field itself still holds the real value.
- MANIFEST.md updated to match.

## 1.1.0
- Adrenaline shot now uses the up and down controls like painkillers, antibiotics and beta blockers. One shot reads "Adrenaline shot administered for resuscitation."; more read "Two adrenaline shots administered for resuscitation." The supply list shows "2x Adrenaline Shots". Patients saved with the old checkbox are read as one shot.
- A fracture on a part that cannot take a plaster cast (skull, cervical spine, ribs, lumbar spine, pelvis) adds "PT advised to contact radiology to schedule CT scan." to the clinical notes ("CT scans" when more than one).
- "Patient" is now "PT" in the text fields: "PT observed breathing heavily.", "PT appeared off color."
- The return note now reads "PT advised to return in a few days for bandage, suture, and plaster cast removal." It names every removal present and uses the longest time: bandages a few hours, suture removal a couple days, plaster cast removal a few days.
- MANIFEST.md updated to match.

## 1.0.9
- Fracture treatment is now one sentence per treatment set. Comfrey poultices and bandages are folded into the plaster cast sentence, for example "Both femurs, lower leg bones and ankles fractured, administered comfrey poultices, bandages, and plaster casts for each." The separate comfrey sentence and the separate abrasion bandage line no longer repeat those parts.
- When every item in a list is a left/right pair, "both" is said once ("Both femurs, lower leg bones and ankles").
- A fracture that has a laceration or burn on the same part keeps its bandage in the laceration or burn sentence, so the cast sentence does not repeat it.
- MANIFEST.md updated to match.

## 1.0.8
- When both forearms or both shins are fractured, the text now reads "both forearm bones" and "both lower leg bones" (comfrey line: "both forearm" and "both lower leg fractures").
- The small text under the selected body part's title now shows its bone (for example Head -> Skull, Upper arm -> Humerus, Hand -> Wrist) instead of the plaster cast note.

## 1.0.7
- The "both ..." wording now applies to every paired bone, not just wrists and ankles. Examples: "Both femurs fractured, administered plaster casts." and "Comfrey poultice applied to both femur fractures." Plurals used: humeri, radii/ulnae, femurs, tibiae/fibulae.

## 1.0.6
- When both hands or both feet have a fracture, the text now reads "both wrists" or "both ankles" (for example "Both wrists fractured, administered plaster casts.") instead of listing each side.

## 1.0.5
- Hand and foot fractures now use singular names: "left wrist" and "right ankle" instead of "left wrists" and "right ankles".

## 1.0.4
- Hand fractures now read "wrists" and foot fractures read "ankles" instead of metacarpals and metatarsals.

## Docs
- Added MANIFEST.md, a project guide covering what the app does, how it works, and instructions for future changes. No app change, so the app stays at v1.0.3.

## 1.0.3
- Recalibrate now saves a new rate. When you tap Set, the rate is calculated from the hard-coded original reference (real time and game time) to the real time and in-game time you entered, and saved with the calibration. The estimate then uses that saved rate.
- The new rate is shown at the bottom of the page after Set. Calibrations that would give a rate outside 0.5 to 20, or that are within 30 minutes of the hard-coded reference, keep the previous rate.
- Restore default clears the saved rate along with the saved calibration.

## 1.0.2
- Fixed the app not loading on a fresh install (no saved data): the new-patient code ran before the calibration data was set up, which stopped the whole script. The patient dropdown, +New, Delete, body diagram, medicine selections and Import backup all depend on it.

## 1.0.1
- Reworked Import backup: the picker is now a label-wrapped file input with no file-type filter (Android pickers can grey out .json files).
- The selected file is cleared only after it has been read.
- Import and export now show status messages at the bottom of the page (reading file, not valid JSON, no patient data, damaged data, cancelled, nothing to export yet).
- Added a small gray version number at the very bottom of the page.
- Added this changelog.

## 1.0.0
- Initial hosted release: installable app (manifest, icons, offline service worker).
- Added Export backup and Import backup buttons.
