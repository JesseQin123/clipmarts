---
name: Brief-to-Creative Workflow
description: Workflow recipe: Brief-to-Creative Workflow
slug: brief-to-creative
---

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


## Workflow Definition

```yaml
# Brief-to-Creative Workflow
# End-to-end creative production from brief intake through final asset delivery
# Manages concept development, design iteration, stakeholder feedback, and export

name: brief-to-creative
version: "1.0"
description: Automate creative production from brief intake through design, review, and final asset delivery
industry: creative-marketing

triggers:
  - type: manual
    label: New creative project
  - type: webhook
    source: project-management
    event: creative-brief-submitted
  - type: webhook
    source: slack
    event: creative-request

config:
  asset_storage: s3
  review_platform: figma
  max_revision_rounds: 3
  brand_guidelines_path: /brand/guidelines.json

stages:
  # --- Stage 1: Creative Brief Intake ---
  - id: brief-intake
    name: Parse and structure creative brief
    agent: brief-agent
    skill: brief-parser
    action: intake-brief
    input:
      source: "{{ trigger.source }}"
      brief_data: "{{ trigger.brief_data }}"
    config:
      required_fields:
        - project_name
        - objective
        - target_audience
        - deliverables
        - brand_voice
        - deadline
      optional_fields:
        - budget
        - competitor_references
        - do_not_use
        - mandatories
      validation:
        - check-deadline-feasibility
        - verify-brand-guidelines-exist
        - confirm-deliverable-specs
      auto_create_project: true
      project_tool: linear
    rules:
      - if: "missing_required_fields > 0"
        action: request-completion
        notify: requester
      - if: "deadline_days < 3"
        action: flag-rush
        notify: creative-director
    output: structured_brief
    timeout: 10m

  # --- Stage 2: Mood Board Generation ---
  - id: mood-board
    name: Generate visual mood board and references
    agent: mood-agent
    skill: visual-research
    action: build-mood-board
    input:
      brief: "{{ stages.brief-intake.output }}"
    config:
      sources:
        - brand-asset-library
        - dribbble
        - behance
        - unsplash
        - pinterest
      board_size: 12-20  # number of references
      categories: [color-palette, typography, photography-style, layout-patterns, texture-mood]
      include_brand_colors: true
      include_competitor_analysis: true
      output_format: figma-board
      ai_generation:
        enabled: true
        styles: [photorealistic, illustration, abstract]
        variations: 3
    output: mood_board
    timeout: 15m

  # --- Stage 3: Concept Development ---
  - id: concept-development
    name: Develop creative concepts
    agent: concept-agent
    skill: creative-ideation
    action: develop-concepts
    input:
      brief: "{{ stages.brief-intake.output }}"
      mood_board: "{{ stages.mood-board.output }}"
    config:
      num_concepts: 3
      concept_components:
        - headline-copy
        - visual-direction
        - layout-sketch
        - color-application
        - typography-selection
      deliverable_formats:
        - social: [1080x1080, 1080x1920, 1200x628]
        - web: [1440x900, 375x812]
        - print: [letter, a4]
        - email: [600px-width]
      brand_compliance_check: true
      accessibility_check: true
    output: concept_set
    timeout: 30m

  # --- Stage 4: Design Production ---
  - id: design-production
    name: Produce full design compositions
    agent: design-agent
    skill: design-production
    action: create-designs
    input:
      concepts: "{{ stages.concept-development.output }}"
      brief: "{{ stages.brief-intake.output }}"
      mood_board: "{{ stages.mood-board.output }}"
    config:
      design_tool: figma
      production_checklist:
        - apply-brand-fonts
        - use-brand-colors
        - include-logo-lockup
        - check-safe-zones
        - verify-text-legibility
        - responsive-variants
      auto_generate_variants: true
      variant_dimensions: [size, platform, language]
      naming_convention: "{project}_{concept}_{size}_{version}"
    output: design_files
    timeout: 45m

  # --- Stage 5: Stakeholder Review ---
  - id: stakeholder-review
    name: Route designs for stakeholder feedback
    agent: review-agent
    skill: feedback-collection
    action: manage-review
    input:
      designs: "{{ stages.design-production.output }}"
      brief: "{{ stages.brief-intake.output }}"
    config:
      review_platform: figma
      reviewers:
        - role: creative-director
          required: true
          approval_weight: 2
        - role: brand-manager
          required: true
          approval_weight: 1
        - role: stakeholder
          required: false
          approval_weight: 1
      review_deadline_hours: 48
      feedback_format: structured
      feedback_categories: [approve, minor-changes, major-revision, reject]
      approval_threshold: 3  # total weight needed
      consolidate_feedback: true
    rules:
      - if: "status == 'approved'"
        action: proceed-to-export
      - if: "status == 'minor-changes'"
        action: apply-revisions
        max_rounds: 2
      - if: "status == 'major-revision'"
        action: return-to-design
        notify: creative-director
      - if: "status == 'rejected'"
        action: return-to-concepts
        notify: creative-director
    output: review_result
    timeout: 72h

  # --- Stage 6: Revision Cycle ---
  - id: revision-cycle
    name: Apply feedback and iterate
    agent: revision-agent
    skill: design-revision
    action: apply-feedback
    condition: "stages.stakeholder-review.output.status != 'approved'"
    input:
      designs: "{{ stages.design-production.output }}"
      feedback: "{{ stages.stakeholder-review.output }}"
    config:
      max_rounds: "{{ config.max_revision_rounds }}"
      track_changes: true
      version_history: true
      comparison_view: true
      auto_apply:
        - color-corrections
        - text-updates
        - spacing-adjustments
      manual_flag:
        - layout-changes
        - concept-pivots
        - new-deliverables
    tasks:
      - parse-consolidated-feedback
      - apply-automated-changes
      - flag-manual-items
      - update-version-number
      - re-submit-for-review
    output: revised_designs
    timeout: 24h

  # --- Stage 7: Asset Export ---
  - id: asset-export
    name: Export final assets in all required formats
    agent: export-agent
    skill: asset-exporter
    action: export-assets
    input:
      designs: "{{ stages.stakeholder-review.output.approved_designs }}"
      brief: "{{ stages.brief-intake.output }}"
    config:
      formats:
        web: [png, webp, svg]
        print: [pdf-cmyk, tiff-300dpi, eps]
        social: [jpg-optimized, mp4-animated]
        email: [html, png-fallback]
      optimization:
        web_max_size_kb: 200
        retina_variants: true
        lazy_load_placeholders: true
      naming: "{project}_{platform}_{size}_{format}"
      organize_by: platform
      include_specs_sheet: true
    output: exported_assets
    timeout: 15m

  # --- Stage 8: Delivery ---
  - id: delivery
    name: Deliver assets to stakeholders and platforms
    agent: delivery-agent
    skill: asset-delivery
    action: distribute-assets
    input:
      assets: "{{ stages.asset-export.output }}"
      brief: "{{ stages.brief-intake.output }}"
    tasks:
      - upload-to-dam
      - share-download-links
      - push-to-ad-platforms
      - update-project-status
      - archive-source-files
      - send-completion-report
    config:
      dam_platform: brandfolder
      share_method: [download-link, direct-upload]
      ad_platform_push: [meta-ads, google-ads]
      link_expiry_days: 30
      completion_report: true
      archive_source: true
    output: delivery_result
    timeout: 10m

error_handling:
  max_retries: 2
  on_failure: notify-creative-director
  notification_channel: slack
  on_review_timeout:
    action: send-reminder
    escalate_after_hours: 24
    escalate_to: project-manager
  on_export_failure:
    action: retry-with-fallback-format
    notify: design-ops

notifications:
  channels:
    - type: slack
      target: "#creative-team"
      events: [brief-received, concepts-ready, review-requested, assets-delivered]
    - type: email
      target: stakeholders
      events: [review-requested, assets-delivered]
    - type: linear
      target: creative-project
      events: [status-change, deadline-approaching, delivery-complete]

```
