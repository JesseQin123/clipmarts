# Lead-to-Listing Workflow

A complete real estate transaction automation from lead capture through qualification, property matching, showings, offer negotiation, transaction coordination, and closing. Built for real estate agents, teams, and brokerages.

## What It Automates

| Stage | What Happens |
|-------|-------------|
| **Lead Capture** | Capture from website, Zillow, Realtor.com with auto-enrichment and instant response |
| **Lead Qualification** | AI-powered scoring with conversational qualifying via SMS and email |
| **Property Matching** | MLS search with weighted criteria, comps, and daily new listing alerts |
| **Showing Scheduling** | Route-optimized tours with showing packets and post-showing feedback |
| **Offer Preparation** | Comp-based pricing strategy, state-specific forms, digital signatures |
| **Negotiation Support** | Counter-offer tracking, market data support, strategy suggestions |
| **Transaction Coordination** | Milestone tracking, vendor coordination, document management |
| **Closing Checklist** | Pre-closing tasks, final walkthrough, post-closing follow-up and referral |

## Setup

1. Copy into your Paperclip workspace:
   ```bash
   cp -r lead-to-listing/ ~/.paperclip/workflows/
   ```

2. Connect MCP servers:
   - CRM (Follow Up Boss, kvCORE, Lofty, or Sierra)
   - MLS (via RETS, Spark API, or Bridge API)
   - Showing Service (ShowingTime or Calendly)
   - E-Signature (DocuSign or DotLoop)
   - SMS/Email (Twilio, SendGrid)
   - Zillow / Realtor.com (lead intake webhooks)

3. Configure for your market:
   - Set `config.license_state` to your operating state
   - Update `config.mls_provider` for your MLS access
   - Configure `config.crm_system` for your CRM

4. Load the workflow:
   ```bash
   paperclip workflow load workflow.yaml
   ```

## Real Estate Transaction Flow

```
Lead Capture --> Qualification --> Property Matching --> Showing Scheduling
                     |                                        |
               [Cold] --> Drip              [Feedback] --> Offer Preparation
                                                              |
                                                   Negotiation Support
                                                      /           \
                                              [Accepted]       [Rejected]
                                                  |                |
                                         Transaction Coord    Back to Matching
                                                  |
                                           Closing Checklist
                                                  |
                                         Post-Close Follow-up
```

## Customization

- **CRM system**: Change `config.crm_system` to your preferred CRM
- **MLS provider**: Update `config.mls_provider` for your market's MLS access
- **Lead scoring**: Adjust `lead-qualification.config.scoring_factors` weights
- **Qualification questions**: Modify `lead-qualification.config.conversation_ai.qualifying_questions`
- **Matching criteria**: Update `property-matching.config.matching_criteria` for your market
- **Offer strategy**: Change `offer-preparation.config.market_analysis.strategy`
- **State forms**: Set `offer-preparation.config.document_generation.state` to your state
- **Transaction milestones**: Customize `transaction-coordination.config.milestones`
- **Post-closing**: Update `closing-checklist.config.post_closing` for your follow-up strategy
- **Lead sources**: Add webhook triggers for additional lead sources (Facebook Ads, Google Ads)

## Expected Outputs

- Enriched lead profile with qualification score and engagement history
- Curated property matches with market analysis and comps
- Optimized showing tour route with branded showing packets
- Prepared offer with competitive pricing strategy
- Complete negotiation history with counter-offer tracking
- Transaction milestone tracker with vendor coordination
- Closing checklist with automated reminders
- Post-closing follow-up with review request and referral sequence

## Best Used With

- Real Estate MCP Bundle (MLS, CRM, showing service integrations)
- Property Valuation Agent skill (for automated CMA reports)
- Client Communication Agent skill (for personalized drip campaigns)
