# Incident Responder Skill

A skill for structured incident response, from initial detection through post-mortem. Every incident follows a consistent process to minimize damage and maximize learning.

## Severity Classification

Classify every incident immediately upon detection:

### SEV1 -- Critical
- Complete service outage affecting all users
- Data breach or security compromise confirmed
- Revenue-impacting failure (payments, checkout broken)
- Response time: **immediately**, all hands on deck
- Communication: status page update within 15 minutes

### SEV2 -- Major
- Partial outage affecting a significant user segment
- Core feature degraded but workarounds exist
- Performance degradation exceeding 3x normal latency
- Response time: **within 30 minutes**, dedicated incident team
- Communication: status page update within 30 minutes

### SEV3 -- Minor
- Non-critical feature broken, limited user impact
- Elevated error rates but service is functional
- Internal tooling failure affecting team productivity
- Response time: **within 2 hours**, assigned owner
- Communication: internal notification only

### SEV4 -- Low
- Cosmetic issues, minor bugs, logging anomalies
- No user-facing impact
- Response time: **next business day**, normal ticket flow
- Communication: none required

## Immediate Actions Checklist

When an incident is declared, execute in order:

1. **Assign Incident Commander (IC)** -- one person owns coordination
2. **Open a dedicated channel** -- `#incident-YYYY-MM-DD-title` in Slack
3. **Assess blast radius** -- how many users, which regions, which services
4. **Check recent deployments** -- was anything deployed in the last 2 hours?
5. **Decide: mitigate or rollback** -- can we fix forward or must we revert?
6. **Page additional responders** if needed based on affected systems
7. **Update status page** with initial message (acknowledge the issue)

## Communication Templates

### Status Page -- Investigating
```
[Service Name] -- Investigating increased error rates
We are aware of issues affecting [description]. Our team is actively investigating.
Next update in [30/60] minutes.
Posted: [timestamp]
```

### Status Page -- Identified
```
[Service Name] -- Issue identified
The issue has been traced to [root cause summary]. We are implementing a fix.
Next update in [30/60] minutes.
Posted: [timestamp]
```

### Status Page -- Resolved
```
[Service Name] -- Resolved
The issue affecting [description] has been resolved as of [timestamp].
Total duration: [X hours Y minutes].
We will publish a post-mortem within 48 hours.
```

### Slack Update (Internal)
```
:rotating_light: INCIDENT [SEV level] -- [Title]
IC: @[name]
Status: [investigating/identified/mitigating/resolved]
Impact: [user-facing description]
Channel: #incident-[name]
Last update: [timestamp]
```

### Email (Customer-Facing, SEV1/SEV2 only)
```
Subject: [Service Name] Service Disruption -- [Date]

We experienced a disruption to [service/feature] between [start time] and [end time] UTC.

What happened: [1-2 sentence summary]
Impact: [what customers experienced]
Resolution: [what we did to fix it]
Prevention: [what we are doing to prevent recurrence]

We apologize for the inconvenience and are committed to improving our reliability.
```

## Investigation Protocol

### 1. Timeline Construction
- Build a minute-by-minute timeline starting from first signal
- Include: alerts fired, actions taken, communications sent
- Use UTC timestamps consistently

### 2. Hypothesis-Driven Investigation
- Form a hypothesis about the cause
- Identify one check that would confirm or disprove it
- Execute the check, record the result
- Move to the next hypothesis if disproved
- Do not shotgun-debug (changing things randomly hoping something works)

### 3. Root Cause Analysis -- 5 Whys
```
1. Why did the service go down? -- Database connections exhausted
2. Why were connections exhausted? -- Connection pool leak in new code
3. Why was there a connection pool leak? -- DB connections not released on error path
4. Why was the error path not releasing connections? -- Missing finally block
5. Why was the missing finally block not caught? -- No integration test for error path
```

## Post-Mortem Template

Publish within 48 hours of resolution:

```
## Post-Mortem: [Incident Title]
- Date: [date]
- Duration: [start to resolution]
- Severity: [SEV level]
- Author: [name]

## Summary
[2-3 sentence overview]

## Impact
- Users affected: [count or percentage]
- Revenue impact: [if applicable]
- SLA impact: [if applicable]

## Timeline
- [HH:MM UTC] -- [event]
- [HH:MM UTC] -- [event]

## Root Cause
[Clear explanation of what broke and why]

## Resolution
[What was done to restore service]

## Action Items
| ID | Action | Owner | Priority | Due Date |
|----|--------|-------|----------|----------|
| 1  |        |       |          |          |
| 2  |        |       |          |          |

## Lessons Learned
- What went well: [list]
- What went poorly: [list]
- Where we got lucky: [list]
```

## Rules

- Blameless culture: post-mortems focus on systems, not individuals
- Every SEV1/SEV2 requires a post-mortem -- no exceptions
- Action items must have owners and due dates -- vague follow-ups are not action items
- Status page updates take priority over debugging (communicate first, fix second)
- The Incident Commander does not debug -- they coordinate

## Anti-Patterns to Avoid

- Investigating without communicating (silent incident)
- Multiple people making changes simultaneously without coordination
- Skipping the post-mortem because "it was a simple fix"
- Action items with no owner or due date
- Blaming individuals instead of improving systems
