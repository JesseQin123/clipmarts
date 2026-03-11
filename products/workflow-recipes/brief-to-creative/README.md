# Brief-to-Creative Workflow

A complete creative production automation from brief intake through mood boarding, design, stakeholder review, and final asset delivery. Built for marketing teams, agencies, and in-house creative departments.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Brief Intake** | Parse and validate creative brief, check deadline feasibility, create project |
| **Mood Board** | Generate visual references from brand library, stock sites, and AI generation |
| **Concept Development** | Develop 3 creative concepts with copy, layout, and color application |
| **Design Production** | Produce full compositions in Figma with responsive variants |
| **Stakeholder Review** | Route for weighted approval with structured feedback collection |
| **Revision Cycle** | Auto-apply feedback, track versions, re-submit for review |
| **Asset Export** | Export in all formats (web, print, social, email) with optimization |
| **Delivery** | Upload to DAM, share links, push to ad platforms, archive source files |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r brief-to-creative/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - Figma (design production and review)
   - Brandfolder or DAM (asset management)
   - Linear or Asana (project tracking)
   - Slack (team communication)
   - S3 or GCS (asset storage)
   - Meta Ads / Google Ads (optional, for direct ad platform push)

3. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Creative Production Flow

```
Brief Intake --> Mood Board --> Concept Development --> Design Production
                                                            |
                                                    Stakeholder Review
                                                       /          \
                                            [Approved]          [Changes]
                                                |                   |
                                          Asset Export        Revision Cycle
                                                |                   |
                                            Delivery         Re-submit Review
```

## Customization

- **Number of concepts**: Change `concept-development.config.num_concepts` (default 3)
- **Max revisions**: Adjust `config.max_revision_rounds` to limit iteration cycles
- **Review deadline**: Modify `stakeholder-review.config.review_deadline_hours`
- **Export formats**: Add or remove formats in `asset-export.config.formats`
- **Deliverable sizes**: Update `concept-development.config.deliverable_formats` for your platforms
- **Approval threshold**: Change `stakeholder-review.config.approval_threshold` and reviewer weights
- **Design tool**: Switch from Figma in `design-production.config.design_tool`
- **DAM platform**: Update `delivery.config.dam_platform` for your asset management system

## Expected Outputs

- Structured creative brief with feasibility assessment
- Visual mood board with 12-20 curated references
- 3 creative concepts with headlines, layouts, and color applications
- Full design compositions in all required sizes and platforms
- Consolidated stakeholder feedback with approval status
- Exported assets optimized per platform (web, print, social, email)
- Delivery report with download links and DAM locations

## Best Used With

- Design MCP Bundle (Figma, Brandfolder, Canva integrations)
- Copywriting Agent skill (for headline and body copy generation)
- Brand Compliance Agent skill (for automated brand guideline checks)
