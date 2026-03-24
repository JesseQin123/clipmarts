---
schema: agentcompanies/v1
kind: company
slug: design-studio
name: Design Studio
description: Creative design automation with brief interpretation, moodboards, asset generation, copywriting, feedback, and revision management
agents: [brief-interpreter, moodboard-creator, asset-generator, copy-writer, feedback-collector, studio-manager]
---

# Design Studio Template

A complete 6-agent creative design operation for Paperclip. Automates brief interpretation, moodboard creation, asset generation, copywriting, feedback collection, and revision management.

## What's Included

```
company.yaml                    # Main org config with all 6 agents
agents/
  brief-interpreter.md          # Creative brief parsing and structuring
  moodboard-creator.md          # Visual direction and palette curation
  asset-generator.md            # Graphics, layouts, and format adaptation
  copy-writer.md                # Headlines, taglines, and marketing copy
  feedback-collector.md         # Stakeholder feedback and revision tracking
  studio-manager.md             # Creative direction and quality approval
workflows/
  brief-to-delivery.yaml        # End-to-end design production pipeline
  revision-cycle.yaml           # Client revision and iteration workflow
```

## Setup

1. Copy this folder into your Paperclip workspace:
   ```bash
   cp -r design-studio/ ~/.paperclip/companies/
   ```

2. Load the company config:
   ```bash
   paperclip company load company.yaml
   ```

3. (Optional) Configure brand guidelines and asset output formats in agent settings.

4. Submit your first creative brief:
   ```bash
   paperclip run brief-interpreter interpret-brief --input brief.md
   ```

## Agent Pipeline

```
brief-interpreter --> moodboard-creator --> asset-generator --> feedback-collector
        |                                                            |
        +---------> copy-writer ------------------------------------->+
                                                                     |
                                                              studio-manager
```

## Customization

- **Reference sources**: Update `moodboard-creator` reference_sources list
- **Output formats**: Modify `asset-generator` output_formats and resolutions
- **Revision limit**: Change `feedback-collector` max_revision_rounds
- **Quality criteria**: Update `studio-manager` review_criteria checklist

## Requirements

- Paperclip v0.1+ or Claude Code with CLAUDE.md support
- AI image generation API access for asset creation (optional)
