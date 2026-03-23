---
name: Lead-to-Listing Workflow
description: Workflow recipe: Lead-to-Listing Workflow
slug: lead-to-listing
---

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


## Workflow Definition

```yaml
# Lead-to-Listing Workflow
# End-to-end real estate transaction automation from lead capture through closing
# Handles qualification, property matching, showings, offers, and transaction coordination

name: lead-to-listing
version: "1.0"
description: Automate the real estate transaction lifecycle from lead capture through closing
industry: real-estate

triggers:
  - type: manual
    label: Add new lead manually
  - type: webhook
    source: website
    event: lead-form-submitted
  - type: webhook
    source: zillow
    event: lead-received
  - type: webhook
    source: realtor-com
    event: inquiry-received

config:
  crm_system: follow-up-boss  # or kvcore, lofty, sierra
  mls_provider: rets  # or spark-api, bridge-api
  market: residential
  license_state: CA

stages:
  # --- Stage 1: Lead Capture ---
  - id: lead-capture
    name: Capture and enrich lead information
    agent: capture-agent
    skill: lead-intake
    action: capture-lead
    input:
      source: "{{ trigger.source }}"
      lead_data: "{{ trigger.lead_data }}"
    config:
      capture_fields:
        - name
        - email
        - phone
        - property_interest  # buy, sell, rent
        - budget_range
        - preferred_areas
        - timeline
      enrichment:
        - social-profile-lookup
        - property-ownership-check
        - mortgage-pre-qualification-estimate
      source_tracking: true
      utm_capture: true
      duplicate_detection:
        match_on: [email, phone]
        merge_strategy: update-existing
      auto_response:
        enabled: true
        delay_seconds: 30
        channel: [email, sms]
        personalize: true
    output: captured_lead
    timeout: 5m

  # --- Stage 2: Lead Qualification ---
  - id: lead-qualification
    name: Score and qualify the lead
    agent: qualification-agent
    skill: lead-scorer
    action: qualify-lead
    input:
      lead: "{{ stages.lead-capture.output }}"
    config:
      scoring_model: weighted
      scoring_factors:
        - timeline_urgency: 25
        - budget_verified: 20
        - pre_approved: 20
        - engagement_level: 15
        - motivation_signals: 10
        - referral_source: 10
      qualification_levels:
        hot: { min_score: 80, action: immediate-contact }
        warm: { min_score: 50, action: nurture-sequence }
        cold: { min_score: 0, action: long-term-drip }
      conversation_ai:
        enabled: true
        channels: [sms, email]
        qualifying_questions:
          - "Are you pre-approved for a mortgage?"
          - "What is your ideal move-in timeline?"
          - "Are you currently working with another agent?"
          - "What neighborhoods are you most interested in?"
      disqualification_signals:
        - already-under-contract
        - just-browsing-no-timeline
        - outside-service-area
    output: qualified_lead
    timeout: 48h

  # --- Stage 3: Property Matching ---
  - id: property-matching
    name: Match lead with suitable properties
    agent: matching-agent
    skill: property-matcher
    action: find-matches
    input:
      lead: "{{ stages.lead-qualification.output }}"
    config:
      mls_source: "{{ config.mls_provider }}"
      matching_criteria:
        - price_range
        - location
        - bedrooms
        - bathrooms
        - square_footage
        - property_type
        - lot_size
        - year_built
        - school_district
        - commute_time_to_work
      scoring:
        must_have_weight: 3
        nice_to_have_weight: 1
        dealbreaker_weight: -5
      results:
        max_initial: 10
        refresh_frequency: daily
        new_listing_alerts: true
      market_analysis:
        include_comps: true
        include_price_history: true
        include_neighborhood_stats: true
      presentation_format: branded-email
    output: matched_properties
    timeout: 10m

  # --- Stage 4: Showing Scheduling ---
  - id: showing-scheduling
    name: Schedule and coordinate property showings
    agent: showing-agent
    skill: showing-coordinator
    action: schedule-showings
    input:
      lead: "{{ stages.lead-qualification.output }}"
      properties: "{{ stages.property-matching.output }}"
    config:
      scheduling_method: self-service  # or agent-coordinated
      showing_service: showingtime  # or calendly, custom
      route_optimization: true
      max_showings_per_tour: 5
      buffer_minutes: 15
      confirmation_flow:
        - send-calendar-invite
        - confirm-listing-agent
        - send-showing-packet
      showing_packet:
        - property-details
        - comparable-sales
        - neighborhood-info
        - mortgage-estimate
      feedback_collection:
        post_showing: true
        questions:
          - "Overall impression (1-5)?"
          - "Would you like to make an offer?"
          - "Any concerns about the property?"
        auto_adjust_matching: true
    rules:
      - if: "feedback.wants_offer == true"
        action: proceed-to-offer
      - if: "all_showings_negative"
        action: refine-matching-criteria
        notify: agent
    output: showing_results
    timeout: 14d

  # --- Stage 5: Offer Preparation ---
  - id: offer-preparation
    name: Prepare and submit purchase offer
    agent: offer-agent
    skill: offer-builder
    action: prepare-offer
    input:
      lead: "{{ stages.lead-qualification.output }}"
      property: "{{ stages.showing-scheduling.output.selected_property }}"
    config:
      offer_components:
        - purchase-price
        - earnest-money-deposit
        - financing-terms
        - contingencies
        - closing-date
        - possession-date
        - inclusions-exclusions
        - inspection-period
      market_analysis:
        comp_radius_miles: 1
        comp_timeframe_months: 6
        suggest_offer_price: true
        strategy: competitive  # competitive, below-ask, above-ask
      contingencies:
        standard:
          - financing
          - inspection
          - appraisal
          - title
        optional:
          - home-sale
          - hoa-review
      document_generation:
        template: state-approved  # use state-specific forms
        state: "{{ config.license_state }}"
        digital_signature: true
    output: prepared_offer
    timeout: 4h

  # --- Stage 6: Negotiation Support ---
  - id: negotiation-support
    name: Track and support offer negotiation
    agent: negotiation-agent
    skill: negotiation-tracker
    action: manage-negotiation
    input:
      offer: "{{ stages.offer-preparation.output }}"
      lead: "{{ stages.lead-qualification.output }}"
    config:
      tracking:
        - offer-submitted
        - counter-received
        - counter-sent
        - accepted
        - rejected
        - expired
      response_deadline_hours: 24
      counter_offer_support:
        market_data: true
        comparable_analysis: true
        strategy_suggestions: true
      max_rounds: 5
      escalation_triggers:
        - multiple-offer-situation
        - appraisal-gap
        - inspection-issues
      communication_log: true
    rules:
      - if: "status == 'accepted'"
        action: proceed-to-transaction
      - if: "status == 'rejected'"
        action: return-to-matching
        notify: [agent, buyer]
      - if: "round_count > config.max_rounds"
        action: agent-intervention
        notify: agent
    output: negotiation_result
    timeout: 14d

  # --- Stage 7: Transaction Coordination ---
  - id: transaction-coordination
    name: Coordinate all transaction milestones
    agent: transaction-agent
    skill: transaction-manager
    action: coordinate-transaction
    input:
      deal: "{{ stages.negotiation-support.output }}"
      lead: "{{ stages.lead-qualification.output }}"
    config:
      milestones:
        - earnest-money-deposit
        - inspection-scheduling
        - inspection-review
        - appraisal-ordering
        - appraisal-review
        - loan-approval
        - title-search
        - title-insurance
        - homeowners-insurance
        - final-walkthrough
        - closing-scheduling
      deadline_tracking: true
      document_management:
        - inspection-report
        - appraisal-report
        - loan-documents
        - title-commitment
        - closing-disclosure
      vendor_coordination:
        - inspector
        - appraiser
        - lender
        - title-company
        - insurance-agent
      status_updates:
        frequency: milestone-based
        recipients: [buyer, seller-agent, lender, title-company]
    output: transaction_status
    timeout: 45d

  # --- Stage 8: Closing Checklist ---
  - id: closing-checklist
    name: Manage pre-closing tasks and closing day
    agent: closing-agent
    skill: closing-coordinator
    action: manage-closing
    input:
      transaction: "{{ stages.transaction-coordination.output }}"
      lead: "{{ stages.lead-qualification.output }}"
    tasks:
      - verify-all-contingencies-cleared
      - confirm-closing-date-and-location
      - review-closing-disclosure
      - coordinate-final-walkthrough
      - prepare-closing-documents
      - confirm-wire-transfer-instructions
      - attend-closing
      - distribute-keys
      - send-congratulations
      - request-review-and-referral
    config:
      pre_closing_checklist:
        days_before_closing:
          14: [review-closing-disclosure, confirm-insurance]
          7: [schedule-final-walkthrough, confirm-wire-instructions]
          3: [final-walkthrough, verify-repairs]
          1: [confirm-closing-appointment, prepare-documents]
          0: [attend-closing, distribute-keys]
      post_closing:
        - send-thank-you-gift
        - request-online-review
        - add-to-past-client-nurture
        - anniversary-reminder-setup
        - referral-request-sequence
      commission_tracking: true
    output: closing_result
    timeout: 7d

error_handling:
  max_retries: 2
  on_failure: notify-agent
  notification_channel: sms
  on_deal_fallthrough:
    action: return-to-property-matching
    notify: [agent, buyer]
    reason_tracking: true
  on_deadline_missed:
    action: escalate
    notify: [agent, broker]
  on_financing_issue:
    action: connect-with-lender
    notify: [agent, buyer, lender]

notifications:
  channels:
    - type: sms
      target: lead
      events: [new-match, showing-confirmed, offer-update, milestone-complete]
    - type: email
      target: lead
      events: [property-matches, showing-packet, offer-submitted, closing-details]
    - type: sms
      target: agent
      events: [hot-lead, offer-response, deadline-approaching, deal-update]
    - type: email
      target: agent
      events: [daily-pipeline-summary, transaction-milestone, commission-summary]
    - type: crm
      target: follow-up-boss
      events: [lead-status-change, deal-stage-change, activity-logged]

```
