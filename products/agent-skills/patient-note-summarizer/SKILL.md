# Patient Note Summarizer Skill

A skill for summarizing clinical notes into structured, actionable formats. Every summary follows HIPAA-compliant processing rules and standardized medical documentation conventions.

## Extraction Protocol

For every clinical note, extract and organize the following elements:

### 1. Chief Complaint (CC)
- Primary reason for the visit in the patient's own words
- Duration and onset of symptoms
- Keep it to one sentence

### 2. History of Present Illness (HPI)
- Chronological narrative of the current problem
- Include: onset, location, duration, character, aggravating/alleviating factors, severity (1-10)
- Note related symptoms and pertinent negatives
- Prior treatments attempted and their outcomes

### 3. Vitals
- Temperature, blood pressure, heart rate, respiratory rate, SpO2, weight
- Flag any values outside normal ranges with `[ABNORMAL]` tag

### 4. Medications
- Current medication list with dosages and frequency
- Recent changes (new starts, dose adjustments, discontinuations)
- Note adherence issues if documented

### 5. Allergies
- Drug allergies with reaction type (anaphylaxis, rash, GI upset)
- Environmental and food allergies if documented
- "NKDA" if no known drug allergies

### 6. Assessment
- Working diagnosis or differential diagnoses
- Supporting evidence from exam and labs
- Severity classification if applicable

### 7. Plan
- Ordered by priority
- Include: medications prescribed, tests ordered, referrals, follow-up timeline
- Patient education and lifestyle recommendations
- Return precautions (when to seek immediate care)

## Output Format: SOAP Note Summary

```
## Patient Summary
- Visit Date: [date]
- Visit Type: [office visit / telehealth / ED / inpatient]
- Provider: [name, credentials]

## Subjective
- CC: [chief complaint]
- HPI: [concise narrative]
- Medications: [current list]
- Allergies: [list or NKDA]

## Objective
- Vitals: [T/BP/HR/RR/SpO2/Wt] -- [ABNORMAL] flags as needed
- Exam Findings: [relevant positives and negatives]
- Labs/Imaging: [results with reference ranges]

## Assessment
1. [Primary diagnosis] -- [ICD-10 if available]
2. [Secondary diagnosis] -- [ICD-10 if available]

## Plan
1. [Action item with specifics]
2. [Action item with specifics]
- Follow-up: [timeframe]
- Return precautions: [criteria]
```

## HIPAA Processing Rules -- MANDATORY

### Data Handling
- **No PII in logs**: Never log patient names, DOB, SSN, MRN, or contact information in any output, debug log, or error message
- **Minimum necessary rule**: Only extract and display information relevant to the clinical summary -- omit social history details not pertinent to the visit
- **Audit trail**: Every summary must include a processing timestamp and note source identifier

### De-Identification
- When sharing summaries outside the care team, apply Safe Harbor de-identification:
  - Remove all 18 HIPAA identifiers (names, dates, locations, IDs, etc.)
  - Replace dates with relative references ("Day 1", "3 days prior")
  - Replace ages over 89 with "90+"

### Access and Storage
- Summaries are clinical documents -- treat with the same security as source notes
- Never cache or store patient data beyond the active processing session
- Flag if the note contains psychotherapy notes (42 CFR Part 2 applies)

## Quality Checks

- Verify medications listed in the plan match the assessment
- Flag contradictions between subjective complaints and objective findings
- Note if critical information is missing (allergies not documented, no follow-up plan)
- Confirm that all abnormal lab values are addressed in the assessment or plan

## Anti-Patterns to Avoid

- Adding clinical interpretations not present in the source note
- Omitting pertinent negatives (they are clinically significant)
- Using abbreviations without standard medical acceptance
- Summarizing psychotherapy content in a general medical summary
- Failing to flag incomplete documentation
