---
schema: agentcompanies/v1
kind: company
slug: content-marketing-agency
name: Content Marketing Agency
description: Full-service content pipeline with editorial calendar, SEO research, writing, editing, and distribution
agents: [content-strategist, seo-researcher, long-form-writer, social-copy-writer, editor, image-prompter, distribution-manager, analytics-reporter]
---

# Content Marketing Agency Template

A complete 8-agent content marketing operation for Paperclip. From editorial planning to multi-channel distribution, this template automates the entire content lifecycle.

## What's Included

```
company.yaml                    # Main org config with all 8 agents
agents/
  content-strategist.md         # Editorial planning and brief creation
  seo-researcher.md             # Keyword research and SERP analysis
  long-form-writer.md           # Blog posts, guides, pillar content
  social-copy-writer.md         # Twitter, LinkedIn, Threads posts
  editor.md                     # Review, fact-check, approve
  image-prompter.md             # AI image prompts and alt text
  distribution-manager.md       # Scheduling and cross-channel publishing
  analytics-reporter.md         # Weekly performance reports
workflows/
  brief-to-publish.yaml         # End-to-end content production workflow
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r content-marketing-agency/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. (Optional) Customize agent configs in the `agents/` directory to match your brand voice, preferred platforms, and publishing schedule.

4. Trigger the first editorial calendar:
   ```bash
   paperclip run content-strategist generate-weekly-calendar
   ```

## Agent Pipeline

```
content-strategist --> seo-researcher --> long-form-writer --> editor
                                                                 |
                                         image-prompter <--------+--------> social-copy-writer
                                                   |                              |
                                                   +------> distribution-manager <+
                                                                 |
                                                         analytics-reporter
```

## Customization

- **Publishing schedule**: Edit `distribution-manager` channel config in `company.yaml`
- **Word count limits**: Adjust `long-form-writer` limits section
- **Social platforms**: Modify `social-copy-writer` platform list
- **Report frequency**: Change `analytics-reporter` cron schedule

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- MCP servers for your publishing platform (optional but recommended)
