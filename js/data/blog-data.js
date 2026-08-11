/* ============================================================
   Blackwood & Blade — blog dataset
   Shared source of truth for the blog listing page (search +
   filter) and the dynamic blog-details page (?id=slug).
   Content blocks: p | h2 | list | quote | img
   ============================================================ */

window.BWBPOSTS = [
  {
    id: 'fade-glossary',
    title: 'The Fade, Decoded: A Glossary of Every Fade You Will Hear in a Barbershop',
    category: 'Hair & Style',
    excerpt: 'Low, mid, high, skin, drop, burst — six fades, six different looks. Know the vocabulary before you sit down.',
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80',
    author: 'Marcus Reed',
    authorRole: 'Master Barber · Founder',
    date: 'June 18, 2026',
    readTime: '5 min read',
    tags: ['fades', 'haircuts', 'guide'],
    content: [
      { type: 'p', text: 'Nothing confuses a barber faster than a client who wants "a fade" but cannot describe which one. There are six main fades, and they are not interchangeable. Here is the vocabulary, so the next conversation starts on solid ground.' },
      { type: 'h2', text: 'The six fades, from conservative to bold' },
      { type: 'list', items: [
        'Low fade — the taper begins just above the ears. Subtle, professional, the safest office choice.',
        'Mid fade — starts halfway up the head. The most requested cut at Blackwood & Blade.',
        'High fade — begins high on the sides, leaving a sharp contrast between top and sides.',
        'Skin (bald) fade — the clipper guard comes off completely at the bottom. Maximum sharpness.',
        'Drop fade — the fade curves down behind the ear, following the neckline. Very barbershop.',
        'Burst fade — concentrates around the ear and fades out as it moves back. Modern and precise.'
      ]},
      { type: 'h2', text: 'How to pick' },
      { type: 'p', text: 'As a rule of thumb: your face shape, hairline and how often you are willing to return should decide the fade, not the trend. High and skin fades grow out visibly in ten days. Low fades give you three to four weeks of grace.' },
      { type: 'quote', text: 'The right fade is the one you still like on day twelve, not just day one.' },
      { type: 'h2', text: 'Bring a reference' },
      { type: 'p', text: 'The single most useful thing you can do is save a photo of a fade you like. We adapt it to your hair density and head shape — but starting from a real example eliminates nine-tenths of the guesswork.' }
    ]
  },

  {
    id: 'hot-towel-science',
    title: 'Why the Hot-Towel Shave Still Beats Every At-Home Shave',
    category: 'Shaving',
    excerpt: 'Steam softens the hair, oil protects the skin, and a straight razor does the rest. Here is the ritual, step by step.',
    image: 'https://images.unsplash.com/photo-1635273051932-7e4b6f6c9b6d?auto=format&fit=crop&w=1200&q=80',
    author: 'Marcus Reed',
    authorRole: 'Master Barber · Founder',
    date: 'June 2, 2026',
    readTime: '4 min read',
    tags: ['shaving', 'hot towel', 'ritual'],
    content: [
      { type: 'p', text: 'A cartridge razor mows hair. A hot-towel shave removes it — with steam, oil and a single sharp blade. The difference is not nostalgia; it is physics.' },
      { type: 'h2', text: 'Step one: the towel' },
      { type: 'p', text: 'Heat opens the pores and softens the hair shaft, so the blade glides instead of pulling. This one step cuts most of the irritation a home shave produces.' },
      { type: 'h2', text: 'Step two: the oil' },
      { type: 'p', text: 'Pre-shave oil is a lubricant layer that lets the razor pass without dragging skin. It is the difference between shaving and scraping.' },
      { type: 'quote', text: 'The closer the shave, the calmer the skin — that is only true when the razor is sharp and the prep is patient.' },
      { type: 'h2', text: 'Why it lasts longer' },
      { type: 'p', text: 'A straight razor cuts at the true surface of the skin, so regrowth takes two to three days to reappear as stubble — versus one day with a multi-blade. Most clients also find their skin stays calmer between visits, because the finish is balm, not alcohol splash.' }
    ]
  },

  {
    id: 'beard-growth-90-days',
    title: 'The First 90 Days of Beard Growth: What to Expect (and When to Trim)',
    category: 'Beard & Grooming',
    excerpt: 'Itchy month, awkward month, promising month. A week-by-week map of what growing a beard actually feels like.',
    image: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&w=1200&q=80',
    author: 'Jonas Kim',
    authorRole: 'Grooming Specialist',
    date: 'May 20, 2026',
    readTime: '6 min read',
    tags: ['beard', 'growth', 'routine'],
    content: [
      { type: 'p', text: 'Every beard starts the same way: enthusiasm, then regret, then a decision made at week three that most men wish they had waited on. Here is what the first 90 days really look like.' },
      { type: 'h2', text: 'Weeks 1–3: the itch' },
      { type: 'p', text: 'The hair is sharp at the tip and the skin is unused to oil. Wash daily, apply beard oil from day one, and resist trimming "just the edges" — it only delays the shape.' },
      { type: 'h2', text: 'Weeks 4–8: the awkward' },
      { type: 'p', text: 'The beard is long enough to look unkempt but too short to shape properly. This is the window where most men quit. Push through — the shape arrives around week 10.' },
      { type: 'h2', text: 'Weeks 9–13: shape time' },
      { type: 'list', items: [
        'Book a beard sculpt session — shaping now defines everything that follows.',
        'Establish a neck line: two finger-widths above the Adam\'s apple.',
        'Move to a twice-daily oil routine as the beard grows heavier.',
        'Brush daily in the direction of growth to train the texture.'
      ]},
      { type: 'quote', text: 'A beard is grown for three months and maintained for a lifetime.' },
      { type: 'p', text: 'By day 90 you will finally see the beard you imagined on day one. Keep the line-ups every two to three weeks and it stays that way.' }
    ]
  },

  {
    id: 'face-shape-2026',
    title: 'The Best Haircuts for Your Face Shape in 2026',
    category: 'Hair & Style',
    excerpt: 'Oval, round, square, heart — the 2026 guidelines for choosing a cut that fits the face you have, not the one in the magazine.',
    image: 'https://images.unsplash.com/photo-1622285845703-89336bd3ba2a?auto=format&fit=crop&w=1200&q=80',
    author: 'Elias Voss',
    authorRole: 'Senior Stylist',
    date: 'May 5, 2026',
    readTime: '5 min read',
    tags: ['face shape', 'haircuts', '2026'],
    content: [
      { type: 'p', text: 'The goal of any haircut is balance: add height where the face is wide, add width where it is long. Start from your shape and the choices narrow themselves.' },
      { type: 'h2', text: 'Oval' },
      { type: 'p', text: 'The adaptable shape. Almost anything works — texture crops, classic side parts, even a clean skin fade. Your only limit is maintenance tolerance.' },
      { type: 'h2', text: 'Round' },
      { type: 'p', text: 'Look for height and tight sides to elongate the face. A high fade or a textured crop with lift is your territory. Avoid soft, chin-length blunt lines.' },
      { type: 'h2', text: 'Square' },
      { type: 'p', text: 'Strong jawlines want softness on top, not more angles. Longer, textured scissor cuts and low fades suit you; boxy flat tops fight the natural geometry.' },
      { type: 'h2', text: 'Heart' },
      { type: 'p', text: 'Add width around the jawline and keep the top moderate. A mid fade with a side-swept fringe balances a wide forehead and a narrower chin beautifully.' },
      { type: 'quote', text: 'Trends are worn by faces. Cuts are worn by men.' }
    ]
  },

  {
    id: 'pre-appointment-checklist',
    title: 'What to Do Before Your Appointment: A 5-Minute Checklist',
    category: 'Tips',
    excerpt: 'Wash, photo, plan, arrive. Four steps that guarantee you leave happier than you arrived.',
    image: 'https://images.unsplash.com/photo-1593702295286-2bb99c4f4d2a?auto=format&fit=crop&w=1200&q=80',
    author: 'Elias Voss',
    authorRole: 'Senior Stylist',
    date: 'April 16, 2026',
    readTime: '3 min read',
    tags: ['tips', 'booking', 'checklist'],
    content: [
      { type: 'p', text: 'The best appointments are 20% skill and 80% preparation. Five minutes before you leave the house sets up the whole session.' },
      { type: 'h2', text: 'The checklist' },
      { type: 'list', items: [
        'Wash your hair and beard so it is clean and dry — fresh hair lies differently than product-loaded hair.',
        'Save two photos: one of a style you like, one of a style you definitely do not.',
        'Know your last cut date — it tells us exactly how far into the grow-out we are.',
        'Tell us about allergies or skin conditions at booking, not mid-shave.',
        'Arrive five minutes early so we start on time and you get every minute you paid for.'
      ]},
      { type: 'p', text: 'That is it. The consultation gets dramatically faster, the cut gets dramatically better, and you stop having the same conversation in every barber chair.' }
    ]
  },

  {
    id: 'haircut-between-visits',
    title: 'How to Care for Your Haircut Between Visits',
    category: 'Tips',
    excerpt: 'Your haircut is an investment that pays interest if you care for it. Three products, two habits, one rule.',
    image: 'https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?auto=format&fit=crop&w=1200&q=80',
    author: 'Jonas Kim',
    authorRole: 'Grooming Specialist',
    date: 'March 28, 2026',
    readTime: '4 min read',
    tags: ['care', 'products', 'style'],
    content: [
      { type: 'p', text: 'A great cut is not a one-day event. How you treat it in the three weeks between visits decides whether you look sharp on day one or day twenty.' },
      { type: 'h2', text: 'The three products' },
      { type: 'list', items: [
        'A clay or matte paste for daily styling — holds without looking wet or greasy.',
        'A sulphate-free shampoo, used three times a week instead of every day.',
        'Beard oil if you wear any facial hair — it is skincare, not vanity.'
      ]},
      { type: 'h2', text: 'The two habits' },
      { type: 'p', text: 'Dry your hair by patting, never rubbing — towel friction is the fastest way to crush a fresh shape. And brush the beard in the direction of growth once a day to train the texture where you want it.' },
      { type: 'quote', text: 'The barber builds the frame. You maintain the picture.' },
      { type: 'p', text: 'Follow this and your next appointment becomes a refinement, not a rescue mission.' }
    ]
  },

  {
    id: 'scalp-health-basics',
    title: 'Scalp Health: The Quiet Foundation of Great Hair',
    category: 'Treatments',
    excerpt: 'You cannot grow good hair on an unhealthy scalp. Why a monthly scalp treatment is the highest-ROI appointment you can book.',
    image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1200&q=80',
    author: 'Jonas Kim',
    authorRole: 'Grooming Specialist',
    date: 'March 10, 2026',
    readTime: '4 min read',
    tags: ['scalp', 'treatment', 'health'],
    content: [
      { type: 'p', text: 'We measure everything about our haircuts except the surface they grow from. The scalp is skin, and like skin it needs periodic deep care rather than daily neglect.' },
      { type: 'h2', text: 'What monthly treatment does' },
      { type: 'list', items: [
        'Clears product buildup that daily washing never removes.',
        'Improves circulation to the follicles with massage and heat.',
        'Hydrates the skin, reducing flakes and itch.',
        'Caught problems early — before they become a loss.'
      ]},
      { type: 'h2', text: 'The warning signs' },
      { type: 'p', text: 'Persistent itch, visible flaking on shoulders, or hair that feels thinner at the crown are all reasons to get the scalp looked at. Catching these at a treatment appointment is dramatically cheaper than catching them later.' },
      { type: 'quote', text: 'Great hair is grown, not installed.' }
    ]
  },

  {
    id: 'groom-wedding-timeline',
    title: "The Groom's Timeline: Grooming for Your Wedding Week",
    category: 'Occasions',
    excerpt: 'When to do the trial, when to do the final cut, and what to avoid in the 48 hours before you stand at the altar.',
    image: 'https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?auto=format&fit=crop&w=1200&q=80',
    author: 'Marcus Reed',
    authorRole: 'Master Barber · Founder',
    date: 'February 20, 2026',
    readTime: '5 min read',
    tags: ['wedding', 'groom', 'timeline'],
    content: [
      { type: 'p', text: 'The photos last a lifetime; the grooming mistakes last about twelve seconds in the reception line. Here is the timeline that keeps you looking sharp in all three hundred pictures.' },
      { type: 'h2', text: '3–4 weeks out: the trial' },
      { type: 'p', text: 'Book a Signature or Classic so you and your barber agree on the final look. This is your rehearsal — never make the real cut a first attempt.' },
      { type: 'h2', text: '1 week out: the base' },
      { type: 'p', text: 'A light cleanup keeps you tidy without committing you. No radical changes now — the shape should already be locked.' },
      { type: 'h2', text: '2 days before: the final' },
      { type: 'list', items: [
        'Book Groom\'s Day for the full cut, shave, beard sculpt and detailing.',
        'Schedule it for two days before, not the morning of — cuts settle into a better shape after a day.',
        'Skip new skincare products in the final 48 hours. No experiments before the flash photography.',
        'Save the take-home kit for touch-ups on the day.'
      ]},
      { type: 'quote', text: 'The groom is never more himself than two days after the perfect cut.' }
    ]
  }
];
