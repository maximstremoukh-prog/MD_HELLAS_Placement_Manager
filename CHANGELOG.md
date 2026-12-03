# Release candidate — testing checklist

- NEW Student Application Portal: open the sign-in page, click Apply for an Internship, complete the form and attach a PDF/Word CV (maximum 5 MiB). Expect a reference number.
- NEW Applications: sign in as staff, open Applications, search for the applicant, download the CV and inspect motivation and matching open positions.
- NEW Application status management: as administrator/developer/owner, change status to Accepted. Verify exactly one student is created and the CV is copied; repeat acceptance to check no duplicate.
- NEW Partner notes and documents: create or edit a partner, enter notes and select files, save, reopen Edit and verify notes and downloads. Administrator can delete documents.
- NEW Student notes and documents: repeat in Students / Interns.
- NEW Dashboard application count: open Dashboard and check the number of New applications.
- SECURITY: anonymous visitors must not access application lists or documents. Invalid file signatures must be rejected. Maintenance mode must block new applications.
- RETAINED: previous Excel import validation, maintenance mode and analytics charts.

Local verification: JavaScript syntax checks and HTTP integration tests passed for setup, submission, private access, acceptance/idempotence, notes, upload/download/delete, invalid file rejection, maintenance and analytics endpoint. Browser automation was blocked by the environment. Full UI, translations, real Word documents, existing database migration and Railway deployment require verification. No malware scanning is implemented. No production data is included.

## Latest changes
- IMPROVED: public application labels, consent text, confirmation and application detail labels localized; applicant data remains unchanged. Switch languages on both pages.
- NEW: application status chart in Analytics. Compare counts with Applications.
- FIXED: matching excludes positions with no available places.
- SECURITY: stricter filename and DOCX signature checks; document deletion respects maintenance. These checks are not malware scanning.
- VERIFIED: syntax of all JavaScript files, fresh SQLite startup, public portal HTTP 200, anonymous application list HTTP 401, empty submission HTTP 400.
- PENDING: complete site-wide translation audit, browser and mobile tests, authenticated regression tests for this build, production migration and Railway verification.

## UI and localization correction
- FIXED: initialize language rendering only after all translation rows are registered (deferred script execution).
- IMPROVED: localized file selection captions and calendar month display; file names remain unchanged.
- FIXED: light/dark textarea styling, application search, form alignment and oversized submit buttons.
- VERIFIED: JavaScript syntax and dictionary coverage for the reported labels in all 13 non-English locales. Browser rendering and complete site-wide localization still require testing.
