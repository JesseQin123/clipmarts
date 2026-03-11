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
