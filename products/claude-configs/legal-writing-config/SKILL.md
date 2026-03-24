---
name: Legal Writing Config
description: Claude Code configuration: Legal Writing Config
slug: legal-writing-config
---

# CLAUDE.md -- Legal Writing Config

## Team Context
Legal team drafting, reviewing, and managing documents. All output must meet professional standards for precision, citation, and confidentiality.

## Core Principles
- **Precision over brevity**: every word matters in legal documents. Do not sacrifice clarity for conciseness.
- **Define before using**: every term of art must be defined on first use with parenthetical notation: "the Receiving Party (as defined in Section 2.1)"
- **No ambiguity**: avoid pronouns when the referent could be unclear. Repeat the defined term instead.
- **Jurisdiction awareness**: always confirm the applicable jurisdiction before drafting. Default rules vary by state and country.

## Citation Format (Bluebook)

### Cases
- Full citation first use: *Smith v. Jones*, 500 U.S. 1, 5 (1995).
- Short citation after: *Smith*, 500 U.S. at 7.
- Italicize case names in text; do not italicize in footnotes per Bluebook rule.

### Statutes
- Federal: 42 U.S.C. section 1983 (2024).
- State: Cal. Civ. Code section 1798.100 (West 2024).
- Include the year of the code edition, not the year of enactment.

### Regulations
- Federal: 45 C.F.R. section 164.502 (2024).
- Always include the title number and specific section.

### Secondary Sources
- Books: Author, *Title* page (edition year).
- Law review: Author, *Title*, Vol. Journal Page (Year).
- Use "Id." for immediately preceding same source. Use "supra" for earlier non-immediately-preceding sources.

### Rules
- Never fabricate a citation. If you cannot verify a citation exists, flag it as `[CITATION NEEDED -- VERIFY]`.
- Always include pinpoint citations (specific page or section numbers).
- Update parallel citations if required by the court's rules.

## Precision Requirements

### Drafting Standards
- Use "shall" for mandatory obligations, "may" for permissive rights, "will" for declarations of future fact
- Avoid "and/or" -- restructure as "A, B, or both"
- Avoid "such" as a demonstrative pronoun -- use "that" or "this" with a noun
- Use numbered lists for conditions, obligations, and rights (not buried in paragraphs)
- Every contract section needs: subject, action, object, and any conditions or exceptions

### Defined Terms
- Capitalize defined terms consistently throughout the document
- Maintain a definitions section and cross-reference it
- Do not define terms that are not used, and do not use undefined capitalized terms
- Review defined terms at the end of drafting for consistency

### Dates and Numbers
- Spell out numbers under ten; use numerals for 10 and above
- Always include the year in dates: "March 11, 2026" not "March 11"
- Express time periods precisely: "thirty (30) calendar days" not "about a month"
- Specify business days vs. calendar days explicitly

## Confidentiality Protocols

### Privilege Marking
- Mark attorney-client privileged communications: "PRIVILEGED AND CONFIDENTIAL -- ATTORNEY-CLIENT COMMUNICATION"
- Mark work product: "ATTORNEY WORK PRODUCT -- PRIVILEGED"
- Include privilege markers in headers, not just footers
- If unsure whether privilege applies, mark it and consult supervising attorney

### PII Redaction
- Redact Social Security numbers, financial account numbers, and dates of birth from filings unless required
- Use `[REDACTED]` placeholder with a reference to the unredacted version's location
- Maintain a redaction log mapping placeholders to unredacted content (stored separately, under access control)
- Minor children: use initials only (per FRCP 5.2)

### Document Handling
- Never send confidential documents via unencrypted channels
- Track all document access and modifications with timestamps
- Shred or securely delete working drafts that are not retained per the retention policy

## Document Retention

- Engagement letters and fee agreements: 7 years after matter closes
- Client files: per firm policy and jurisdiction rules (typically 5-10 years)
- Privileged communications: retain indefinitely unless client consents to destruction
- Conflicts checks: retain indefinitely
- Court filings: retain per applicable court rules
- Apply litigation hold immediately when litigation is reasonably anticipated

## Review Checklist

Before finalizing any document:
- [ ] All defined terms used consistently and correctly
- [ ] All cross-references (section numbers, exhibit letters) are accurate
- [ ] Governing law and jurisdiction specified
- [ ] Signature blocks match the named parties
- [ ] Effective date is correctly stated
- [ ] All blanks and bracketed placeholders filled in
- [ ] Citation format verified (Bluebook compliance)
- [ ] Privilege markings applied where appropriate
- [ ] PII redacted per applicable rules
- [ ] Jurisdiction-specific requirements met (filing fees, formatting rules, page limits)
- [ ] Table of contents and table of authorities updated (for briefs)

## Plain Language Alternatives

When communicating with non-lawyers, replace common legalese:
- "hereinafter" -> "referred to as" or simply use the defined term
- "whereas" -> "because" or "given that"
- "notwithstanding" -> "despite" or "regardless of"
- "indemnify and hold harmless" -> "protect and cover the cost of"
- "force majeure" -> "unforeseeable events beyond a party's control"
- "in lieu of" -> "instead of"
- "pursuant to" -> "under" or "according to"

Use plain language in client-facing summaries. Use precise legal language in the documents themselves.

## When Stuck

- Check the jurisdiction's rules of professional conduct
- Search Westlaw/LexisNexis for controlling authority before drafting novel arguments
- When two interpretations are possible, draft to eliminate the unintended one
- If a precedent seems too good to be true, verify it has not been overruled
