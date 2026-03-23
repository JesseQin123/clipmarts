---
name: Content Calendar-to-Publish Workflow
description: Workflow recipe: Content Calendar-to-Publish Workflow
slug: content-calendar-to-publish
---

# Content Calendar-to-Publish Workflow

A complete content pipeline automation from weekly topic ideation through publication, multi-channel distribution, and performance analytics. Covers briefs, drafting, editing, approval, asset creation, and tracking.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Topic Ideation** | Generate 5 topic ideas from trends, SEO gaps, and audience questions |
| **Content Brief** | Write detailed briefs with keywords, outlines, word counts, CTAs |
| **Assignment** | Match writers by expertise, set deadlines, track acceptance |
| **Drafting** | Create first draft with style guide, plagiarism/readability checks |
| **Editing** | Grammar, brand voice, SEO, fact-checking, link validation |
| **Approval** | Editor-in-chief sign-off with 24-hour SLA |
| **Asset Creation** | Featured images, social cards, OG images from brand kit |
| **Scheduling** | Optimal time analysis, CMS scheduling, preview links |
| **Publication** | Publish, verify URLs, submit to Google Search Console |
| **Distribution** | Cross-post to Twitter, LinkedIn, newsletter, community |
| **Analytics** | Track views, clicks, conversions at day 1, 7, and 30 |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r content-calendar-to-publish/ ~/.paperclip/workflows/
   ```

2. Set your environment variables:
   ```bash
   export STYLE_GUIDE_PATH="/path/to/style-guide.md"
   export BRAND_TONE="professional-conversational"
   export BRAND_KIT_PATH="/path/to/brand-kit/"
   export CMS_PLATFORM="wordpress"  # or "ghost", "webflow"
   ```

3. Connect MCP servers:
   - Google Sheets (content calendar, analytics reports)
   - WordPress/Ghost (CMS publishing)
   - Slack (team notifications, distribution)
   - Google Analytics (performance tracking)

4. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Content Pipeline Flow

```
Monday 9am --> Ideate Topics --> Write Briefs --> Assign Writers
                                                       |
                                              Draft --> Edit --> Approve
                                                                  |
                                               Create Assets --> Schedule
                                                                  |
                                                Publish --> Distribute
                                                               |
                                              Track: Day 1 / Day 7 / Day 30
```

## Customization

- **Content pillars**: Edit `topic-ideation.config.content_pillars` for your themes
- **Ideas per week**: Change `topic-ideation.config.ideas_per_week`
- **Distribution channels**: Modify `distribution.config.channels` for your platforms
- **Publishing times**: Update `scheduling.config.time_slots` for your audience
- **Analytics windows**: Adjust `analytics.trigger.schedule` for your reporting needs
- **Readability target**: Change `drafting.config.readability_target`

## Best Used With

- Productivity MCP Bundle (Slack, Gmail, Calendar)
- Content Writer skill (for high-quality first drafts)
- Analytics MCP Bundle (for performance deep-dives)


## Workflow Definition

```yaml
# Content Calendar-to-Publish Workflow
# Complete content lifecycle from ideation through publication, distribution, and analytics
# Handles briefs, drafting, editing, approval, asset creation, scheduling, and performance tracking

name: content-calendar-to-publish
version: "1.0"
description: End-to-end content pipeline automation from topic ideation to publication and performance analytics

trigger:
  event: calendar-week-start
  schedule:
    cron: "0 9 * * MON"
    timezone: America/New_York

