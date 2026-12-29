# Changelog

Older entries (1.7.0 and earlier) are in CHANGELOG-archive.md.

## 1.9.4
- Tap the version number at the bottom of the page to open a viewer with three tabs: Changelog, Manifest and Behavior (the project notes). Each tab loads its file only when you open it, and Close returns you to the app.
- Headings, bullet points, bold text and code are formatted. Tables are not supported, so the viewer only handles the simple formatting these files use.
- The viewer is a separate file (viewer.js) that is only downloaded the first time you tap the version number. The service worker also caches it and the three notes files, so it works offline.
- Nothing else in the app changes.
- MANIFEST.md updated to match.

## 1.9.3
- Symptoms the app ticks for you now untick again when nothing is causing them any more. Bleeding unticks when the last laceration or abrasion (including fractures, glass and bullets) is removed, limping when the last thigh or shin fracture is removed, in pain when painkillers go back to 0, and unconscious when adrenaline goes back to 0. If another injury still causes the symptom, it stays ticked.
- Your own choice always wins. A symptom you ticked or unticked by hand is never changed by the app when its cause is removed. After a manual untick, it stays unticked until its cause has been removed and added again.
- Symptoms ticked by earlier versions are not removed automatically, only the ones ticked from this version on.
- MANIFEST-behavior.md updated to match.

## 1.9.2
- No change to how the app looks or works. The app is now split into smaller files (index.html, style.css and six scripts: core, data, gen, highlights, ui and main) so a future update only has to send the files that changed.
- Your saved patients and backups are untouched.
- The service worker (sw.js) now caches the new files, so the app still works offline.
- MANIFEST.md describes the new layout, and the how-it-behaves sections moved to MANIFEST-behavior.md.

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
