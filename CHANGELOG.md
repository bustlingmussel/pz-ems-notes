# Changelog

## 1.0.1
- Reworked Import backup: the picker is now a label-wrapped file input with no file-type filter (Android pickers can grey out .json files).
- The selected file is cleared only after it has been read.
- Import and export now show status messages at the bottom of the page (reading file, not valid JSON, no patient data, damaged data, cancelled, nothing to export yet).
- Added a small gray version number at the very bottom of the page.
- Added this changelog.

## 1.0.0
- Initial hosted release: installable app (manifest, icons, offline service worker).
- Added Export backup and Import backup buttons.
