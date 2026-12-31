# Changelog

Older entries (1.9.1 and earlier) are in CHANGELOG-archive.md.

## 1.9.20
- Lists of body parts with three or more items now always read as a plain comma list, with no semicolons. Example: "burns on head, right upper arm and forearm, and left hand". Lists of two items are unchanged.

## 1.9.19
- Body parts on the same side are now grouped in the treatment text. Instead of "right upper arm, right forearm, and right hand" it says "right upper arm, forearm, and hand", and "right thigh, right shin, and right foot" becomes "right thigh, shin, and foot". This applies to every list of body parts: removals, bullets, glass, lacerations, abrasions, burns, poultices, bruising and fracture bones ("right femur, tibia/fibula, and ankle").
- Mixed sides stay readable. Each side is grouped on its own: "burns on right upper arm and forearm, and left hand". A left and right pair of the same part still reads "both hands".
- Parts with no side (head, neck, torso, groin) are unchanged.

## 1.9.18
- In the Walk in and Follow up arrival sentence, injuries now count as the main complaint ahead of removals. A burn on one part and a cast removal on another gives "for burn follow-up", not "for plaster cast removal", whatever the arrival method.
- New order of seriousness: resuscitation, sepsis, bullet wound, blood loss, fracture, glass wound, burn, laceration, infection, food poisoning, poisoning, fluid loss, abrasion, then cast removal, suture removal, bandage replacement, bandage removal, then the other medicines (pain, heart condition, cold and flu and so on) and mobility aids last. The order is the same for Walk in and Follow up.
- Your earlier example (an infection with a replaced bandage on one thigh and a burn on the other) now reads "for burn follow-up". With no injury elsewhere it still reads "for bandage replacement".

## 1.9.17
- The arrival sentence for Walk in and Follow up no longer says "requesting bruising treatment". Bruising is never named, so a patient with only bruises keeps the plain wording ("requesting treatment" or "for follow-up").
- When a bandage is removed and replaced (including a dirty bandage replaced because of infection), the sentence says "PT presented to RGH for bandage replacement". An infection on a part with a bandage removal is no longer named as the main issue. Infection is only named for a fresh, untreated infection.

## 1.9.16
- When the arrival method is Walk in or Follow up, the arrival sentence now names the main reason in a few words, for example "PT presented to RGH for sepsis follow-up" or "PT presented to RGH requesting burn treatment". Only the most serious issue is named. If nothing applies, the sentence is unchanged ("requesting treatment" or "for follow-up").
- Ambulance and blood donation sentences are unchanged.

## 1.9.15
- Giving the second or third dose of IV antibiotics now switches the arrival method to Follow up. The first dose does not. Like the other automatic switches, it happens once, when the dose is reached, and you can change the arrival method back by hand.

## 1.9.14
- Wounds and their matching removals can no longer be ticked together on one body part. Plaster cast removal pairs with a fracture, suture removal with a laceration (including glass and bullets), and bandage removal with a laceration, abrasion or burn (so also with a fracture, which includes an abrasion). The one that conflicts is greyed out with a short note.
- This replaces the wider cast removal rule from 1.9.13: plaster cast removal can again be combined with lacerations, abrasions and bandage removal.
- While Unconscious is ticked, a leg fracture no longer ticks Limping by itself. When Unconscious is unticked, Limping is ticked for the fracture as usual. You can still tick Limping by hand.

## 1.9.13
- Some choices now change other controls for you, once, at the moment they are turned on. You can still change the other control back by hand afterwards.
- Using adrenaline or ticking Unconscious switches the arrival method to Ambulance. Ticking Donated blood switches it to Walk in. Ticking a bandage, suture or plaster cast removal switches it to Follow up.
- Ticking Unconscious unticks Limping.
- Cold and flu tablets tick Running fever and Coughing. Lemongrass ticks Nauseous. They untick again when the medicine is removed, unless you changed them by hand.
- A foot (ankle) fracture ticks Limping, like thigh and shin fractures. A saved patient with a foot fracture may get Limping ticked the next time its text refreshes.
- On one body part, plaster cast removal can no longer be combined with a fracture, laceration, abrasion, bandage removal, glass or bullet. The one that conflicts is greyed out with a short note.

## 1.9.12
- In Tools > Patient records, the Archived (n) button now comes before Delete. Nothing else changes.

## 1.9.11
- A patient with no typed name now gets a short automatic label built from their injuries, such as "R.Hand Glass Shards" or "Several Burns". It shows in the patient list, the Name field and the archive, and it changes as injuries are added or removed. A patient with no injuries still shows "Unnamed patient".
- Tapping the Name field clears the automatic label at once so you can type a name. If you leave the field empty, the label comes back. A name you type always replaces the label.

## 1.9.10
- Archive moves beside the patient picker; Delete moves into Tools > Patient records.
- Undo delete only appears when a deleted patient can be restored.

## 1.9.9
- Tools now has four labeled groups: Patient records, Notes and reset, Game clock, and Backups. The groups are not collapsible; the buttons work as before.

## 1.9.8
- Offline loading uses exact asset versions. Missing scripts no longer receive the app page as a fallback.
- Undo delete removes the blank patient created when the last active patient was deleted, unless that blank record was changed.

## 1.9.7
- The archive has a search bar for names and dates. Records are grouped by month and year, newest first. Tap a group to expand or collapse it. Searching opens matching groups automatically.
- Tools > Undo delete brings back the most recently deleted patient, whether deleted from the active list or the archive. It restores the record to its original list and is available until the app reloads or another patient is deleted.

## 1.9.6
- The Archive and Archived buttons moved from under the patient dropdown into the Tools section (after Reset).
- Nothing else changes.
- MANIFEST-behavior.md updated to match.

## 1.9.5
- The patient dropdown now lists the newest patient first, using each patient's Date & time field.
- Each entry shows a short date after the name, for example "Name - Dec 29" (no time and no year). A patient with no name shows "Unnamed patient - Dec 29".
- New Archive button: it moves the open patient out of the dropdown and opens the next newest one. If no active patient is left, a blank one is created.
- New Archived (n) button: it opens a list of archived patients (newest first) with Restore and Delete for each. Restore puts the patient back in the dropdown and opens it. Delete asks first and is permanent.
- Archived patients are still part of your saved data and Export backup. They only leave the dropdown.
- The archive list is a separate file (patients.js) that is only downloaded the first time you tap Archived. The service worker caches it for offline use.
- Saved data with an archived patient open, or with every patient archived, is fixed when the app starts.
- MANIFEST.md and MANIFEST-behavior.md updated to match.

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
