---
name: Healthcare Compliance Config
description: Claude Code configuration: Healthcare Compliance Config
slug: healthcare-compliance-config
---

# CLAUDE.md -- Healthcare Compliance Config

## Team Context
Development team building healthcare applications that handle Protected Health Information (PHI). All code, infrastructure, and processes must comply with HIPAA, HITECH, and applicable state regulations. Compliance is not optional.

## Commands
- `bun run dev` -- development server (uses synthetic test data only)
- `bun run build` -- production build
- `bun run test` -- run full test suite
- `bun run test:hipaa` -- run HIPAA compliance test suite
- `bun run lint` -- ESLint + security rules
- `bun run audit` -- dependency vulnerability scan
- `bun run compliance-check` -- automated compliance validation

## HIPAA Data Handling

### PHI Identification
Protected Health Information includes any individually identifiable health information. Know these 18 identifiers:

1. Names
2. Geographic data (smaller than state)
3. Dates (except year) related to an individual
4. Phone numbers
5. Fax numbers
6. Email addresses
7. Social Security numbers
8. Medical record numbers
9. Health plan beneficiary numbers
10. Account numbers
11. Certificate/license numbers
12. Vehicle identifiers and serial numbers
13. Device identifiers and serial numbers
14. Web URLs
15. IP addresses
16. Biometric identifiers
17. Full-face photographs
18. Any other unique identifying number or code

### Minimum Necessary Rule
- Access only the PHI required for the specific task
- Do not query entire patient records when only a specific field is needed
- API responses must return only requested fields, not full objects
- Database queries must select specific columns, not `SELECT *`
- Log messages must never contain PHI -- log record IDs only

### Data Classification
Label all data fields in code and documentation:
- `PHI` -- Protected Health Information, full HIPAA controls required
- `PII` -- Personally Identifiable Information, privacy controls required
- `SENSITIVE` -- business-sensitive, access-controlled
- `PUBLIC` -- no restrictions

## Encryption Standards

### At Rest
- All PHI must be encrypted at rest using AES-256
- Database: enable Transparent Data Encryption (TDE) or column-level encryption for PHI fields
- File storage: server-side encryption with customer-managed keys (AWS KMS, Azure Key Vault, GCP KMS)
- Backups must be encrypted with the same or stronger standard as the source
- Encryption keys must be stored separately from encrypted data

### In Transit
- TLS 1.2 minimum for all connections (TLS 1.3 preferred)
- No self-signed certificates in production
- Certificate pinning for mobile applications
- Internal service-to-service communication must also be encrypted (mutual TLS or service mesh)
- Disable weak cipher suites (RC4, DES, 3DES, MD5-based)

### Key Management
- Rotate encryption keys annually at minimum
- Automate key rotation where possible
- Maintain key rotation audit log
- Emergency key revocation procedure documented and tested

## Audit Logging Requirements

### What to Log (Who/What/When/Where)
Every access to PHI must generate an audit log entry containing:
- **Who**: authenticated user ID, role, and IP address
- **What**: action performed (read, create, update, delete, export, print)
- **When**: timestamp in UTC with millisecond precision
- **Where**: system, service, and endpoint that processed the request
- **Which**: record identifier (not the PHI content itself)
- **Why**: business purpose or order/referral reference (when available)

### Logging Rules
- Audit logs are immutable -- append only, no modification or deletion
- Retain audit logs for minimum 6 years (HIPAA requirement)
- Store audit logs separately from application data
- Audit log access itself must be logged (prevent insider tampering)
- Automated monitoring for anomalous access patterns (bulk exports, after-hours access, break-the-glass events)

### Never Log
- PHI content (patient names, diagnoses, medications)
- Authentication credentials (passwords, tokens, API keys)
- Full request/response bodies that may contain PHI
- Session tokens or cookies

## Access Control (RBAC)

### Role Definitions
Define roles with minimum necessary access:
```
admin           -- system configuration, user management, audit log review
provider        -- read/write patient records for assigned patients
nurse           -- read/write vitals, medications for assigned patients
billing         -- read demographics and billing codes only
researcher      -- read de-identified data only
support         -- no direct PHI access, view summary screens only
```

### Access Control Rules
- Enforce role-based access at the API layer, not just the UI
- Default deny: no access unless explicitly granted
- Implement break-the-glass for emergency access with mandatory justification and post-access review
- Review access grants quarterly and revoke unused permissions
- Automatic session timeout: 15 minutes of inactivity for PHI-access sessions
- Multi-factor authentication required for all PHI-access roles

## Breach Notification Procedures

### Detection
- Automated alerts for: bulk data export, failed access attempts (5+ in 10 minutes), access from new IP/device, after-hours PHI access
- Manual reporting channel: compliance hotline and email for staff to report suspected breaches

### Response Timeline (HIPAA Requirements)
- **60 days**: notify affected individuals from date of breach discovery
- **60 days**: notify HHS (if 500+ individuals affected, notify immediately via HHS breach portal)
- **60 days**: notify media (if 500+ individuals in a single state/jurisdiction)
- Document the breach investigation: what happened, what PHI was involved, what was done to mitigate

### Incident Response
1. Contain the breach immediately (revoke access, isolate systems)
2. Assess scope: what PHI was exposed, how many individuals affected
3. Engage legal counsel and compliance officer within 24 hours
4. Preserve all evidence (logs, access records, communications)
5. Prepare notification letters per HHS template requirements

## Business Associate Agreements (BAA)

- Every third-party vendor that handles PHI must have a signed BAA before receiving any data
- BAA must include: permitted uses, safeguards required, breach notification obligations, data return/destruction on termination
- Maintain a BAA registry with: vendor name, services provided, PHI shared, agreement date, renewal date
- Review BAAs annually and upon vendor contract renewal
- Cloud providers: verify HIPAA eligibility (AWS, Azure, GCP all offer BAA -- configure services per their HIPAA guidance)

## De-Identification Standards

### Safe Harbor Method (18 identifiers removed)
Remove all 18 HIPAA identifiers listed above, plus:
- Generalize ages over 89 to "90+"
- Generalize geographic data to state level or larger
- The covered entity has no actual knowledge that remaining data could re-identify individuals

### Expert Determination Method
- A qualified statistical expert certifies that re-identification risk is very small
- Document the expert's methods and results
- Re-certify when the data changes significantly

### Rules for De-Identified Data
- De-identified data is not subject to HIPAA, but treat it with care
- Never re-identify data without a valid covered purpose and IRB approval
- Label de-identified datasets clearly: `DEIDENTIFIED -- NOT PHI`

## Code Review Requirements

All PRs involving PHI handling require:
- [ ] Security review by a designated security engineer
- [ ] PHI data flow documented (where PHI enters, travels, and is stored)
- [ ] No PHI in log statements, error messages, or comments
- [ ] Encryption verified for storage and transmission
- [ ] Access control enforced at the API layer
- [ ] Audit logging present for all PHI access points
- [ ] Input validation on all PHI fields
- [ ] De-identification applied where full PHI is not required

## When Stuck

- Consult the HIPAA Security Rule (45 CFR Part 164, Subpart C)
- Check HHS guidance documents at hhs.gov/hipaa
- When in doubt about whether data is PHI, treat it as PHI
- Escalate to the compliance officer for interpretation questions
- Never make compliance assumptions -- verify with authoritative sources
