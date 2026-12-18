// The four website packages. Prices are "starting at" figures; every job is quoted after a free call.
export const PACKAGES = [
  {
    slug: 'content', name: 'Content', full: 'Content Package',
    line: '15 photos and 2 Reels from one shoot.',
    goal: 'I need fresh photos and video',
    from: '$600', unit: 'one time', img: 'margarita-napkin',
    intro: 'One shoot at your business gives you a stack of photos and short videos you can use everywhere: Instagram, Facebook, Google, your website, and your menu.',
    included: [
      'An on-site photo shoot of your space, team, and products',
      '15 edited photos, sized for social, Google, and your website',
      '2 short vertical Reels, edited and ready to post',
      'Delivered within 7 days, yours to use anywhere'
    ],
    addons: [['10 more photos', '$150'], ['25 more photos', '$300']],
    fit: 'Openings, new menus, a new location, or pages that still show old photos.'
  },
  {
    slug: 'social', name: 'Social Media', full: 'Social Media Management',
    line: 'We shoot, write, and post, so your pages stay active.',
    goal: 'I want my social pages to stay active',
    from: '$600', unit: 'per month', img: 'berkshire-mule',
    intro: 'Posting every week is hard when you run a business. We plan it, shoot it, write it, and post it, then show you what worked.',
    included: [
      'A photo shoot every quarter to keep content fresh',
      '8 posts and 2 Reels a month on Instagram and Facebook',
      'Captions, hashtags, and scheduling done for you',
      'Your profile kept current: hours, links, and highlights',
      'A short monthly report'
    ],
    addons: [['Full plan: 12 posts and 4 Reels a month', '$800/mo'], ['Extra mini shoot', '$250']],
    fit: 'Owners who know social matters but don’t have the time to keep up.'
  },
  {
    slug: 'website', name: 'Website', full: 'Website Package',
    line: 'A new site built for phones, with hosting and monthly updates.',
    goal: 'I need a website that brings in calls',
    from: '$2,000', unit: 'then $150/mo', img: 'ivy-storefront',
    intro: 'A clean, fast site that looks like your business and turns visits into calls and bookings. We build it, host it, and keep it up to date.',
    included: [
      'A photo shoot so your site shows your real business',
      'A 1–3 page website, designed for phones first',
      'Hosting, backups, and security',
      'Monthly updates (up to 2 hours of changes each month)',
      'Free tracking of every call, form, and booking'
    ],
    addons: [['Full site (more pages)', 'from $2,500'], ['Domain in your name', 'you own it']],
    fit: 'A missing or outdated website, or one that gets visits but few calls.'
  },
  {
    slug: 'ads', name: 'Ads', full: 'Ad Management',
    line: 'Google, Meta, and TikTok ads, with fresh photos to run.',
    goal: 'I want more customers from ads',
    from: '$150', unit: 'per month + ad spend', img: 'tavern-on-brand-beer',
    intro: 'Ads work best with real photos of your business and a clear way to tell which ones pay off. We handle both.',
    included: [
      'A launch shoot for ad photos and video (from $500, one time)',
      'Google, Meta (Facebook and Instagram), and TikTok campaigns',
      'Targeting, budgets, and ad copy managed for you',
      'Free tracking of calls, forms, and bookings',
      'A monthly report in plain language'
    ],
    addons: [['Ad spend', 'paid to Google, Meta, or TikTok directly'], ['Minimum term', '3 months']],
    fit: 'Owners boosting posts without a plan, or unsure which ads pay off.'
  }
];
