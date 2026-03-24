---
schema: agentcompanies/v1
kind: company
slug: youtube-content-factory
name: Youtube Content Factory
description: Automated YouTube production pipeline from research to upload
agents: [trend-researcher, scriptwriter, thumbnail-copywriter, seo-tagger, upload-scheduler, engagement-analyst]
---

# YouTube Content Factory Template

A 6-agent YouTube production pipeline for Paperclip. From topic research to scheduled uploads with optimized metadata.

## Agents

| Agent | Role | Schedule |
|-------|------|----------|
| **trend-researcher** | Find high-volume, low-competition topics | Monday 8am |
| **scriptwriter** | Teleprompter-ready scripts with B-roll notes | On topic approval |
| **thumbnail-copywriter** | A/B test titles and thumbnail text | On script completion |
| **seo-tagger** | Titles, descriptions, tags, chapters | On script completion |
| **upload-scheduler** | Optimal upload timing from analytics | On metadata ready |
| **engagement-analyst** | Weekly performance reports, 48h checks | Friday 9am / daily |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r youtube-factory/ ~/.paperclip/companies/
   ```

2. Load the company:
   ```bash
   paperclip company load company.yaml
   ```

3. Start your first research cycle:
   ```bash
   paperclip run trend-researcher weekly-topic-research
   ```

## Pipeline

```
trend-researcher --> scriptwriter --> thumbnail-copywriter -+-> upload-scheduler
                                  |                         |
                                  +-----> seo-tagger -------+
                                                  engagement-analyst (weekly)
```

## Customization

- **Upload schedule**: Edit `upload-scheduler.config` days and times
- **Script length**: Adjust `scriptwriter.config.target_length_minutes`
- **Topics per week**: Change `trend-researcher.config.topics_per_week`
- **Title variants**: Modify `thumbnail-copywriter.config.title_variants`
