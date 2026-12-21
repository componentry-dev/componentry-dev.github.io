// Sample content for the catalog's screenshots, in place of defaults that
// describe the tool itself. Nothing here is presented as Southwire data: the
// only facts are the founding (1950, Carrollton, Georgia); everything else is
// generic sample copy or labeled as sample. '@ph' becomes a brand placeholder.
module.exports = {
  'stats-counter': {
    title: 'Southwire at a glance', cols: 3,
    items: [
      { prefix: '', value: '1950', suffix: '', label: 'Founded', sub: 'in Carrollton, Georgia', btnText: '', btnUrl: '#' },
      { prefix: '', value: '75', suffix: '+', label: 'Years', sub: 'making wire and cable', btnText: '', btnUrl: '#' },
      { prefix: '', value: '24', suffix: '/7', label: 'Online resources', sub: 'spec sheets, guides and videos', btnText: '', btnUrl: '#' }
    ]
  },
  pricing: {
    title: 'Compare training options', sub: 'Sample plans and prices, to show the layout.',
    items: [
      { name: 'Essentials', price: '0', currency: '$', priceYear: '0', period: '/ month', blurb: 'For individual electricians.', features: 'On-demand videos\nSpec sheet library\nEmail support\n-Instructor-led sessions', cta: 'Start free', ctaUrl: '#', featured: false, badge: '' },
      { name: 'Pro', price: '29', currency: '$', priceYear: '290', period: '/ month', blurb: 'For growing crews.', features: 'Everything in Essentials\nLive webinars\nContinuing-ed credits\nPriority support', cta: 'Choose Pro', ctaUrl: '#', featured: true, badge: 'Most popular' },
      { name: 'Team', price: '79', currency: '$', priceYear: '790', period: '/ month', blurb: 'For contractors and distributors.', features: 'Everything in Pro\nOn-site training day\nGroup progress reports\nDedicated contact', cta: 'Contact us', ctaUrl: '#', featured: false, badge: '' }
    ]
  },
  accordion: {
    title: 'Frequently asked questions',
    items: [
      { q: 'Where can I buy Southwire products?', a: 'Use Where to Buy to find retailers and electrical distributors near you, or contact your local sales representative.', btnText: '', btnUrl: '#' },
      { q: 'How do I find a spec sheet?', a: 'Every product page links its spec sheets, installation guides and safety data sheets.', btnText: '', btnUrl: '#' },
      { q: 'Can someone help me choose a conductor size?', a: 'Our technical support team can help, and the voltage drop calculator gives a quick estimate for a single run.', btnText: '', btnUrl: '#' },
      { q: 'Do you offer training for contractors?', a: 'Yes. See the training and webinar pages for upcoming sessions and on-demand videos.', btnText: '', btnUrl: '#' }
    ]
  },
  'cta-banner': {
    title: 'Talk to a Southwire specialist', sub: 'Get help choosing products, planning a project or finding a distributor near you.',
    btnText: 'Contact us', btn2Text: 'Find a distributor'
  },
  'parallax-banner': {
    eyebrow: 'Residential', title: 'Wire the whole house', sub: 'Building wire, cable and tools for every room and every run.',
    btnText: 'Explore products', btn2Text: 'Find a distributor'
  },
  'feature-grid': {
    title: 'Why contractors choose Southwire',
    items: [
      { icon: '🔌', title: 'Built for the job', text: 'Products designed around how electricians actually work.', btnText: '', btnUrl: '#' },
      { icon: '🏬', title: 'Easy to find', text: 'Sold through retailers and electrical distributors across the country.', btnText: '', btnUrl: '#' },
      { icon: '🛠️', title: 'Tools that match', text: 'Hand tools, testers and equipment to go with the wire.', btnText: '', btnUrl: '#' },
      { icon: '📄', title: 'Specs at hand', text: 'Spec sheets, guides and safety data sheets for every product.', btnText: '', btnUrl: '#' },
      { icon: '🎓', title: 'Training and support', text: 'Webinars, videos and a technical team when you need answers.', btnText: '', btnUrl: '#' },
      { icon: '📍', title: 'Local experts', text: 'Sales reps and specialists who know your region.', btnText: '', btnUrl: '#' }
    ]
  },
  testimonials: {
    title: 'What contractors say',
    items: [
      { quote: 'Sample quote: it pulls clean every time, and the crew notices the difference on long runs.', name: 'Customer name', role: 'Electrical contractor', avatar: '@ph', rating: 5, btnText: '', btnUrl: '#' },
      { quote: 'Sample quote: our distributor always has it in stock, which keeps jobs on schedule.', name: 'Customer name', role: 'Project manager', avatar: '@ph', rating: 5, btnText: '', btnUrl: '#' }
    ]
  },
  timeline: {
    title: 'How a project runs',
    items: [
      { date: 'Week 1', title: 'Takeoff', text: 'Share the drawings and we build the cable schedule with you.', btnText: '', btnUrl: '#' },
      { date: 'Week 2', title: 'Plan the reels', text: 'Lengths, reel sizes and delivery order, matched to the build.', btnText: '', btnUrl: '#' },
      { date: 'Weeks 3–6', title: 'Install support', text: 'Answers on site during the heavy pulls.', btnText: '', btnUrl: '#' },
      { date: 'Week 7', title: 'Closeout', text: 'Documentation and test records for the handover.', btnText: '', btnUrl: '#' }
    ]
  },
  tabs: {
    title: 'Choose the right cable',
    items: [
      { label: 'Residential', heading: 'Wiring homes, room to room', body: 'Building wire, cable and tools for new construction and remodels.', image: '@ph', linkText: 'Shop residential', linkUrl: '#' },
      { label: 'Commercial', heading: 'Offices, schools and stores', body: 'Armored and metal-clad cable, plus building wire for every circuit.', image: '@ph', linkText: '', linkUrl: '#' },
      { label: 'Industrial', heading: 'Rated for heavy-duty plants', body: 'Power and tray cable for demanding environments.', image: '@ph', linkText: '', linkUrl: '#' }
    ]
  },
  'sticky-stack': {
    title: 'From reel to receptacle',
    items: [
      { eyebrow: 'One', title: 'Plan the run', text: 'Size the conductor and choose the cable for the job.', image: '@ph', linkText: '', linkUrl: '#', tone: 'surface' },
      { eyebrow: 'Two', title: 'Make the pull', text: 'Set up the reel and pull with the right lubricant.', image: '@ph', linkText: '', linkUrl: '#', tone: 'subtle' },
      { eyebrow: 'Three', title: 'Terminate', text: 'Strip, terminate and torque to spec.', image: '@ph', linkText: '', linkUrl: '#', tone: 'dark' }
    ]
  },
  'bento-grid': {
    title: 'Southwire at a glance',
    items: [
      { eyebrow: 'Products', title: 'Wire and cable for every job', text: 'Building wire, utility cable, tools and more.', stat: '', size: '2x2', tone: 'brand', image: '', linkUrl: '' },
      { eyebrow: '', title: 'Founded', text: '', stat: '1950', size: '1x1', tone: 'surface', image: '', linkUrl: '' },
      { eyebrow: '', title: 'Years and counting', text: '', stat: '75+', size: '1x1', tone: 'subtle', image: '', linkUrl: '' },
      { eyebrow: 'Services', title: 'Project support', text: 'Help with takeoffs, logistics and questions on site.', stat: '', size: '2x1', tone: 'dark', image: '', linkUrl: '' },
      { eyebrow: 'On the job', title: 'In the field', text: '', stat: '', size: '1x2', tone: 'image', image: '@ph', linkUrl: '' },
      { eyebrow: '', title: 'Tools that match the wire', text: 'Hand tools, testers and equipment.', stat: '', size: '2x1', tone: 'surface', image: '', linkUrl: '' }
    ]
  },
  'split-hero': {
    eyebrow: 'Southwire Tools', title: 'Tools made for electricians',
    sub: 'Strippers, testers, benders and more, designed alongside the wire they work with.',
    bullets: 'Made for daily jobsite use\nSold where you buy wire\nBacked by Southwire support', btnText: 'Shop tools'
  },
  'video-embed': { title: 'Watch: pulling cable through conduit', poster: '@ph', label: 'Pulling cable through conduit' },
  'video-library': { posterAll: '@ph' },
  news: { items: [
    { title: 'Sample story: a new training center opens its doors', url: '#', date: '2026-11-17', category: 'Company news', text: 'Hands-on sessions for contractors, from pulling to terminating.', image: '@ph', alt: '', focal: 'center', external: false },
    { title: 'Sample story: one pickup for every empty reel', url: '#', date: '2026-10-30', category: 'Sustainability', text: 'One request collects returnable reels from any jobsite.', image: '@ph2', alt: '', focal: 'center', external: false },
    { title: 'Sample story: a lighter cable for long runs', url: '#', date: '2026-10-08', category: 'Products', text: 'Less weight on the reel and in the tray.', image: '@ph3', alt: '', focal: 'center', external: false },
    { title: 'Sample story: volunteers rewire a community center', url: '#', date: '2026-09-22', category: 'Community', text: 'Two days of work, and the lights are back on.', image: '@ph2', alt: '', focal: 'center', external: false }
  ] },
  article: {
    eyebrow: 'Case study', title: 'Powering a new distribution center', meta: 'Sample copy · 3 min read',
    body: 'A regional distributor needed to double its warehouse without slowing deliveries. The project team planned the cable schedule early, so materials arrived in the order the crews needed them.\n\n## What we delivered\n- Building wire and armored cable for the full build\n- Reels cut to length for each run\n- Support on site during the heavy pulls\n\n> Having the right cable on the right day kept every crew moving.\n\n![Crew pulling feeders on the main floor](placeholder)\nCrews pulling feeders on the main floor.'
  },
  'data-bars': {
    title: 'Progress toward our goals', sub: 'Sample figures, to show the layout. Replace them with published data.',
    items: [
      { label: 'Sample goal one', value: 78, max: 100, display: '', note: '' },
      { label: 'Sample goal two', value: 64, max: 100, display: '', note: '' },
      { label: 'Sample goal three', value: 12, max: 40, display: '12 of 40', note: '' },
      { label: 'Sample goal four', value: 91, max: 100, display: '', note: '' }
    ],
    source: 'Source: replace with the published report.'
  },
  'logo-marquee': { title: 'Brands and partners' },
  'card-grid': {
    title: 'Markets we serve', sub: 'Wire, cable and support for every kind of project.',
    items: [
      { image: '@ph', alt: '', tag: 'Residential', title: 'Homes and remodels', text: 'Building wire and cable for every room.', meta: '', linkText: 'Explore', linkUrl: '#' },
      { image: '@ph2', alt: '', tag: 'Commercial', title: 'Offices, schools and retail', text: 'Armored cable and building wire for commercial builds.', meta: '', linkText: 'Explore', linkUrl: '#' },
      { image: '@ph3', alt: '', tag: 'Utility', title: 'Overhead and underground', text: 'Conductor and cable for transmission and distribution.', meta: '', linkText: 'Explore', linkUrl: '#' }
    ]
  },
  carousel: {
    title: 'Featured projects',
    items: [
      { image: '@ph', alt: '', caption: 'Distribution center', sub: 'Commercial', badge: '', spec: '', btnText: '', linkUrl: '' },
      { image: '@ph2', alt: '', caption: 'Solar farm', sub: 'Renewable energy', badge: '', spec: '', btnText: '', linkUrl: '' },
      { image: '@ph3', alt: '', caption: 'Hospital expansion', sub: 'Healthcare', badge: '', spec: '', btnText: '', linkUrl: '' },
      { image: '@ph', alt: '', caption: 'Data center campus', sub: 'Mission critical', badge: '', spec: '', btnText: '', linkUrl: '' },
      { image: '@ph2', alt: '', caption: 'Transit station', sub: 'Infrastructure', badge: '', spec: '', btnText: '', linkUrl: '' }
    ]
  },
  'video-hero': { title: 'Made Possible', sub: 'Sample line: the people, products and communities behind the wire.', btnText: 'Learn more' },
  'split-reveal': { image: '@ph3', alt: 'Cable on the reel' },
  image: { image: '@ph', scale: 82, title: 'The tool, front and center', sub: 'Sample copy: a product shot in a frame, scaled and placed by hand.', align: 'center', panel: 'tint' }
};
