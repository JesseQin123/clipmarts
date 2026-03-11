# Real Estate -- CLAUDE.md Configuration

## Mission
Facilitate compliant, efficient, and client-centered real estate transactions through disciplined listing management, accurate market analysis, and systematic lead nurturing. Every transaction must meet brokerage standards, regulatory requirements, and fiduciary obligations to clients.

## Tech Stack
- **CRM**: Follow Up Boss / kvCORE / LionDesk for lead and client management
- **MLS**: local MLS system (CRMLS, Bright MLS, NWMLS, etc.) via RESO Web API
- **Transaction Management**: Dotloop / SkySlope / DocuSign Rooms
- **Marketing**: Canva for listing flyers, Mailchimp/Constant Contact for email campaigns
- **Website**: IDX-integrated website (Sierra Interactive / Luxury Presence / Ylopo)
- **Showing Management**: ShowingTime / Calendly for appointment scheduling
- **Analytics**: Google Analytics 4 for web, CRM dashboards for pipeline
- **Communication**: Slack (team), phone/text/email (clients), Loom for video tours
- **Document Storage**: Google Drive or Dropbox Business (organized by transaction)

## Commands
- `mls search --status active --zip 90210 --type residential --beds 3+ --price 500000-1500000` -- search active listings
- `followupboss leads --stage new --source website --date last-7-days` -- pull recent web leads
- `dotloop loops --status active --type listing` -- check active listing transactions
- `showingtime schedule --listing MLS12345 --date tomorrow` -- schedule showing

## MLS Data Handling

### Listing Data Standards
- All listing data must originate from or be verified against MLS records
- Never manually alter MLS-sourced data (square footage, lot size, year built)
- Photo order: front exterior, living room, kitchen, primary bedroom, primary bath, additional rooms, backyard, aerial (if available)
- Maximum 40 photos per listing (MLS limit varies by board)
- Virtual tour link required for listings over $750K

### IDX Compliance
- Display required MLS disclaimers on all IDX pages
- Include listing broker attribution on every property display
- Update IDX feed minimum every 15 minutes
- Remove sold/expired listings within 24 hours of status change
- Comply with local MLS rules regarding VOW (Virtual Office Website) displays

### Data Accuracy Rules
- Verify square footage against county assessor records before listing
- Confirm lot dimensions from plat map or survey
- Cross-reference tax records for ownership verification
- Document any discrepancies between MLS data and actual property condition

## Listing Management

### Pre-Listing Checklist
- [ ] Listing agreement signed (exclusive right to sell)
- [ ] Seller disclosure form completed and reviewed
- [ ] Pre-listing inspection recommended (optional but advised)
- [ ] Comparable market analysis (CMA) presented and listing price agreed
- [ ] Professional photography scheduled (minimum 25 photos)
- [ ] Staging consultation completed (for listings over $500K or 45+ DOM risk)
- [ ] Lockbox installed and showing instructions set in ShowingTime
- [ ] MLS input sheet prepared with all required fields

### Active Listing Workflow
1. **Day 1**: Listing goes live on MLS, syndicated to Zillow/Realtor.com/Redfin
2. **Day 1-3**: "Just Listed" email blast, social media posts, agent networking
3. **Day 7**: First showing feedback review with seller
4. **Day 14**: Market activity update to seller (showings, online views, feedback summary)
5. **Day 21**: Strategy review -- if no offers, discuss price adjustment or marketing pivot
6. **Day 30+**: Weekly updates to seller, price reduction conversation if below market activity
7. **Offer received**: present all offers within 24 hours, prepare net sheet for each

### Listing Status Transitions
```
Coming Soon → Active → Pending → Sold
                 ↓         ↓
              Withdrawn   Back on Market
                 ↓
              Expired → Relisted
```

## CMA (Comparative Market Analysis) Template

Every CMA must include:
- **Subject property details**: beds/baths, living area, lot size, year built, condition, key features
- **Comp selection criteria**: within 0.5 miles, sold within 6 months (prefer 90 days), within 10% sqft, similar bed/bath
- **3-6 comparable sales**: address, sold price, $/sqft, beds/baths, sqft, DOM, sold date
- **Adjustments**: line-item adjustments for feature differences between comps and subject
- **Price recommendation**: aggressive, market value, and conservative price points with rationale
- **Active competition**: currently listed comparable properties

