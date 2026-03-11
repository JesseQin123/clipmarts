# One-Person Agency Workflow

A complete automation recipe for solopreneurs and freelancers running a client services business. Automates the entire client lifecycle from lead intake to project wrap-up.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Lead Qualification** | Score incoming leads, auto-decline poor fits, refer non-matches |
| **Discovery Booking** | Send calendar link, follow up if they don't book |
| **Proposal Writing** | Generate proposals from call notes using templates |
| **Proposal Follow-up** | 3-touch follow-up sequence on sent proposals |
| **Project Kickoff** | Create workspace, send welcome email, schedule calls |
| **Weekly Updates** | Compile and send Friday progress emails to clients |
| **Invoicing** | Generate invoices at milestones, auto-remind on overdue |
| **Project Wrap-up** | Deliver summary, request testimonial, archive project |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r one-person-agency/ ~/.paperclip/workflows/
   ```

2. Set your environment variables:
   ```bash
   export CALENDLY_URL="https://calendly.com/your-link"
   export DEFAULT_PRICING_MODEL="project-based"  # or "hourly"
   ```

3. Connect MCP servers:
   - Gmail (for email automation)
   - Google Calendar (for scheduling)
   - Linear (for project management, optional)
   - Stripe (for invoicing, optional)

4. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Client Lifecycle Flow

```
New Lead --> Qualify --> Book Discovery --> Write Proposal
                                              |
                              [Accepted] --> Kickoff --> Weekly Updates
                                              |              |
                              [Declined]   Invoice at    Friday emails
                                           milestones
                                              |
                                          Wrap-up --> Testimonial Request
```

## Customization

- **Minimum budget**: Edit `qualify-lead.rules` budget threshold
- **Follow-up cadence**: Modify `proposal-followup.config.sequence` delays
- **Payment terms**: Change `send-invoice.config.payment_terms_days`
- **Weekly update day**: Adjust the cron schedule in `weekly-update`
- **Pricing model**: Set `DEFAULT_PRICING_MODEL` to `hourly` or `project-based`

## Best Used With

- Productivity MCP Bundle (Slack, Gmail, Calendar)
- Content Writer skill (for proposal writing quality)
- Research Analyst skill (for lead qualification context)
