function build() {
// Site content for the service pages, pricing table, process steps and contact form.
// Edit the data here; pages pick it up at build time.
  var SERVICES = [
    { id: 'strategy', core: true, tag: 'Step 1', name: 'Understand',
      short: 'Research on your customers, competitors, menu, and prices, from a quick snapshot to a full study.',
      headline: 'Know your customers before you spend a dollar.',
      intro: 'Big brands don’t guess. They study their customers and competitors first, then decide. We bring that same research to small businesses, starting with a quick snapshot of where you stand and building up to a full customer study when you’re ready.',
      get: ['A scorecard of how you compare with 3–5 nearby competitors', 'Your top 3 opportunities, in plain language', 'A customer survey built around your biggest question', 'Customer segments: who buys, why, and what they’re worth', 'Pricing research that shows what customers will pay', 'A clear report you can read in minutes'],
      fit: ['You’re not sure who your best customers are', 'You don’t know how you stack up against nearby competitors', 'You face a big decision on pricing, your menu, or a new location', 'You want facts before you spend more on marketing'],
      faq: [
        ['Which tier should I start with?', 'Most owners start with a Snapshot. It shows where you stand today for $500. A Pulse survey answers one key question next month, and a Deep Dive maps your customers for the year ahead. Each tier builds on the one before it.'],
        ['How do you reach my customers?', 'We survey your own customers by email, text, QR codes, or in person. For a Deep Dive we can also add a survey panel, and panel costs are passed through at cost.'],
        ['Do I need research before anything else?', 'Not always. You can start with Plan or Grow. But research is the fastest way to stop guessing, and every step after it works better with it.'],
        ['Do you use AI?', 'Yes, and it’s part of how we keep big-brand research affordable. AI helps us draft surveys, process data, and spot patterns faster. Every question, finding, and recommendation is checked and delivered by a person. Your data stays private and is never used to train AI models.']
      ] },
    { id: 'digital-optimization', core: true, tag: 'Step 2', name: 'Plan',
      short: 'Social and website audits, a brand refresh, and a clear plan for where to spend.',
      headline: 'Turn what you know into a plan that fits your budget.',
      intro: 'Before you spend more, we check what you already have. We audit your social pages and website, make sure your business looks the same everywhere customers find you, and turn it all into a plan you can follow: who to target, what to say, and where to spend.',
      get: ['A social media audit of Instagram, Facebook, and Google', 'A website audit for speed, search, tracking, and mobile', 'A check that your name, hours, logo, and photos match everywhere', 'A refreshed logo, colors, and fonts when your look needs it', 'A go-to-market plan with priorities, budget, and timeline', 'Hourly consulting or a monthly advisory retainer'],
      fit: ['Your website gets visits but few calls', 'Your website, Google, Yelp, and Instagram don’t look like the same business', 'You’re spending on marketing without a plan', 'You want a senior second opinion without a full-time hire'],
      faq: [
        ['What’s in the audit bundle?', 'Both audits, social and website, plus a consistency check of your name, hours, logo, and photos across Google, Yelp, your website, and Instagram. It’s $650, a little less than buying them separately.'],
        ['Do I need a new logo?', 'Not always. A brand refresh can be as simple as tightening your colors and fonts. When a new logo makes sense, we design it with you and hand over a one-page guide.'],
        ['Do I need to give you my passwords?', 'No. You add us as an admin on your website, Google, and Meta accounts, and you can remove us at any time. Your accounts and data stay yours.'],
        ['Can I book you by the hour?', 'Yes. Hourly consulting is $150 an hour and works well for a focused question, like an agency proposal or a pricing decision. For regular support, the advisory retainer starts at $1,500 a month.']
      ] },
    { id: 'digital-marketing', core: true, tag: 'Step 3', name: 'Grow',
      short: 'Websites, photos, content, and Google, Meta, and TikTok ads, priced for owners who can’t do it all.',
      headline: 'Bring in new customers, and know where each one came from.',
      intro: 'Most owners don’t have the time, budget, or experience to wear every marketing hat. We handle the hands-on work: a website that brings in calls, photos and posts that look like your business, and ads aimed at the customers who matter most. Tracking comes free, so no customer gets lost.',
      get: ['A starter website (1–3 pages) or a full site, built for phones', 'Site Care: hosting, backups, and updates, monthly or yearly', 'On-site photo shoots of your space, team, and products', 'Monthly posts and photos, scheduled for you', 'Google, Meta, and TikTok ads with a monthly report', 'Free tracking of every call, form, and booking'],
      fit: ['Your website is outdated, missing, or not bringing in calls', 'You need fresh photos and posts but don’t have the time', 'You’re boosting posts without a plan', 'You can’t tell which ads pay off'],
      faq: [
        ['Who owns my website and domain?', 'You do. Your domain is registered in your name and you pay the registrar directly. If you ever leave, your site and data go with you.'],
        ['What does tracking include?', 'Google Analytics, click-to-call and form alerts, booking alerts, Google and Meta tags, and tagged social links. It’s free with any website or ads plan, and every Grow project gets a free 30-day check-in.'],
        ['Who pays for the ads?', 'You pay the ad platforms directly for ad spend. Our fee covers planning, management, and the monthly report.'],
        ['Can you host and update my site?', 'Yes. Site Care Basic is $50 a month or $500 a year for hosting, backups, and a monthly health check. Site Care Plus is $150 a month or $1,500 a year and adds up to 2 hours of updates each month with priority turnaround.']
      ] },
  ];
  var STEPS = [
    ['Talk', 'Free · 20 min', 'A quick call about your business, goals, and budget.'],
    ['Scope', 'Within 1 week', 'We pick the right step for you and send a written proposal with a clear price.'],
    ['Do', 'Typically 2–8 weeks', 'We do the research or build the work, with regular check-ins.'],
    ['Review', 'Ongoing', 'We walk you through the results and clear next steps.']
  ];

  function esc(s) { return s.replace(/&/g, '&amp;'); }
  var GFG_SLUG = {"home": "/", "services": "/services/", "strategy": "/understand/", "digital-optimization": "/plan/", "digital-marketing": "/grow/", "about": "/about/", "pricing": "/pricing/", "contact": "/contact/", "privacy": "/privacy/", "terms": "/terms/", "portfolio": "/portfolio/", "packages": "/packages/"};
  var GFG_ALIAS = { 'consumer-insights': 'strategy', 'marketing-strategy': 'strategy', 'website-optimization': 'digital-optimization', 'web-design': 'digital-optimization' };
  function gfgPath(id) { id = GFG_ALIAS[id] || id; return GFG_SLUG[id] || '/'; }
  var out = {};
  // Service cards (home + overview)
  var core = SERVICES.filter(function (s) { return s.core; });
  var also = SERVICES.filter(function (s) { return !s.core; });
  var coreCards = core.map(function (s) {
    return '<div class="svc">' + (s.tag === s.name ? '' : '<span class="tag">' + s.tag + '</span>') + '<h3>' + esc(s.name) + '</h3><p>' + s.short + '</p>' +
      '<a class="more" href="#' + s.id + '" data-go="' + s.id + '">Explore ' + esc(s.name) + '&nbsp;→</a></div>';
  }).join('');
  var alsoCards = also.map(function (o) {
    return '<a href="#' + o.id + '" data-go="' + o.id + '"><span class="tag">' + o.tag + '</span><strong>' + esc(o.name) + '</strong><span>Learn more →</span></a>';
  }).join('');
  out['all-core'] = coreCards;
  var steps = STEPS.map(function (st, i) {
    return '<li><span class="n" aria-hidden="true"></span><span class="when">' + st[1] + '</span><strong>' + esc(st[0]) + '</strong><span class="d">' + st[2] + '</span></li>';
  }).join('');
  out['home-steps'] = steps;
  out['svc-steps'] = steps;

  // Service pages
  var PKG = {
    insights: { title: 'Understand packages', note: 'Each tier builds on the one before it. Survey panel costs are passed through at cost.', items: [{"n": "Snapshot", "t": "Right now", "p": "$500", "mo": false}, {"n": "Pulse", "t": "Next month", "p": "$1,500", "mo": false}, {"n": "Deep Dive", "t": "Next year", "p": "$3,500", "mo": false}] },
    optimize: { title: 'Plan packages', note: 'Every project starts with a free call and a written quote.', items: [{"n": "Social media audit", "p": "$250", "mo": false}, {"n": "Website audit", "p": "$500", "mo": false}, {"n": "Audit bundle", "p": "$650", "mo": false}, {"n": "Brand refresh", "p": "$1,000", "mo": false}, {"n": "Full Blueprint", "p": "$6,500", "mo": false}, {"n": "Advisory retainer", "p": "$1,500", "mo": true}] },
    grow: { title: 'Grow plans', note: 'Ad spend is paid directly to the platforms.', items: [{"n": "Starter website", "p": "$1,500", "mo": false}, {"n": "Photo shoot", "p": "$500", "mo": false}, {"n": "Site Care", "p": "$50", "mo": true}, {"n": "Ads", "p": "$150", "mo": true}, {"n": "Content", "p": "$400", "mo": true}] }
  };
  var PKG_FOR = { 'strategy': 'insights', 'digital-optimization': 'optimize', 'digital-marketing': 'grow' };
  var PKG_META = { insights: { label: 'Understand', page: 'strategy' }, optimize: { label: 'Plan', page: 'digital-optimization' }, grow: { label: 'Grow', page: 'digital-marketing' } };
  function priceNum(p) { return parseInt(String(p).replace(/[^0-9]/g, ''), 10) || 0; }
  function packagesBlock(id) {
    var g = PKG[PKG_FOR[id]];
    if (!g) return '';
    var once = g.items.filter(function (x) { return !x.mo; }), mo = g.items.filter(function (x) { return x.mo; });
    var lo = function (xs) { return xs.reduce(function (m, x) { return priceNum(x.p) < priceNum(m.p) ? x : m; }); };
    var cards = [];
    if (once.length) cards.push('<div class="price-stat"><span>Projects from</span><strong>' + lo(once).p + '</strong></div>');
    if (mo.length) cards.push('<div class="price-stat"><span>' + (once.length ? 'Ongoing support from' : 'Monthly plans from') + '</span><strong>' + lo(mo).p + '<em>/mo</em></strong></div>');
    return '<div class="stack svc-sec" style="gap:16px" id="' + id + '-pricing"><h2>Pricing</h2><div class="price-stats">' + cards.join('') +
      '<div class="price-stat price-cta"><span>Every project starts with a free call and a written quote.</span><a class="more" href="#pricing" data-go="pricing">See all pricing →</a></div></div></div>';
  }
  var LINEUP = [
    { id: 'understand', step: 'Step 1', n: 'Understand', sub: 'Research on your customers, competitors, menu, and prices. Each tier builds on the last.', rows: [
      { n: 'Snapshot', t: 'Where you stand right now', p: '$500', d: 'How you compare with 3–5 nearby competitors on reviews, social, menu and prices, and website. A one-page scorecard plus your top 3 opportunities.' },
      { n: 'Pulse', t: 'What to do next month', p: '$1,500', d: 'A 10–12 question survey of your customers, built around the one question that matters most to you right now.' },
      { n: 'Deep Dive', t: 'Where to go next year', p: '$3,500', d: 'A 15–25 question survey with customer segments and a detailed report on who buys, why, and what they’ll pay. Survey panel costs are passed through at cost.' }
    ] },
    { id: 'plan', step: 'Step 2', n: 'Plan', sub: 'Audits and strategy that turn what we learn into a clear plan.', rows: [
      { n: 'Social media audit', p: '$250', d: 'A review of your Instagram, Facebook, and Google profiles with a short visual report and your top fixes.' },
      { n: 'Website audit', p: '$500', d: 'Speed, search, tracking, and how easy it is to call or book from a phone. $750 when we also review your Google Analytics and Search Console data.' },
      { n: 'Audit bundle', p: '$650', d: 'Both audits, plus a check that your name, hours, logo, and photos match across Google, Yelp, your website, and Instagram.' },
      { n: 'Brand refresh', p: '$1,000–$2,000', d: 'An updated logo, colors, and fonts, with a one-page guide so everything looks like the same business.' },
      { n: 'Full Blueprint', p: '$6,500', d: 'Customer research, a competitor and pricing review, and a complete go-to-market plan: who to target, what to say, and where to spend.' },
      { n: 'Advisory retainer', pre: 'From', p: '$1,500', u: '/mo', d: 'Regular check-ins, data review, and a senior second opinion when you need one. Hourly consulting is $150/hr.' }
    ] },
    { id: 'grow', step: 'Step 3', n: 'Grow', sub: 'The hands-on work, priced for owners who can’t wear every hat.', rows: [
      { n: 'Starter website', p: '$1,500', d: 'A clean 1–3 page site with easy ways to call or book. A full site with more pages is $2,500.' },
      { n: 'Site Care', care: true, d: 'Hosting and upkeep for your website. Pay yearly and get two months free.' },
      { n: 'Photo shoot', pre: 'From', p: '$500', d: 'On-site photos of your space, team, and products, edited and ready to post.' },
      { n: 'Content and posting', p: '$400–$800', u: '/mo', d: 'Fresh photos and posts each month, scheduled for you. Pick a light plan or a full one.' },
      { n: 'Ads management', pre: 'From', p: '$150', u: '/mo', d: 'Google, Meta, and TikTok campaigns with a plain-language monthly report. Ad spend is paid to the platforms directly.' }
    ] }
  ];
  var CARE = [
    { n: 'Basic', mo: '$50', yr: '$500', d: 'Hosting, SSL, backups, and a monthly health check. Updates $75/hr.' },
    { n: 'Plus', mo: '$150', yr: '$1,500', d: 'Everything in Basic, up to 2 hours of updates each month, and priority turnaround.' }
  ];
  var COMBOS = [
    ['Snapshot', 'Social media audit', '+Photo shoot'],
    ['Starter website', 'Site Care', 'Free tracking', '+Ads'],
    ['Deep Dive', 'Full Blueprint', '+Advisory retainer']
  ];
  function renderPricing() {
    var row = function (r) {
      if (r.care) {
        return '<div class="pr-row pr-care"><div class="pr-name"><h3>' + r.n + '</h3><p>' + r.d + '</p>' +
          '<div class="care-toggle" role="group" aria-label="Site Care billing"><button type="button" data-care="mo" aria-pressed="true">Monthly</button><button type="button" data-care="yr" aria-pressed="false">Yearly</button></div>' +
          '<div class="care-plans">' + CARE.map(function (c) {
            return '<div class="care-plan"><div class="care-top"><strong>' + c.n + '</strong><span class="care-price"><b data-mo="' + c.mo + '" data-yr="' + c.yr + '">' + c.mo + '</b><em data-mo="/mo" data-yr="/yr">/mo</em></span></div><p>' + c.d + '</p></div>';
          }).join('') + '</div></div></div>';
      }
      return '<div class="pr-row"><div class="pr-name"><h3>' + r.n + (r.t ? ' <span class="pr-when">' + r.t + '</span>' : '') + '</h3><p>' + r.d + '</p></div>' +
        '<div class="pr-price">' + (r.pre ? '<small>' + r.pre + '</small>' : '') + '<strong>' + r.p + '</strong>' + (r.u ? '<em>' + r.u + '</em>' : '') + '</div></div>';
    };
    return '<nav class="pr-jump" aria-label="Jump to a step">' + LINEUP.map(function (g, i) {
        return '<a href="#pr-' + g.id + '" data-scroll="pr-' + g.id + '"><span>' + (i + 1) + '</span>' + g.n + '</a>' + (i < LINEUP.length - 1 ? '<i aria-hidden="true">→</i>' : '');
      }).join('') + '</nav>' +
      LINEUP.map(function (g) {
        return '<section class="pr-panel pr-step" id="pr-' + g.id + '"><div class="pr-step-head"><span class="pr-step-n">' + g.step + '</span><h2>' + g.n + '</h2><p class="pr-panel-sub">' + g.sub + '</p></div>' + g.rows.map(row).join('') + '</section>';
      }).join('') +
      '<div class="pr-loop"><div class="pr-loop-ic" aria-hidden="true">↻</div><div><span class="eyebrow">Included free</span><h2>Know where every customer came from.</h2>' +
        '<p>Tracking is the loop that ties all three steps together. With any website or ads plan we set up Google Analytics, click-to-call and form alerts, booking alerts, Google and Meta tags, and tagged social links, so no customer gets lost. On its own, tracking setup is $400.</p>' +
        '<ul class="checks"><li>A free 30-day tracking check-in with every Grow project</li><li>You own your domain, accounts, and data. Always.</li><li>Paid call-tracking numbers are optional, billed by the provider</li></ul></div></div>' +
      '<div class="pr-combos"><h2>Common combinations</h2><p>Start anywhere. Most clients begin with one step and add the next when they’re ready. Dashed items are optional.</p>' +
      COMBOS.map(function (c) {
        return '<ul class="pr-combo">' + c.map(function (x, j) { return '<li' + (x.charAt(0) === '+' ? ' class="opt"' : '') + '>' + (j ? '<i aria-hidden="true">+</i>' : '') + '<span>' + (x.charAt(0) === '+' ? x.slice(1) + ', optional' : x) + '</span></li>'; }).join('') + '</ul>';
      }).join('') + '</div>';
  }
  out['pricing-list'] = renderPricing();
  var WEBSITE_BLOCK =
    '<div class="stack" style="gap:20px">' +
      '<div class="stack" style="gap:8px"><h2>Your website: fix it or build it new</h2><p class="lede">Your website is where most customers decide whether to reach out. The audit tells us whether a few fixes are enough, or whether a new site from Grow is the better investment.</p></div>' +
      '<div class="web-pair">' +
        '<div class="web-card"><span class="tag">Website optimization</span><h3>Make your current site work harder</h3>' +
          '<ul class="checks"><li>Speed and mobile fixes</li><li>Clear calls to action on key pages</li><li>SEO basics so customers can find you</li></ul>' +
          '<p class="web-best">Best when your site gets visits but too few inquiries.</p></div>' +
        '<div class="web-card"><span class="tag">Website creation</span><h3>A new site built around your customers</h3>' +
          '<ul class="checks"><li>Planned around your customer research</li><li>Mobile-first, with easy ways to call or book</li><li>Tracking and training included at launch</li></ul>' +
          '<p class="web-best">Best when your site is outdated, missing, or holding you back.</p></div>' +
      '</div>' +
      '<p class="form-note">Not sure which you need? We’ll tell you honestly during the audit. Often a few targeted fixes are enough.</p>' +
    '</div>';
  var ASKING = {
    'strategy': ['Who are my best customers, really?', 'How do we compare with the place down the street?', 'Would customers pay more for this?', 'What should we add to the menu next?'],
    'digital-optimization': ['Why isn’t my website bringing in calls?', 'Do my website and social pages look like the same business?', 'Do I need a new logo?', 'Where should my marketing dollars go?'],
    'digital-marketing': ['Should I advertise on Google, Facebook, or TikTok?', 'Do I need a new website?', 'How do I keep posting when I’m this busy?', 'Are my ads actually making money?']
  };
  var QA = [{"key": "segmentation", "tag": "Segmentation", "q": "Who are my most valuable customers?", "a": "A profile of your top customer groups and what each is worth"}, {"key": "drivers", "tag": "Drivers analysis", "q": "Why do they choose me?", "a": "The reasons people buy, ranked by impact"}, {"key": "pricing", "tag": "Pricing research", "q": "What will they pay?", "a": "A recommended price range backed by customer data"}, {"key": "attribution", "tag": "Attribution", "q": "Which channels bring them in?", "a": "Which channels drive sales and what each one costs"}, {"key": "positioning", "tag": "Positioning", "q": "What should my brand stand for?", "a": "A positioning map and the message to lead with"}];
  var HOW = {
    'strategy': [
      ['Snapshot', 'Right now · 1 week', 'We compare you with 3–5 nearby competitors on reviews, social, menu and prices, and website.', 'A one-page scorecard and your top 3 opportunities.'],
      ['Pulse', 'Next month · 2–3 weeks', 'We survey your customers around the one question that matters most right now.', 'A real answer, from real customers.'],
      ['Deep Dive', 'Next year · 6–8 weeks', 'A full survey with customer segments, drivers, and pricing.', 'Who buys, why, and what they’ll pay.']
    ],
    'digital-optimization': [
      ['Audit', '1–2 weeks', 'We review your social pages, website, and listings, and check that they all match.', 'A ranked list of what to fix.'],
      ['Refresh', '2–4 weeks', 'When it’s needed, we update your logo, colors, and fonts.', 'A look that’s the same everywhere.'],
      ['Plan', '1–2 weeks', 'We turn what we found into priorities, a budget, and a timeline.', 'Who to target, what to say, where to spend.']
    ],
    'digital-marketing': [
      ['Build', '2–6 weeks', 'We build your website, shoot your photos, or set up your ads, with tracking built in.', 'Everything ready to bring in customers.'],
      ['Launch and track', 'Day 1', 'We go live and confirm every call, form, and booking is tracked.', 'No customer gets lost.'],
      ['Check in', 'Day 30, then monthly', 'A free 30-day tracking check-in, then a plain-language report each month.', 'Know what each dollar brings back.']
    ]
  };
  function howBlock(id) {
    var st = HOW[id]; if (!st) return '';
    return '<div class="stack svc-sec" style="gap:20px" id="' + id + '-how"><h2>How it works</h2><ol class="steps steps-3">' + st.map(function (x) {
      return '<li><span class="n" aria-hidden="true"></span><span class="when">' + x[1] + '</span><strong>' + x[0] + '</strong><span class="d">' + x[2] + '</span><span class="get">' + x[3] + '</span></li>';
    }).join('') + '</ol></div>';
  }
  function examplesBlock() {
    return '<div class="stack" style="gap:20px" id="examples"><div class="ex-head"><div class="stack" style="gap:8px"><h2>Example studies</h2><p class="lede">Each study starts with one business question and ends with an answer you can act on.</p></div>' +
      '<div class="ex-nav"><button type="button" class="qc-btn ex-btn" data-ex-dir="-1" aria-label="Previous example" disabled>←</button><button type="button" class="qc-btn ex-btn" data-ex-dir="1" aria-label="Next example">→</button></div></div>' +
      '<div class="ex-track" tabindex="0" aria-label="Example studies, scroll sideways for more">' +
      QA.map(function (x) {
        return '<article class="ex-card" id="ex-' + x.key + '">' +
          '<button type="button" class="ex-open" data-lb="/img/slide-' + x.key + '.webp" data-lb-alt="Example: ' + x.q + '" aria-label="Enlarge example: ' + x.q + '">' +
          '<img src="/img/slide-' + x.key + '-800.webp" width="800" height="537" loading="lazy" decoding="async" alt=""></button>' +
          '<div class="ex-card-text"><span class="tag">' + x.tag + '</span><h3>' + x.q + '</h3><p class="ex-get"><span>You get</span>' + x.a + '</p></div></article>';
      }).join('') + '</div><p class="form-note">Examples are illustrative. Your answers come from your own customers and market.</p></div>';
  }
  var REPORT_BLOCK =
    '<div class="stack" style="gap:20px">' +
      '<div class="stack" style="gap:8px"><h2>What you see every month</h2><p class="lede">A one-page report in plain language: what you spent, what it brought in, and what we recommend next.</p></div>' +
      '<div class="report">' +
        '<div class="report-top"><strong>Monthly results</strong><span class="report-flag">Sample report · numbers for illustration</span></div>' +
        '<div class="report-kpis">' +
          '<div><span>Leads</span><strong>48</strong><em class="up">▲ 22% vs. last month</em></div>' +
          '<div><span>Cost per lead</span><strong>$31</strong><em class="up">▼ 15% vs. last month</em></div>' +
          '<div><span>Calls from ads</span><strong>19</strong><em class="up">▲ 6 more calls</em></div>' +
          '<div><span>Ad spend</span><strong>$1,500</strong><em>On budget</em></div>' +
        '</div>' +
        '<div class="report-body">' +
          '<div><h4>Leads by channel</h4><ul class="report-bars">' +
            '<li><span>Google Search</span><b style="width:100%"></b><em>26</em></li>' +
            '<li><span>Meta ads</span><b style="width:54%"></b><em>14</em></li>' +
            '<li><span>Instagram</span><b style="width:31%"></b><em>8</em></li>' +
          '</ul></div>' +
          '<div><h4>Next month, we recommend</h4><ul class="checks"><li>Move $200 from Instagram to Google Search</li><li>Test a new offer headline on Meta</li><li>Add call tracking to the booking page</li></ul></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  var PROOF_LABEL = { 'strategy': 'Examples', 'digital-optimization': 'Fix or build', 'digital-marketing': 'Sample report' };
  function proofBlock(id) {
    var html = id === 'strategy' ? examplesBlock() : id === 'digital-optimization' ? WEBSITE_BLOCK : id === 'digital-marketing' ? REPORT_BLOCK : '';
    return html ? '<div class="svc-sec" id="' + id + '-proof">' + html + '</div>' : '';
  }
  function jumpNav(id) {
    var items = [['how', 'How it works'], ['proof', PROOF_LABEL[id]], ['pricing', 'Pricing'], ['faq', 'Questions']];
    return '<nav class="jump" aria-label="On this page"><span>Jump to</span>' + items.filter(function (x) { return x[1]; }).map(function (x) {
      return '<a href="#' + id + '" data-scroll="' + id + '-' + x[0] + '"' + (x[0] === 'pricing' ? ' class="jump-key"' : '') + '>' + x[1] + '</a>';
    }).join('') + '</nav>';
  }
  SERVICES.forEach(function (s) {
    out['faqld-' + s.id] = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faq.slice(0, 4).map(function (f) { return { '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } }; }) });
    var pool = SERVICES.filter(function (o) { return o.id !== s.id && !!o.core === !!s.core; })
      .concat(SERVICES.filter(function (o) { return !!o.core !== !!s.core; })).slice(0, 3);
    var others = pool.map(function (o) {
      return '<a href="#' + o.id + '" data-go="' + o.id + '"><span class="tag">' + o.tag + '</span><strong>' + esc(o.name) + '</strong><span>Learn more →</span></a>';
    }).join('');
    out[s.id] =
      '<div class="wrap stack" style="gap:44px">' +
        '<div class="svc-top">' +
          '<div class="stack">' +
            '<nav class="crumbs" aria-label="Breadcrumb"><a href="#home" data-go="home">Home</a><span>/</span><a href="#services" data-go="services">Services</a><span>/</span><span>' + esc(s.name) + '</span></nav>' +
            '<span class="tag">' + (s.tag === s.name ? s.tag : s.tag + ' · ' + esc(s.name)) + '</span>' +
            '<h1>' + s.headline + '</h1>' +
            '<p class="lede">' + s.intro + '</p>' +
            jumpNav(s.id) +
          '</div>' +
          '<aside class="talk-card">' +
            '<p class="talk-line"><span class="nw">Not sure where to start?</span> <span class="nw">Free 20-minute call.</span></p><p class="talk-sub">No pressure, just an honest assessment.</p>' +
            '<a class="btn btn-primary talk-btn" href="#contact" data-go="contact">Let’s Talk Today</a>' +
          '</aside>' +
        '</div>' +
        '<div class="fit-pair">' +
          '<div class="fit-ask"><h4>Sound familiar?</h4><ul class="fit-quotes">' + (ASKING[s.id] || []).map(function (x) { return '<li>“' + x + '”</li>'; }).join('') + '</ul>' +
            '<h4 class="fit-h">You’re a good fit if</h4><ul class="fit-list">' + s.fit.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
          '<div class="fit-get"><h4>Examples of what you’ll get</h4><ul class="checks">' + s.get.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        howBlock(s.id) +
        proofBlock(s.id) +
        packagesBlock(s.id) +
        '<div class="stack svc-sec" style="gap:16px" id="' + s.id + '-faq"><h2>Common questions</h2><div class="faq">' +
          s.faq.slice(0, 4).map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') +
        '</div></div>' +
        '<p class="paired">Often paired with ' + SERVICES.filter(function (o) { return o.core && o.id !== s.id; }).map(function (o) { return '<a href="#' + o.id + '" data-go="' + o.id + '">' + esc(o.name) + '</a>'; }).join(' and ') + '.</p>' +
      '</div>';
  });

  // Contact blocks (home + page), unique ids per instance
  function contactBlock(p) {

    var isHome = p === 'home';
    return (
      '<div class="stack">' +
        (isHome ? '<span class="label">Contact</span>' : '<nav class="crumbs" aria-label="Breadcrumb"><a href="#home" data-go="home">Home</a><span>/</span><span>Contact</span></nav>') +
        (isHome ? '<h2>Let’s talk.</h2>' : '<h1>Let’s talk.</h1>') +
        '<p class="lede">Call, email, or send a short note. Jason personally replies to every message, usually within a day.</p>' +
        '<div class="direct">' +
          '<div class="direct-row"><div><div class="v" id="' + p + '-phone" data-copy-value="(424) 253-5313"><a href="tel:+14242535313">Call Us Today</a></div></div><button class="copy" data-copy="' + p + '-phone" type="button">Copy</button></div>' +
          (isHome ? '<div class="direct-row"><div><div class="v" id="' + p + '-email" data-copy-value="jason@greatfoldgroup.com"><a href="mailto:jason@greatfoldgroup.com">Email Us Today</a></div></div><button class="copy" data-copy="' + p + '-email" type="button">Copy</button></div>' : '') +
        '</div>' +
        /*gfg-social*/'<div class="contact-social"><h2>Connect with us</h2><div class="social"><a href="https://www.facebook.com/greatfoldgroup" target="_blank" rel="noopener" data-social="facebook" aria-label="Great Fold Group on Facebook (opens in a new tab)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="M15.2 7.6h-1.7a2.4 2.4 0 0 0-2.4 2.4V22M8.7 13h6"/></svg><span>Facebook</span></a><a href="https://www.instagram.com/greatfoldgroup/" target="_blank" rel="noopener" data-social="instagram" aria-label="Great Fold Group on Instagram (opens in a new tab)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="0.6" fill="currentColor"/></svg><span>Instagram</span></a><a href="https://www.linkedin.com/company/greatfoldgroup" target="_blank" rel="noopener" data-social="linkedin" aria-label="Great Fold Group on LinkedIn (opens in a new tab)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16.5M8 7.6v.01M11.5 16.5v-6M11.5 13.2c0-1.6 1-2.7 2.4-2.7s2.3 1 2.3 2.7v3.3"/></svg><span>LinkedIn</span></a></div></div>' +/*/gfg-social*/
      '</div>' +
      '<form class="inquiry" novalidate data-form="' + p + '" name="contact" method="POST">' +
        '<input type="hidden" name="source" value="' + (isHome ? 'Home page' : 'Contact page') + '">' +
        '<p class="hp" aria-hidden="true"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>' +
        '<h3>Send a message</h3>' +
        '<div class="row2">' +
          '<div class="field"><label for="' + p + '-name">Name</label><input id="' + p + '-name" name="name" autocomplete="name" required></div>' +
          '<div class="field"><label for="' + p + '-mail">Email</label><input id="' + p + '-mail" name="email" type="email" autocomplete="email" required></div>' +
        '</div>' +
        '<div class="row2">' +
          '<div class="field"><label for="' + p + '-tel">Phone <span class="opt">(optional)</span></label><input id="' + p + '-tel" name="phone" type="tel" autocomplete="tel"></div>' +
          '<div class="field"><label for="' + p + '-topic">I need help with</label><select id="' + p + '-topic" name="topic">' +
            '<option>Understand: customer and competitor research</option><option>Plan: audits, brand refresh, or strategy</option><option>Grow: website, photos, content, or ads</option><option>Not sure yet</option>' +
          '</select></div>' +
        '</div>' +
        '<div class="field"><label for="' + p + '-msg">Message</label><textarea id="' + p + '-msg" name="message" placeholder="A sentence or two about your business and what you’d like to fix."></textarea></div>' +
        '<p class="err" hidden></p>' +
        '<div><button class="btn btn-primary" type="submit">Send message</button></div>' +
        '<p class="form-note">We only use your details to reply to you.</p>' +
        '<div class="sent" hidden>Thanks! Your message is on its way. Jason personally replies to every message, usually within a day.</div>' +
      '</form>');
  }
  out.contact = contactBlock;
  return out;
}

// Links inside the content use "#page" ids; turn them into real page addresses
// so they work without JavaScript (the site script does the same on load).
const raw = build();
const SLUG = {"home": "/", "services": "/services/", "strategy": "/understand/", "digital-optimization": "/plan/", "digital-marketing": "/grow/", "about": "/about/", "pricing": "/pricing/", "contact": "/contact/", "privacy": "/privacy/", "terms": "/terms/", "portfolio": "/portfolio/", "intro": "/introphoto/"};
const ALIAS = { 'consumer-insights': 'strategy', 'marketing-strategy': 'strategy', 'website-optimization': 'digital-optimization', 'web-design': 'digital-optimization' };
function fixLinks(html) {
  return html.replace(/href="#([\w-]+)" data-go="([\w-]+)"/g, function (m, h, id) { return 'href="' + (SLUG[ALIAS[id] || id] || '/') + '" data-go="' + id + '"'; });
}
export const content = {};
for (const k of Object.keys(raw)) {
  const v = raw[k];
  content[k] = typeof v === 'function' ? (...a) => fixLinks(v(...a)) : fixLinks(v);
}