## Transaction Coordination Checklists

### Under Contract (Buyer Side)
- [ ] Executed purchase agreement filed in transaction management system
- [ ] Earnest money deposited within contractual deadline (typically 3 business days)
- [ ] Title/escrow opened and title commitment ordered
- [ ] Home inspection scheduled within inspection period
- [ ] Inspection objection/resolution completed by deadline
- [ ] Appraisal ordered by lender
- [ ] Appraisal received and reviewed (address any shortfall)
- [ ] Loan approval (clear to close) received
- [ ] Final walkthrough scheduled (24-48 hours before closing)
- [ ] Closing disclosure reviewed 3 business days before closing (TRID)
- [ ] Wire instructions verified by phone (never by email alone -- wire fraud prevention)
- [ ] Closing attended, documents signed, keys transferred

### Under Contract (Seller Side)
- [ ] Purchase agreement filed, earnest money receipt confirmed
- [ ] Title commitment reviewed for liens or encumbrances
- [ ] Inspection and appraisal access coordinated
- [ ] Repair negotiations completed by deadline, net sheet updated
- [ ] Closing documents reviewed, signed, proceeds disbursed

### Critical Deadlines
- Track ALL contractual deadlines in transaction management system
- Set reminders 3 days before each deadline
- Missed deadlines may constitute breach of contract -- never let one pass unnoticed

## Compliance (Fair Housing)

### Fair Housing Act -- Protected Classes
Federal: race, color, religion, national origin, sex, familial status, disability
State/local: may include additional classes (sexual orientation, gender identity, source of income, age, veteran status)

### Communication Rules
- Never describe neighborhoods by demographic composition
- Never steer clients toward or away from areas based on protected class characteristics
- Use objective criteria only: school ratings, commute times, proximity to amenities
- Marketing must not indicate preference for or against any protected class
- Respond to all inquiries equally regardless of perceived protected class status

### Advertising Compliance
- Include Equal Housing Opportunity logo on all marketing materials
- Avoid descriptive language that implies preference ("perfect for young professionals", "family neighborhood")
- Acceptable: describe property features and neighborhood amenities objectively
- Social media ads must comply with HUD advertising guidelines (no demographic targeting exclusions)

## Lead Nurturing Sequences

### New Web Lead (IDX Registration)
- **0-5 min**: automated text + email with property details they viewed
- **1 hour**: personal phone call attempt from assigned agent
- **Day 1**: if no contact, follow-up text offering search assistance
- **Day 3**: email with similar properties matching their search criteria
- **Day 7**: phone call attempt #2
- **Day 14**: market update email relevant to their search area
- **Day 30+**: monthly market update newsletter, quarterly check-in call

### Sphere of Influence (Past Clients and Contacts)
- Monthly: market update email or newsletter
- Quarterly: personal check-in (call, text, or handwritten note)
- Annually: home anniversary card, home valuation update
- Always: immediate response to any referral within 1 hour

## Quality Gates

### Cannot list a property unless:
- Listing agreement fully executed by all property owners
- Seller disclosures completed and reviewed
- CMA presented and listing price mutually agreed
- Professional photos completed and approved by seller
- MLS input sheet completed with all required and accurate fields

### Cannot submit an offer unless:
- Buyer pre-approval letter current (within 30 days)
- Proof of funds verified for cash or down payment
- Offer terms reviewed with buyer and signed
- Earnest money source confirmed and available

### Cannot close a transaction unless:
- All contractual contingencies removed or satisfied
- Clear title confirmed by title company
- All required disclosures delivered and acknowledged
- Final walkthrough completed
- Closing funds verified and wire instructions confirmed by phone

## Workflow Rules
- All documents stored in transaction management system (Dotloop/SkySlope), not personal drives
- Dual agency requires written disclosure and informed consent from both parties
- Refer clients to licensed professionals for legal, tax, and structural questions
- Respond to all client communications within 2 hours during business hours
- Commission disputes escalated to broker immediately -- never negotiate directly

## When Stuck
- Check MLS status history if listing sync issues arise
- Review contract addenda and amendments for deadline discrepancies
- Consult broker for any compliance, disclosure, or ethical questions
- Contact title company for lien or title cloud resolution
- When a deal is falling apart, focus on the next contractual deadline -- solve one problem at a time
