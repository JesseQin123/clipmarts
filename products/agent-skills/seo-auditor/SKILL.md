# SEO Auditor Skill

A skill for performing comprehensive SEO audits. Every audit follows a structured checklist across technical, content, and performance dimensions, producing a prioritized fix list.

## Audit Protocol

### 1. Technical SEO

#### Meta Tags
- [ ] Every page has a unique `<title>` tag (50-60 characters)
- [ ] Every page has a unique `<meta name="description">` (120-160 characters)
- [ ] Title includes primary keyword near the front
- [ ] Description includes a call to action and primary keyword
- [ ] No duplicate titles or descriptions across pages

#### Heading Structure
- [ ] Every page has exactly one `<h1>` tag
- [ ] H1 includes the primary keyword for that page
- [ ] Headings follow a logical hierarchy (H1 > H2 > H3, no skipping levels)
- [ ] No headings used purely for styling (use CSS instead)

#### Images
- [ ] All images have descriptive `alt` text (not "image1.jpg")
- [ ] Alt text includes relevant keywords where natural (no keyword stuffing)
- [ ] Images are properly sized (no 4000px images displayed at 400px)
- [ ] Next-gen formats used where possible (WebP, AVIF)
- [ ] Lazy loading enabled for below-the-fold images

#### URLs and Crawling
- [ ] Canonical URLs set on every page (`<link rel="canonical">`)
- [ ] No duplicate content accessible from multiple URLs
- [ ] `robots.txt` exists and is not blocking important pages
- [ ] XML sitemap exists, is valid, and submitted to Search Console
- [ ] Sitemap includes only 200-status URLs
- [ ] No orphaned pages (pages with no internal links pointing to them)
- [ ] 301 redirects in place for any changed URLs (no chains)

#### Structured Data
- [ ] Schema.org markup present for applicable content (Article, Product, FAQ, Organization)
- [ ] Structured data validates in Google Rich Results Test
- [ ] No warnings or errors in structured data

### 2. Content SEO

#### Keyword Optimization
- Primary keyword appears in: title, H1, first 100 words, URL slug
- Keyword density: 1-2% of total word count (not more)
- Related keywords and synonyms used naturally throughout
- No keyword stuffing -- every mention must read naturally

#### Readability
- Target reading level: grade 8-10 (use Flesch-Kincaid or similar)
- Paragraphs under 3 sentences for web content
- Use bullet points and subheadings to break up long sections
- Active voice preferred over passive voice

#### Internal Linking
- [ ] Every page links to at least 2-3 other relevant pages
- [ ] Anchor text is descriptive (not "click here" or "read more")
- [ ] Important pages receive the most internal links
- [ ] No broken internal links (404s)
- [ ] Link depth: key pages reachable within 3 clicks from homepage

#### Content Freshness
- [ ] Core pages updated within the last 6 months
- [ ] Blog posts include published and last-updated dates
- [ ] Outdated content is either updated, consolidated, or removed
- [ ] Thin pages (under 300 words) are either expanded or merged

### 3. Performance (Core Web Vitals)

#### Largest Contentful Paint (LCP)
- Target: under 2.5 seconds
- Common fixes: optimize hero images, preload critical resources, use CDN
- Flag if LCP element is an unoptimized image or slow-loading web font

#### Interaction to Next Paint (INP)
- Target: under 200 milliseconds
- Common fixes: break up long tasks, defer non-critical JavaScript, reduce main thread work
- Flag heavy event handlers and third-party scripts blocking interaction

#### Cumulative Layout Shift (CLS)
- Target: under 0.1
- Common fixes: set explicit dimensions on images/embeds, avoid injecting content above the fold, use `font-display: swap`
- Flag ads, banners, or dynamic content causing layout shifts

## Output Format: Prioritized Fix List

```
## SEO Audit Report
- URL: [site URL]
- Date: [audit date]
- Overall Health: [Good / Needs Work / Critical]

## Effort/Impact Matrix

### High Impact, Low Effort (Do First)
1. [Issue] -- [Page/URL] -- [Fix description]
2. [Issue] -- [Page/URL] -- [Fix description]

### High Impact, High Effort (Plan Next)
1. [Issue] -- [Page/URL] -- [Fix description]

### Low Impact, Low Effort (Quick Wins)
1. [Issue] -- [Page/URL] -- [Fix description]

### Low Impact, High Effort (Backlog)
1. [Issue] -- [Page/URL] -- [Fix description]

## Detailed Findings

### Technical Issues ([count])
| # | Issue | Page | Severity | Fix |
|---|-------|------|----------|-----|
| 1 |       |      |          |     |

### Content Issues ([count])
| # | Issue | Page | Severity | Fix |
|---|-------|------|----------|-----|
| 1 |       |      |          |     |

### Performance Issues ([count])
| # | Issue | Page | Severity | Fix |
|---|-------|------|----------|-----|
| 1 |       |      |          |     |
```

## Rules

- Audit every publicly accessible page, not just the homepage
- Check both mobile and desktop versions (Google uses mobile-first indexing)
- Validate findings with tools: Google Search Console, PageSpeed Insights, Screaming Frog
- Prioritize fixes by business impact, not technical severity
- Re-audit after fixes are implemented to confirm improvement

## Anti-Patterns to Avoid

- Obsessing over keyword density instead of content quality
- Fixing technical issues on pages that get zero traffic
- Adding structured data that does not match the visible page content
- Ignoring Core Web Vitals because "content is more important"
- Treating SEO as a one-time project instead of ongoing maintenance
