// The four website packages. Prices are "starting at" figures; every job is quoted after a free call.
// Each package can be paid month to month, or on a 3-month plan that takes PLAN_DISCOUNT off every part.
// `once` and `monthly` are the month-to-month numbers; the 3-month numbers are worked out from them.

// 3-month plan discount. PLACEHOLDER until Jason confirms the size.
export const PLAN_DISCOUNT = 0.10;
export const PLAN_PCT = Math.round(PLAN_DISCOUNT * 100) + '%';
export const planPrice = (n) => Math.round((n * (1 - PLAN_DISCOUNT)) / 5) * 5;
export const money = (n) => '$' + n.toLocaleString('en-US');

export const PACKAGES = [
  {
    slug: 'content', name: 'Content', full: 'Content Package',
    line: '15 photos and 2 Reels from one shoot.',
    goal: 'I need fresh photos and video',
    from: '$600', unit: 'per shoot', img: 'margarita-napkin', once: 600, monthly: 0,
    intro: 'One shoot at your business gives you a stack of photos and short videos you can use everywhere: Instagram, Facebook, Google, your website, and your menu.',
    included: [
      'An on-site photo shoot of your space, team, and products',
      '15 edited photos, sized for social, Google, and your website',
      '2 short vertical Reels, edited and ready to post',
      'Delivered within 7 days, yours to use anywhere'
    ],
    addons: [['10 more photos', '$150'], ['25 more photos', '$300'], ['3-month plan', 'a shoot a month, save ' + PLAN_PCT]],
    fit: 'Openings, new menus, a new location, or pages that still show old photos.'
  },
  {
    slug: 'social', name: 'Social Media', full: 'Social Media Management',
    line: 'We shoot, write, and post, so your pages stay active.',
    goal: 'I want my social pages to stay active',
    from: '$800', unit: 'per month', img: 'fried-chicken-mule', once: 0, monthly: 800,
    intro: 'Posting every week is hard when you run a business. We plan it, shoot it, write it, and post it, then show you what worked.',
    included: [
      'A photo shoot every quarter to keep content fresh',
      '12 posts and 4 Reels a month on Instagram and Facebook',
      'Captions, hashtags, and scheduling done for you',
      'Your profile kept current: hours, links, and highlights',
      'A short monthly report'
    ],
    addons: [['Extra mini shoot', '$250'], ['3-month plan', 'save ' + PLAN_PCT]],
    fit: 'Owners who know social matters but don’t have the time to keep up.'
  },
  {
    slug: 'website', name: 'Website', full: 'Website Package',
    line: 'A new site built for phones, with hosting and monthly updates.',
    goal: 'I need a website that brings in calls',
    from: '$2,000', unit: 'then $150/mo', img: 'ivy-storefront', once: 2000, monthly: 150,
    intro: 'A clean, fast site that looks like your business and turns visits into calls and bookings. We build it, host it, and keep it up to date.',
    included: [
      'A photo shoot so your site shows your real business',
      'A 1–3 page website, designed for phones first',
      'Hosting, backups, and security',
      'Monthly updates (up to 2 hours of changes each month)',
      'Free tracking of every call, form, and booking'
    ],
    addons: [['Full site (more pages)', 'from $2,500'], ['Domain in your name', 'you own it'], ['3-month plan', 'save ' + PLAN_PCT]],
    fit: 'A missing or outdated website, or one that gets visits but few calls.'
  },
  {
    slug: 'ads', name: 'Ads', full: 'Ad Management',
    line: 'Google, Meta, and TikTok ads, with fresh photos to run.',
    goal: 'I want more customers from ads',
    from: '$150', unit: 'per month + ad spend', img: 'tavern-on-brand-beer', once: 0, monthly: 150,
    intro: 'Ads work best with real photos of your business and a clear way to tell which ones pay off. We handle both.',
    included: [
      'A launch shoot for ad photos and video (from $500, one time)',
      'Google, Meta (Facebook and Instagram), and TikTok campaigns',
      'Targeting, budgets, and ad copy managed for you',
      'Free tracking of calls, forms, and bookings',
      'A monthly report in plain language'
    ],
    addons: [['Ad spend', 'paid to Google, Meta, or TikTok directly'], ['3-month plan', 'save ' + PLAN_PCT]],
    fit: 'Owners boosting posts without a plan, or unsure which ads pay off.'
  }
];

// Short card lines and checklist for the price cards.
export const CARD = {
  content: { line: 'Fresh photos and short videos from one shoot.', includes: ['On-site photo shoot', '15 edited photos', '2 short Reels, ready to post', 'Yours to use anywhere'] },
  social: { line: 'We shoot, write, and post, so your pages stay active.', includes: ['A photo shoot every quarter', '12 posts and 4 Reels a month', 'Captions and scheduling done for you', 'A short monthly report'] },
  website: { line: 'A site built for phones, with hosting and monthly updates.', includes: ['A photo shoot for your site', '1 to 3 pages, phone first', 'Hosting, backups, and security', 'Up to 2 hours of updates a month'] },
  ads: { line: 'Google, Meta, and TikTok ads, managed for you.', includes: ['Google, Meta, and TikTok campaigns', 'Targeting, budgets, and ad copy', 'Free call and form tracking', 'A plain-language monthly report'] }
};

// One-off services, no commitment. All prices are starting points.
export const ALACARTE = [
  { name: 'Photo shoot', price: 500, note: 'Your space, team, and products' },
  { name: '10 extra photos', price: 150, note: 'Added to any shoot' },
  { name: 'Snapshot', price: 500, note: 'You vs. 3 to 5 nearby competitors' },
  { name: 'Social media audit', price: 250, note: 'Instagram, Facebook, and Google' },
  { name: 'Website audit', price: 500, note: 'Speed, search, tracking, and mobile' },
  { name: 'Audit bundle', price: 650, note: 'Both audits plus a consistency check' },
  { name: 'Brand refresh', price: 1000, note: 'Logo, colors, fonts, and a 1-page guide' },
  { name: 'Consulting', price: 150, unit: '/hr', note: 'A focused question, by the hour' }
];

export const PRICING_FAQ = [
  ['How does the 3-month plan work?', 'Pick any package and commit to three months. You save ' + PLAN_PCT + ' on every part of it. Month to month costs a little more and you can stop any time.'],
  ['Are these the final prices?', 'They are starting prices. After a free 20-minute call, we send a written quote with your final price before any work starts.'],
  ['What if I only need one thing?', 'Order from the à la carte list. No plan and no commitment.'],
  ['Who pays for the ads?', 'You pay Google, Meta, or TikTok directly for ad spend. Our fee covers planning, management, and the monthly report.'],
  ['Who owns my website and data?', 'You do. Your domain is in your name, tracking comes free with any website or ads plan, and your data stays yours.']
];
