function build() {
// Site content for the service pages, pricing table, process steps and contact form.
// Edit the data here; pages pick it up at build time.
  var SERVICES = [
    { id: 'strategy', core: true, tag: 'Strategy', name: 'Strategy',
      short: 'Customer research and a marketing plan: who to target, what to say, and where to spend.',
      headline: 'Know who to win, and how to win them.',
      intro: 'We start with research on your real customers, then turn what we learn into a plan you can follow: who to target, what to say, and where to spend. It’s the same approach big brands rely on, sized for your specific budget.',
      get: ['Custom customer and market surveys', 'Customer segmentation and pricing research', 'Brand positioning and messaging', 'A marketing plan with priorities, budget, and timeline', 'KPIs and a measurement plan', 'Hourly consulting or a monthly advisory retainer when you need a senior second opinion'],
      fit: ['You’re not sure who your best customers are', 'You’re spending on marketing but can’t tell what’s working', 'You face a big decision on pricing, a new product, or a new market', 'You want senior marketing expertise without a full-time hire'],
      price: 'Studies start at $1,250', priceNote: 'Insights + strategy from $6,500. Advisory retainers from $1,500/month.',
      faq: [
        ['Do I need research before a strategy?', 'Not always. If you already have good customer data, we can start from it. If you don’t, a short study is the fastest way to stop guessing, and the plan is only as good as what it’s built on.'],
        ['Can I book you by the hour?', 'Yes. Hourly consulting works well for a focused question, like reviewing an agency proposal or a campaign before it launches. For regular support, the Strategic Advisory Retainer starts at $1,500 per month.'],
        ['Do you replace my marketing team or agency?', 'No. We work alongside them, or help you decide what to keep, change, or bring in-house.'],
        ['Do you use AI?', 'Yes, and it’s part of how we keep big-brand research affordable. AI helps us draft surveys, process data, and spot patterns faster. Every question, finding, and recommendation is designed, checked, and delivered by a person, not a machine. Your data stays private and is never used to train AI models.']
      ] },
    { id: 'digital-optimization', core: true, tag: 'Digital setup', name: 'Digital setup',
      short: 'Websites, site care, and tracking so every lead counts.',
      headline: 'Get your website and tracking ready to win customers.',
      intro: 'Before you spend more on ads, we make sure what you already have works. We audit your website, social media, and ad accounts, connect your tools so every lead is tracked, and fix what’s holding you back, up to building a new site when that’s the better call. Then we can host it and keep it updated for you.',
      get: ['An audit of your website, social pages, and ad accounts, with a plain-language report', 'Tracking for every call, form, and sale', 'Website and social fixes for speed, mobile, and a consistent look', 'A new website when a rebuild makes sense', 'Hosting, backups, and monthly updates with Site Care'],
      fit: ['Your website gets visits but few inquiries', 'You don’t know where your leads come from', 'Your website and social pages don’t match', 'You’re about to spend more on ads'],
      price: 'Audits start at $750', priceNote: 'New websites from $2,500. Site Care from $50/month.',
      faq: [
        ['Why optimize before running ads?', 'Ads send people to your website and social pages. If those don’t turn visitors into customers, or tracking is broken, you pay for clicks you can’t convert or measure.'],
        ['Do I need a new website?', 'Often not. Targeted fixes are faster and cheaper, and we’ll tell you if a rebuild makes more sense.'],
        ['Which platforms do you work with?', 'Most of them, including WordPress, Squarespace, Wix, Shopify, and custom sites, plus the major social and ad platforms.'],
        ['Can you host and update my site?', 'Yes. Site Care Basic is $50 per month for hosting, SSL, backups, and a monthly health check, with updates billed at $75 an hour when you need them. Site Care Plus is $150 per month and adds up to 2 hours of updates each month.']
      ] },
    { id: 'digital-marketing', core: true, tag: 'Marketing', name: 'Marketing',
      short: 'Google and social ads plus content creation, measured monthly.',
      headline: 'Bring in new customers with ads you can measure.',
      intro: 'With your foundation in place, we plan, launch, and manage campaigns on Google and social platforms, aimed at the customers your research says matter most. You see what each dollar brings back, in plain language.',
      get: ['Google Ads setup and management', 'Social ads on Facebook, Instagram, and other platforms', 'Content creation: social posts, ad creative, and copy', 'An ongoing social media content plan', 'Audience targeting based on customer research', 'A monthly results report in plain language'],
      fit: ['You need more leads or sales', 'You’re boosting posts without a plan', 'You can’t tell which ads pay off'],
      price: 'Management starts at $150/month', priceNote: 'Ad spend is paid directly to the platforms.',
      faq: [
        ['Who pays for the ads?', 'You pay the ad platforms directly for ad spend. Our fee covers planning and management.'],
        ['Which platforms should I use?', 'It depends on where your customers spend their time. Research and early test results decide where the budget goes.'],
        ['Do I need my digital setup done first?', 'Not always, but we check. If your website or tracking would waste ad spend, we’ll tell you before launching campaigns.']
      ] },
  ];
  var STEPS = [
    ['Talk', 'Free · 20 min', 'A quick call about your business, goals, and budget.', 'An honest read on whether we fit.'],
    ['Plan', 'Within 1 week', 'We scope the work and send a written proposal.', 'A clear scope and price, in writing.'],
    ['Do', 'Typically 4–8 weeks', 'We run the research or build the work, with regular check-ins. AI speeds up the work; people make the calls.', 'No surprises along the way.'],
    ['Review', 'Ongoing', 'We walk you through the results in plain language.', 'Clear next steps you can act on.']
  ];

  function esc(s) { return s.replace(/&/g, '&amp;'); }
  var GFG_SLUG = {"home": "/", "services": "/services/", "strategy": "/strategy/", "digital-optimization": "/digital-setup/", "digital-marketing": "/marketing/", "about": "/about/", "pricing": "/pricing/", "contact": "/contact/", "privacy": "/privacy/", "terms": "/terms/", "portfolio": "/portfolio/"};
  var GFG_ALIAS = { 'consumer-insights': 'strategy', 'marketing-strategy': 'strategy', 'website-optimization': 'digital-optimization', 'web-design': 'digital-optimization' };
  function gfgPath(id) { id = GFG_ALIAS[id] || id; return GFG_SLUG[id] || '/'; }
  var out = {};
  // Service cards (home + overview)
  var core = SERVICES.filter(function (s) { return s.core; });
  var also = SERVICES.filter(function (s) { return !s.core; });
  var coreCards = core.map(function (s) {
    return '<div class="svc">' + (s.tag === s.name ? '' : '<span class="tag">' + s.tag + '</span>') + '<h3>' + esc(s.name) + '</h3><p>' + s.short + '</p>' +
      '<a class="more" href="#' + s.id + '" data-go="' + s.id + '">Explore ' + esc(s.name.charAt(0).toLowerCase() + s.name.slice(1)) + '&nbsp;→</a></div>';
  }).join('');
  var alsoCards = also.map(function (o) {
    return '<a href="#' + o.id + '" data-go="' + o.id + '"><span class="tag">' + o.tag + '</span><strong>' + esc(o.name) + '</strong><span>Learn more →</span></a>';
  }).join('');
  out['all-core'] = coreCards;
  var steps = STEPS.map(function (st, i) {
    return '<li><span class="n" aria-hidden="true"></span><span class="when">' + st[1] + '</span><strong>' + esc(st[0]) + '</strong><span class="d">' + st[2] + '</span><span class="get">' + st[3] + '</span></li>';
  }).join('');
  out['home-steps'] = steps;
  out['svc-steps'] = steps;

  // Service pages
  var PKG = {
    insights: { title: 'Research and strategy packages', note: 'Research and strategy share the same foundation, so you can start small or combine them. Survey panel costs are passed through at cost.', items: [{"n": "Local Pulse", "t": "Quick test", "p": "$1,250", "b": ["Short survey (10–12 questions)", "Local or niche sampling", "Summary of key findings"], "rec": false, "mo": false, "d": "A short survey to answer one key question"}, {"n": "Core Insights Study", "t": "Segmentation", "p": "$3,500", "b": ["Full survey design (15–25 questions)", "Customer segmentation and data analysis", "Detailed insights report"], "rec": false, "mo": false, "d": "Learn who your customers are and why they buy"}, {"n": "Full Blueprint", "t": "Insights + strategy", "p": "$6,500", "b": ["Complete customer research", "Competitor and local pricing review", "Go-to-market plan: personas, messaging, and channel mix"], "rec": false, "mo": false, "d": "Customer research plus a go-to-market plan"}, {"n": "Strategic Advisory", "t": "Ongoing", "p": "$1,500", "b": ["Ongoing data review and trend tracking", "Bi-weekly strategy check-ins", "Marketing roadmap updates"], "rec": false, "mo": true, "d": "Ongoing strategy check-ins and data review"}] },
    optimize: { title: 'Digital setup packages', note: 'Every project starts with a free call and a written quote.', items: [{"n": "Audit Sprint", "t": "Find the leaks", "p": "$750", "b": ["Website and conversion review", "GA4 and ad pixel health check", "Local SEO audit and fix list"], "rec": false, "mo": false, "d": "Find what’s costing you leads, with a clear fix list"}, {"n": "Tracking & SEO Setup", "t": "Fix the foundation", "p": "$1,200", "b": ["Tag Manager, GA4, and pixel setup", "Form and phone call tracking", "On-page SEO and speed fixes"], "rec": false, "mo": false, "d": "Track every call and form, and fix SEO basics"}, {"n": "Website Build", "t": "New site", "p": "$2,500", "b": ["Mobile-friendly 3–6 page site", "Conversion-focused copy and design", "Analytics and forms built in"], "rec": false, "mo": false, "d": "A new 3–6 page site built to bring in leads"}, {"n": "Site Care Basic", "t": "Ongoing", "p": "$50", "b": ["Managed hosting, SSL, and backups", "Monthly health check", "Updates as needed at $75/hour"], "rec": false, "mo": true, "d": "Hosting, SSL, backups, and a monthly health check. Updates billed hourly as needed"}, {"n": "Site Care Plus", "t": "Ongoing", "p": "$150", "b": ["Everything in Site Care Basic", "Up to 2 hours of updates each month", "Priority turnaround"], "rec": false, "mo": true, "d": "Everything in Basic, plus up to 2 hours of updates each month"}] },
    grow: { title: 'Marketing plans', note: 'Monthly management fee. Ad spend is paid directly to the platforms.', items: [{"n": "Starter", "t": "One platform", "p": "$150", "b": ["Google or Meta ads", "Campaign setup and monitoring", "Monthly results snapshot"], "rec": false, "mo": true, "d": "One ad platform, set up and managed"}, {"n": "Growth", "t": "Multi-channel", "p": "$500", "b": ["Google Search plus Meta ads", "Bi-weekly testing and adjustments", "8–12 scheduled social posts a month"], "rec": false, "mo": true, "d": "Google and Meta ads, plus regular social posts"}, {"n": "Scale", "t": "Full funnel", "p": "$1,500", "b": ["Search, paid social, and retargeting", "Ongoing ad and landing page testing", "Full monthly analytics and attribution"], "rec": false, "mo": true, "d": "Full-funnel ads, testing, and reporting"}] }
  };
  var PKG_FOR = { 'strategy': 'insights', 'digital-optimization': 'optimize', 'digital-marketing': 'grow' };
  var PKG_META = { insights: { label: 'Strategy', page: 'strategy' }, optimize: { label: 'Digital setup', page: 'digital-optimization' }, grow: { label: 'Marketing', page: 'digital-marketing' } };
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
      { n: 'Brand refresh', p: '$1,000 – $2,000', d: 'An updated logo, colors, and fonts, with a one-page guide so everything looks like the same business.' },
      { n: 'Full Blueprint', p: '$6,500', d: 'Customer research, a competitor and pricing review, and a complete go-to-market plan: who to target, what to say, and where to spend.' },
      { n: 'Advisory retainer', pre: 'From', p: '$1,500', u: '/mo', d: 'Regular check-ins, data review, and a senior second opinion when you need one. Hourly consulting is $150/hr.' }
    ] },
    { id: 'grow', step: 'Step 3', n: 'Grow', sub: 'The hands-on work, priced for owners who can’t wear every hat.', rows: [
      { n: 'Starter website', p: '$1,500', d: 'A clean 1–3 page site with easy ways to call or book. A full site with more pages is $2,500.' },
      { n: 'Site Care', care: true, d: 'Hosting and upkeep for your website. Pay yearly and get two months free.' },
      { n: 'Photo shoot', pre: 'From', p: '$500', d: 'On-site photos of your space, team, and products, edited and ready to post.' },
      { n: 'Content and posting', p: '$400 – $800', u: '/mo', d: 'Fresh photos and posts each month, scheduled for you. Pick a light plan or a full one.' },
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
      '<div class="stack" style="gap:8px"><h2>Your website: fix it or build it new</h2><p class="lede">Your website is where most customers decide whether to reach out. We start by improving what you have, and build new only when that’s the better investment.</p></div>' +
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
    'strategy': ['Who are my best customers, really?', 'Where should my marketing dollars go?', 'What makes us different, and how do we say it?', 'Would customers pay more for this?'],
    'digital-optimization': ['Why isn’t my website bringing in calls?', 'Do I need a new website or just fixes?', 'Where are my leads coming from?', 'Do my website and social pages look like the same business?'],
    'digital-marketing': ['Should I advertise on Google, Facebook, or Instagram?', 'How much should I spend on ads?', 'Are my ads actually making money?', 'Why aren’t my boosted posts working?']
  };
  var QA = [{"key": "segmentation", "tag": "Segmentation", "q": "Who are my most valuable customers?", "a": "A profile of your top customer groups and what each is worth"}, {"key": "drivers", "tag": "Drivers analysis", "q": "Why do they choose me?", "a": "The reasons people buy, ranked by impact"}, {"key": "pricing", "tag": "Pricing research", "q": "What will they pay?", "a": "A recommended price range backed by customer data"}, {"key": "attribution", "tag": "Attribution", "q": "Which channels bring them in?", "a": "Which channels drive sales and what each one costs"}, {"key": "positioning", "tag": "Positioning", "q": "What should my brand stand for?", "a": "A positioning map and the message to lead with"}];
  var HOW = {
    'strategy': [
      ['Survey your customers', 'Weeks 1–3', 'We design and run a survey built around your key business questions.', 'Real answers from real customers.'],
      ['Analyze the data', 'Weeks 3–5', 'We segment, rank, and test what your customers say.', 'Clear patterns, not guesses.'],
      ['Present your plan', 'Weeks 6–8', 'We walk you through the findings and a plan you can act on.', 'Who to target, what to say, where to spend.']
    ],
    'digital-optimization': [
      ['Audit', '1–2 weeks', 'We review your website, social pages, ad accounts, and tracking.', 'A ranked list of what to fix.'],
      ['Fix or build', '2–6 weeks', 'We make the fixes, or build a new site when that’s the better call.', 'A site that turns visits into leads.'],
      ['Track and hand off', 'Final week', 'We confirm every call and form is tracked and show you how to read it.', 'Leads you can count.']
    ],
    'digital-marketing': [
      ['Plan', 'Week 1', 'We set your audience, budget, and channels using what we know about your customers.', 'Spend aimed at likely buyers.'],
      ['Launch and test', 'Weeks 2–4', 'We launch your campaigns and test ads, audiences, and offers.', 'Quick learning, less waste.'],
      ['Report monthly', 'Every month', 'You get a plain-language report on results and what we recommend next.', 'Know what each dollar brings back.']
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
            '<a class="btn btn-primary talk-btn" href="#contact" data-go="contact">Let’s Talk Right Now</a>' +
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
          (isHome ? '<div class="direct-row"><div><div class="v" id="' + p + '-email" data-copy-value="jason@greatfoldgroup.com"><a href="mailto:jason@greatfoldgroup.com">Email us today!</a></div></div><button class="copy" data-copy="' + p + '-email" type="button">Copy</button></div>' : '') +
        '</div>' +
        /*gfg-social*/'<div class="contact-social"><h2>Connect with us</h2><div class="social"><a href="https://www.facebook.com/profile.php?id=61596285054375" target="_blank" rel="noopener" data-social="facebook" aria-label="Great Fold Group on Facebook (opens in a new tab)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="M15.2 7.6h-1.7a2.4 2.4 0 0 0-2.4 2.4V22M8.7 13h6"/></svg><span>Facebook</span></a><a href="https://www.instagram.com/greatfoldgroup/" target="_blank" rel="noopener" data-social="instagram" aria-label="Great Fold Group on Instagram (opens in a new tab)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="0.6" fill="currentColor"/></svg><span>Instagram</span></a></div></div>' +/*/gfg-social*/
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
            '<option>Strategy and customer research</option><option>Digital setup: website, tracking, or Site Care</option><option>Marketing: ads and content</option><option>Not sure yet</option>' +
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
const SLUG = {"home": "/", "services": "/services/", "strategy": "/strategy/", "digital-optimization": "/digital-setup/", "digital-marketing": "/marketing/", "about": "/about/", "pricing": "/pricing/", "contact": "/contact/", "privacy": "/privacy/", "terms": "/terms/", "portfolio": "/portfolio/", "intro": "/introphoto/"};
const ALIAS = { 'consumer-insights': 'strategy', 'marketing-strategy': 'strategy', 'website-optimization': 'digital-optimization', 'web-design': 'digital-optimization' };
function fixLinks(html) {
  return html.replace(/href="#([\w-]+)" data-go="([\w-]+)"/g, function (m, h, id) { return 'href="' + (SLUG[ALIAS[id] || id] || '/') + '" data-go="' + id + '"'; });
}
export const content = {};
for (const k of Object.keys(raw)) {
  const v = raw[k];
  content[k] = typeof v === 'function' ? (...a) => fixLinks(v(...a)) : fixLinks(v);
}