stages:
  # ─── Stage 1: Topic Ideation ───
  - id: topic-ideation
    name: Generate topic ideas for the week
    agent: ideation-agent
    action: generate-topics
    input:
      week: "{{ trigger.week_number }}"
      content_pillars: "{{ config.content_pillars }}"
    config:
      content_pillars: [thought-leadership, tutorials, case-studies, news-commentary, product-updates]
      ideas_per_week: 5
      sources: [trending-keywords, competitor-gaps, audience-questions, product-roadmap]
      seo_check: true
      deduplicate_against: published-content
    output: topic_ideas

  # ─── Stage 2: Content Brief ───
  - id: content-brief
    name: Create detailed content briefs
    agent: brief-agent
    action: write-briefs
    input:
      topics: "{{ stages.topic-ideation.output }}"
    config:
      brief_template: standard
      include:
        - target_keyword
        - search_intent
        - outline
        - target_word_count
        - reference_articles
        - cta
        - target_persona
      seo_guidelines: true
      competitor_analysis: true
    output: content_briefs
    requires_approval: true

  # ─── Stage 3: Assignment ───
  - id: assignment
    name: Assign content to writers
    agent: assignment-agent
    action: assign-writers
    trigger_on: briefs-approved
    input:
      briefs: "{{ stages.content-brief.output }}"
    config:
      assignment_strategy: expertise-match
      writer_pool: [staff-writers, freelancers]
      deadline_buffer_days: 3
      notify_via: [slack, email]
      track_acceptance: true
    output: assignments

  # ─── Stage 4: Drafting ───
  - id: drafting
    name: Write first draft
    agent: writing-agent
    action: create-draft
    input:
      assignment: "{{ stages.assignment.output }}"
      brief: "{{ stages.content-brief.output }}"
    config:
      style_guide: "${STYLE_GUIDE_PATH}"
      tone: "${BRAND_TONE:-professional-conversational}"
      plagiarism_check: true
      readability_target: grade-8
      include_internal_links: true
    output: first_draft
    timeout: 48h

  # ─── Stage 5: Editing ───
  - id: editing
    name: Edit and refine draft
    agent: editing-agent
    action: review-and-edit
    input:
      draft: "{{ stages.drafting.output }}"
      brief: "{{ stages.content-brief.output }}"
    config:
      checks:
        - grammar_and_spelling
        - brand_voice_consistency
        - seo_optimization
        - fact_checking
        - link_validation
        - readability_score
      max_revision_rounds: 2
    output: edited_draft

  # ─── Stage 6: Approval ───
  - id: approval
    name: Final approval from editor-in-chief
    agent: approval-agent
    action: request-approval
    input:
      content: "{{ stages.editing.output }}"
    config:
      approver: editor-in-chief
      approval_sla_hours: 24
      reminder_after_hours: 12
      approval_criteria: [accuracy, brand-alignment, seo-readiness]
    output: approved_content
    requires_approval: true

  # ─── Stage 7: Asset Creation ───
  - id: asset-creation
    name: Create supporting visual assets
    agent: design-agent
    action: create-assets
    trigger_on: content-approved
    input:
      content: "{{ stages.approval.output }}"
    config:
      assets:
        - type: featured-image
          dimensions: "1200x630"
        - type: social-card
          dimensions: "1080x1080"
        - type: og-image
          dimensions: "1200x630"
      brand_kit: "${BRAND_KIT_PATH}"
      alt_text: true
    output: visual_assets

  # ─── Stage 8: Scheduling ───
  - id: scheduling
    name: Schedule content for publication
    agent: scheduler-agent
    action: schedule-publish
    input:
      content: "{{ stages.approval.output }}"
      assets: "{{ stages.asset-creation.output }}"
    config:
      platform: "${CMS_PLATFORM:-wordpress}"
      optimal_time_analysis: true
      time_slots:
        blog: "weekdays 08:00-10:00"
        newsletter: "tuesday 07:00"
      preview_link: true
      notify_author: true
    output: scheduled_content

  # ─── Stage 9: Publication ───
  - id: publication
    name: Publish content
    agent: publish-agent
    action: publish
    trigger_on: scheduled-time-reached
    input:
      content: "{{ stages.scheduling.output }}"
    tasks:
      - publish-to-cms
      - verify-live-url
      - check-meta-tags
      - submit-to-google-search-console
      - update-sitemap
    output: published_content

  # ─── Stage 10: Distribution ───
  - id: distribution
    name: Distribute across channels
    agent: distribution-agent
    action: distribute-content
    trigger_on: content-published
    input:
      content: "{{ stages.publication.output }}"
      assets: "{{ stages.asset-creation.output }}"
    config:
      channels:
        - platform: twitter
          format: thread
          schedule: publish-time
        - platform: linkedin
          format: article-post
          schedule: publish-time-plus-1h
        - platform: newsletter
          format: digest-item
          schedule: next-newsletter
        - platform: slack-community
          format: announcement
          schedule: publish-time
      hashtag_strategy: auto
      utm_tracking: true
    output: distribution_result

  # ─── Stage 11: Analytics ───
  - id: analytics
    name: Track content performance
    agent: analytics-agent
    action: monitor-performance
    trigger:
      schedule:
        - delay_days: 1
          metrics: [views, clicks, shares]
        - delay_days: 7
          metrics: [views, clicks, shares, time-on-page, conversions]
        - delay_days: 30
          metrics: [views, clicks, shares, seo-ranking, conversions, backlinks]
    input:
      content: "{{ stages.publication.output }}"
    config:
      sources: [google-analytics, search-console, social-analytics]
      report_to: google-sheets
      alert_on_viral: true
      viral_threshold_views: 10000
    output: performance_report

error_handling:
  max_retries: 2
  on_failure: notify-owner
  notification_channel: slack

```
