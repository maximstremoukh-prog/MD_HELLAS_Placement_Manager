# MD HELLAS Placement Manager

Node.js 24 and SQLite. No npm dependencies. Run `npm start` from this directory. For initial setup only, configure `MD_HELLAS_TOKEN` with a strong secret in the environment, then create the first developer account through the sign-in screen. Never commit secrets or the database. Existing installations retain their accounts and records.

Railway: attach the existing persistent volume, retain the existing environment variables and database path, and use `npm start`. Back up SQLite using its backup mechanism or stop the service before copying the database and associated WAL files. The new tables and notes columns are created automatically. Documents are stored as SQLite BLOBs on the same volume. Monitor volume usage. Restrict access to backups.

## Release candidate: student applications and documents
See CHANGELOG.md for the test checklist. New application screens are currently English; full localization, mobile browser verification, malware scanning and production GDPR review remain outstanding. Configure a retention/deletion policy and approved privacy notice before public use. File checks are size, extension and signature checks, not malware scanning. Staff should treat downloads as untrusted. The existing analytics and import features are retained, not fully regression-tested.
