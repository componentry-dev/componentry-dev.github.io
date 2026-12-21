// What the catalog says about each block: plain language, US spelling.
// desc: what it is. use: where it fits on southwire.com. opts: what you can change.
// Blocks marked noJs need no JavaScript at their default settings, so they keep
// working where a CMS strips scripts. (Video Hero is left off: with a video in
// it, its pause control is scripted.)
module.exports = {
  categories: [
    { name: 'Heroes & Banners', intro: 'The first thing people see: full-width banners, video and sliders for the top of a page, plus a closing call to action and a notice bar.',
      ids: ['hero-slider', 'parallax-banner', 'video-hero', 'split-hero', 'footage-type', 'cta-banner', 'announcement'],
      tip: { title: 'Tip: one hero per page', text: 'Start each page with one hero. The Announcement Bar sits above it for launches, trade shows or notices, and the CTA Banner closes the page.' } },
    { name: 'Product Showcase', intro: 'Built for product pages: the story of a product, its colors and specs, its downloads, and where to buy it.',
      ids: ['pinned-product', 'side-scroll', 'finish-switcher', 'spec-strip', 'resource-library', 'where-to-buy'] },
    { name: 'Content', intro: 'The everyday sections: cards, features, numbers, tables, articles, news, how-tos, people and training.',
      ids: ['card-grid', 'feature-grid', 'stats-counter', 'data-bars', 'table', 'article', 'steps', 'timeline', 'news', 'people', 'webinar-grid', 'kinetic-text', 'pricing'],
      tip: { title: 'Tip: paste a list, don\'t type it', text: 'News stories, webinars, people, timelines, tables and other long lists have a "Paste from a spreadsheet" button. Copy the rows from Excel and paste them in.' } },
    { name: 'Interactive', intro: 'Blocks people use, not just read: FAQs, tabs, a clickable diagram, a territory map and a voltage drop calculator.',
      ids: ['accordion', 'tabs', 'hotspot-diagram', 'territory-map', 'calculator', 'video-library', 'carousel', 'testimonials', 'jump-links'],
      tip: { title: 'Tip: check SmartEdit first', text: 'Blocks without the "No JavaScript" mark use scripts for some of what they do. Before relying on them in SmartEdit, paste the markup check (tools/markup-check.html) to see what SmartEdit keeps.' } },
    { name: 'Media & Utility', intro: 'Images, video, photo galleries, logos, events and countdowns.',
      ids: ['image', 'video-embed', 'gallery', 'before-after', 'logo-marquee', 'events', 'countdown'],
      tip: { title: 'Tip: describe your images', text: 'Fill in the alt text for any picture that carries meaning, so people using a screen reader get it too. Leave it empty only when the picture is decoration.' } },
    { name: 'Modern Layout', intro: 'Contemporary layouts with scroll effects that make a page feel designed rather than assembled.',
      ids: ['bento-grid', 'sticky-stack', 'mosaic-grid', 'split-reveal'] }
  ],
  noJs: ['image', 'territory-map', 'pinned-product', 'steps', 'mosaic-grid', 'webinar-grid', 'resource-library', 'sticky-stack', 'people', 'bento-grid', 'card-grid', 'article', 'where-to-buy', 'footage-type', 'split-reveal', 'split-hero', 'feature-grid', 'logo-marquee', 'data-bars', 'cta-banner', 'spec-strip', 'kinetic-text', 'table'],
  blocks: {
    'hero-slider': { desc: 'Several banners that take turns at the top of a page. Each has its own photo or background video, headline and buttons, with arrows, dots, swipe and a pause button.', use: 'Homepage hero, or several campaigns sharing the top spot.', opts: 'Photo or video per banner · autoplay timing · arrow and dot styles · parallax scroll effect' },
    'parallax-banner': { desc: 'A full-width photo banner with headline and buttons. The photo moves slower than the page, or stays fixed, as you scroll, for a sense of depth.', use: 'Top of a market or product page: Residential, Utility, Data Centers.', opts: 'Depth or fixed photo · zoom as you scroll · headline fades as it leaves · overlay' },
    'video-hero': { desc: 'A banner with a muted, looping background video behind the headline, a still image while it loads, and a pause button.', use: 'Brand moments like Made Possible, plant or jobsite footage.', opts: 'MP4 video · poster image · overlay color and strength · left or centered' },
    'split-hero': { desc: 'Copy and buttons on one side, a photo on the other, with optional checkmark bullets. Stacks neatly on phones.', use: 'Product family intros, services, landing pages.', opts: 'Image left or right · image shape · bullets · two buttons · background' },
    'footage-type': { desc: 'A huge headline with video, a photo or a moving copper sheen showing through the letters. The heading stays real text for search.', use: 'A bold opener for a campaign or brand page.', opts: 'Video, photo or copper fill · all caps · row sizing · brightness' },
    'cta-banner': { desc: 'A closing call-to-action strip on a brand gradient, solid color, photo or soft tint.', use: 'Contact a rep, request a quote, find a distributor.', opts: 'Gradient, color, image or tint · stacked or side by side · inset card' },
    'announcement': { desc: 'A thin strip across the top for a launch, a notice or an event, with a link. Visitors can close it.', use: 'Product launches, trade-show booths, holiday hours, notices.', opts: 'Brand, dark, quiet or warning tone · centered or left · closable' },

    'pinned-product': { desc: 'The product image stays pinned while the story scrolls past it, changing the picture at each step.', use: 'Walk through a product\'s features, layer by layer.', opts: 'Product left or right · a picture per step · scroll distance' },
    'side-scroll': { desc: 'As you scroll down, a row of products glides sideways past the screen, then the page carries on. Sits still when there are three or fewer.', use: 'A product lineup: cable types, tool families.', opts: 'Card size and shape · progress line · transparent product PNGs' },
    'finish-switcher': { desc: 'Color swatches that switch the product photo. Works with no JavaScript and with a keyboard.', use: 'Jacket colors, tool finishes, product variants.', opts: 'Swatches · product above or beside the copy · show the color name' },
    'spec-strip': { desc: 'A clean row of key specs: the numbers buyers scan for first.', use: 'Conductor size, voltage rating, temperature rating, reel length.', opts: 'Centered or left · dividers · value size' },
    'resource-library': { desc: 'Spec sheets, installation guides and safety data sheets, filterable by category, with file type, size and date.', use: 'Downloads on product pages, the technical library.', opts: 'Category filter · list or cards · open in a new tab' },
    'where-to-buy': { desc: 'Retailers, distributors and online sellers as logo tiles, grouped by the kind of seller.', use: 'Every product page, and the Where to Buy page.', opts: 'Group by seller type · tiles per row · tile style' },

    'card-grid': { desc: 'A grid of cards with image, label, title, text and link. The whole card is clickable. Several styles, including text over the photo.', use: 'Markets, product categories, news, case studies.', opts: '1–4 columns · elevated, outlined, flat or text-over-image · wide, square or portrait photos · button links' },
    'feature-grid': { desc: 'Short benefits, each with an icon, a title and a line of text.', use: 'Why Southwire, product benefits, services.', opts: 'Icon styles · cards or plain · columns · left or centered' },
    'stats-counter': { desc: 'Big numbers that count up as they scroll into view, with a label under each.', use: 'Company facts, project results, milestones.', opts: 'Columns · dividers · number color · count speed' },
    'data-bars': { desc: 'Figures drawn as bars or rings, with a source line. Starts empty, because every number in it is a claim.', use: 'Sustainability goals, test results, progress toward targets.', opts: 'Bars or rings · brand or text color · source note' },
    'table': { desc: 'Paste cells straight from Excel. Product columns, sticky row labels, Yes/No as checkmarks and a "show only differences" filter.', use: 'Spec tables, product comparisons, ampacity charts.', opts: 'Paste from a spreadsheet · banded rows · column images · differences filter' },
    'article': { desc: 'Long-form text with a simple editor: headings, sizes, alignment, palette colors, lists, quotes, links and images.', use: 'Case studies, news, guides, policies.', opts: 'Left, centered or justified · up to five columns, each with its own text and width · reading or full width' },
    'steps': { desc: 'Numbered how-to steps with pictures, plus tip and caution callouts. Can describe the steps to search engines.', use: 'Installation guides, how to pull cable.', opts: 'Stacked or side by side · images · time it takes' },
    'timeline': { desc: 'Milestones along a connecting line, alternating sides or in a single column.', use: 'Company history, project phases, goals by year.', opts: 'Alternating or single · dot, number or ring markers · reveal on scroll' },
    'news': { desc: 'Newsroom stories, newest first. Show one at a time with every headline in a strip beneath it, or the newest large with the next few beside it. Each story can be shared.', use: 'The home page, and market pages with their own news.', opts: 'Spotlight or lead and headlines · how many show · dates and categories · share links · optional rotation' },
    'people': { desc: 'Photo cards for reps or leaders, with role, territory and email and phone links that work.', use: 'Sales reps, specialists, leadership.', opts: 'Round or square photos · columns · card style' },
    'webinar-grid': { desc: 'Recorded and upcoming webinars, newest first, with a featured session on top.', use: 'Training, continuing education, product webinars.', opts: 'Order · featured first · thumbnail shape · columns' },
    'kinetic-text': { desc: 'A statement that builds line by line, word by word or letter by letter as it scrolls into view.', use: 'A mission line or campaign message between sections.', opts: 'By line, word or letter · direction · blur · stagger' },
    'pricing': { desc: 'Side-by-side plans with a highlighted option and a monthly or annual switch.', use: 'Service tiers, training packages, subscriptions.', opts: 'Highlighted plan · badge · monthly/annual switch' },

    'accordion': { desc: 'Questions that open to show their answers. Each answer can have its own link, and the block can tell Google it is an FAQ.', use: 'Product FAQs, ordering and support questions.', opts: 'Lines, cards or a box · one or many open · FAQ data for search' },
    'tabs': { desc: 'Content switched by tabs, with an optional image beside each panel.', use: 'Applications by market, product variants.', opts: 'Underline, pills or segmented · text with image · link to a tab' },
    'hotspot-diagram': { desc: 'Numbered hotspots over an image. Select one to see details and a photo, with a legend that filters by category.', use: 'Inside a data center, parts of a cable, a jobsite.', opts: 'Details beside or below · zoom on select · legend filter · photos in details' },
    'territory-map': { desc: 'A US map by sales territory. Tap a region to see who covers it and where to buy there. No JavaScript.', use: 'Find a rep, distributor coverage, locations.', opts: 'Territories with reps and distributors · details beside or below' },
    'calculator': { desc: 'Estimates voltage drop for one run of copper or aluminum conductor, and flags drops above your limit.', use: 'Contractor resources, building wire pages.', opts: 'Single or three phase · copper or aluminum · 14 AWG to 750 kcmil · drop limit' },
    'video-library': { desc: 'One video player with a playlist beside it. Nothing loads from YouTube or Vimeo until someone presses play.', use: 'Training and how-to videos, product demos.', opts: 'YouTube or Vimeo · list beside or under · custom thumbnails' },
    'carousel': { desc: 'A swipeable row of images or product cards, with arrows and dots.', use: 'Featured projects or products.', opts: 'Images or product cards · slides per view · autoplay' },
    'testimonials': { desc: 'Rotating quotes with photo, name, role and star rating.', use: 'Contractor and partner quotes.', opts: 'Centered or card · auto-rotate timing' },
    'jump-links': { desc: 'A bar of links to sections further down a long page. It can stick to the top and highlight where you are.', use: 'Long product, resource or market pages.', opts: 'Sticky · highlight current section · tabs or pills' },

    'image': { desc: 'One picture, logo or transparent PNG in a frame. Drag it into place and scale it right on the canvas, with its own size on phones.', use: 'A product shot, a diagram, a logo or a banner image.', opts: 'Scale and position · frame shape · fill the frame or show the whole image · phone size · caption and button' },
    'video-embed': { desc: 'A YouTube or Vimeo video that loads only when someone presses play, so the page stays fast.', use: 'Any single video.', opts: 'Custom poster · aspect ratio · play button style' },
    'gallery': { desc: 'A photo grid that opens full screen when a photo is clicked.', use: 'Project photos, events, community work.', opts: 'Masonry or even grid · columns · captions · lightbox' },
    'before-after': { desc: 'Drag a handle to compare two photos. Works with the keyboard too.', use: 'Retrofits, old versus new, project progress.', opts: 'Labels · starting position · aspect ratio' },
    'logo-marquee': { desc: 'A row of logos that scrolls continuously, or sits still in a wrapping row.', use: 'Brands, partners, certifications.', opts: 'Scrolling or still · speed and direction · grayscale until hover' },
    'events': { desc: 'Trade shows and training days, soonest first, with add-to-calendar links. Past events hide themselves.', use: 'Trade shows, training, career fairs.', opts: 'Order · hide ended events · add to calendar' },
    'countdown': { desc: 'Counts down to a date and time, then shows a message, hides itself or holds at zero.', use: 'Product launches, trade shows, webinar start times.', opts: 'Boxed, plain or split-flap digits · what happens at zero' },

    'bento-grid': { desc: 'Tiles of different sizes in a modern mosaic: big statements, numbers, photos and short notes.', use: 'Homepage highlights, capabilities at a glance.', opts: 'Columns · row height · tile sizes and tones' },
    'sticky-stack': { desc: 'Cards that pin and stack on top of each other as you scroll.', use: 'A process, solutions for a market, reasons to choose.', opts: 'Text with image or text only · card height · shrink as covered' },
    'mosaic-grid': { desc: 'A flush checkerboard of colored tiles and photos, each with a short message and button.', use: 'Markets or product categories with a bold look.', opts: 'Columns · tile shape · full bleed · zoom on hover' },
    'split-reveal': { desc: 'A colored cover opens like blinds as you scroll, revealing the message and photo behind it.', use: 'A dramatic reveal for a launch or key message.', opts: 'Cover color or image · blinds or doors · slat order' }
  },
  starters: [
    { name: 'Landing page', blurb: 'Hero, proof, features, questions, close', blocks: ['hero-slider', 'stats-counter', 'feature-grid', 'testimonials', 'accordion', 'cta-banner'] },
    { name: 'Product page', blurb: 'The product, its story, its options and specs', blocks: ['parallax-banner', 'pinned-product', 'finish-switcher', 'spec-strip', 'cta-banner'] },
    { name: 'Capability page', blurb: 'What we do, shown on a diagram, with a timeline', blocks: ['split-hero', 'hotspot-diagram', 'feature-grid', 'timeline', 'cta-banner'] },
    { name: 'Support page', blurb: 'Answers, a walkthrough video and a way to get help', blocks: ['split-hero', 'accordion', 'video-embed', 'cta-banner'] }
  ],
  ideas: [
    { name: 'Home page', note: '', blocks: ['announcement', 'hero-slider', 'news', 'card-grid', 'stats-counter', 'cta-banner'] },
    { name: 'Product family page', note: 'e.g. building wire', blocks: ['parallax-banner', 'pinned-product', 'finish-switcher', 'spec-strip', 'table', 'resource-library', 'where-to-buy'] },
    { name: 'Tools and equipment', note: '', blocks: ['hero-slider', 'side-scroll', 'hotspot-diagram', 'video-library', 'testimonials', 'where-to-buy'] },
    { name: 'Market page', note: 'Utility, solar, EV charging', blocks: ['footage-type', 'stats-counter', 'sticky-stack', 'territory-map', 'logo-marquee', 'cta-banner'] },
    { name: 'Contractor resources', note: '', blocks: ['jump-links', 'calculator', 'resource-library', 'webinar-grid', 'accordion'] },
    { name: 'Sustainability and community', note: '', blocks: ['kinetic-text', 'data-bars', 'timeline', 'mosaic-grid', 'people', 'article'] },
    { name: 'Careers', note: '', blocks: ['hero-slider', 'people', 'territory-map', 'steps', 'events', 'accordion'] },
    { name: 'Launch or campaign page', note: '', blocks: ['announcement', 'countdown', 'video-hero', 'before-after', 'spec-strip', 'cta-banner'] }
  ]
};
