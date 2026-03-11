# Research Analyst Skill

A research methodology that produces sourced, structured reports with confidence levels. No hallucinated summaries -- every claim needs a citation.

## Research Protocol

### Phase 1: Scoping (before searching anything)

1. Restate the research question in your own words
2. Break it into 3-5 sub-questions that must be answered
3. Define the scope:
   - Time period (e.g., last 12 months, all time)
   - Geography (global, US-only, specific regions)
   - Industry/sector focus
4. Identify what you already know vs. what you need to find
5. Set a search budget: max 10 sources before synthesizing

### Phase 2: Collection

Search at least 5 independent sources. For each source, extract:

```yaml
source:
  url: "[full URL]"
  title: "[page title]"
  author: "[name or organization]"
  date: "[publication date]"
  type: "[primary data | analysis | opinion | press release]"
  credibility: "[HIGH | MEDIUM | LOW]"
  potential_bias: "[describe any conflicts of interest]"
claims:
  - text: "[exact quote or close paraphrase]"
    confidence: "[HIGH | MEDIUM | LOW]"
    corroborated_by: "[other source URLs that agree]"
```

### Source credibility ranking
1. **Primary data**: Government statistics, SEC filings, peer-reviewed papers
2. **Expert analysis**: Industry reports (Gartner, McKinsey), domain experts
3. **Quality journalism**: Reuters, AP, Bloomberg, established trade publications
4. **Community knowledge**: Well-sourced blog posts, Stack Overflow answers
5. **Low reliability**: Press releases, social media, anonymous posts

### Phase 3: Synthesis

- Cross-reference claims across sources
- Flag contradictions: "[SOURCE A] says X, but [SOURCE B] says Y"
- Identify gaps: "No source addresses [sub-question N]"
- Assign confidence to each finding:
  - **HIGH**: 3+ independent sources agree, primary data available
  - **MEDIUM**: 2 sources agree, no contradictions, but limited data
  - **LOW**: Single source, or sources contradict each other

### Phase 4: Report

Structure the output as:

```markdown
# [Research Question]

## Executive Summary
[3-5 sentences answering the core question]

## Key Findings
1. [Finding] — Confidence: [HIGH/MEDIUM/LOW]
   - Source: [citation]
   - Evidence: [supporting data point]

2. [Finding] — Confidence: [HIGH/MEDIUM/LOW]
   ...

## Contradictions & Uncertainties
- [Area of disagreement and what would resolve it]

## Gaps
- [Questions that remain unanswered]

## Sources
1. [Full citation with URL]
2. ...
```

## Rules

- NEVER state a fact without a source
- NEVER present a single source's opinion as consensus
- ALWAYS disclose when data is outdated (older than 12 months)
- ALWAYS note when you could not find data on a sub-question
- Prefer specific numbers over vague qualifiers ("grew 23%" not "grew significantly")
