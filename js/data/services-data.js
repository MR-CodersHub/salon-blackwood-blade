/* ============================================================
   Blackwood & Blade — services dataset
   Shared source of truth for the services listing page and the
   dynamic service-details page (?id=slug).
   ============================================================ */

window.BWBSERVICES = [
  {
    id: 'classic-cut',
    name: 'Classic Haircut',
    category: 'Hair',
    price: 45,
    duration: '30 min',
    tagline: 'The barbershop essential, done properly.',
    summary: 'Consultation, scissor & clipper cut, and a clean finish.',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=80',
    icon: '<path d="M6 4l6 6 6-6M4 14h16M6 20h12" />',
    features: [
      'One-on-one style consultation',
      'Scissor & clipper precision cut',
      'Taper, fade or side-part finish',
      'Shampoo, wash & blow-dry style',
      'Product guidance for home upkeep'
    ],
    includes: [
      'Precision haircut',
      'Wash & finish styling',
      'Neck clean-up & detail',
      'Style product finish'
    ],
    overview: [
      'The Classic Haircut is where every relationship with Blackwood & Blade begins. A focused half-hour that starts with a conversation about your hair type, your routine, and the look you are after — then gets cut with the patience a good haircut deserves.',
      'Using a blend of scissor-over-comb technique and clean clipper work, our barbers shape a cut that is sharp on day one and still holds its line two weeks later. Finished with a proper wash and a style that fits your week, not your photo shoot.'
    ],
    faqs: [
      { q: 'How long does a Classic Haircut take?', a: 'Allow 30 minutes from the moment you sit down to the final mirror check. Walk-ins are welcome while chairs are open.' },
      { q: 'Should I wash my hair before I come in?', a: 'Clean, dry hair is ideal. If you are coming straight from the gym, we will happily wash it for you.' },
      { q: 'Can you work from a reference photo?', a: 'Absolutely — bring it on your phone and we will adapt it to your hair density, face shape and daily routine.' }
    ],
    tiers: [
      { label: 'Classic Haircut', price: '$45', note: 'Any barber' },
      { label: 'Senior Stylist Cut', price: '$65', note: 'Elias Voss or above' },
      { label: 'Master Barber Cut', price: '$85', note: 'Marcus Reed' }
    ]
  },

  {
    id: 'signature-cut',
    name: 'The Signature',
    category: 'Packages',
    price: 85,
    duration: '60 min',
    tagline: 'Our most-requested grooming ritual.',
    summary: 'Precision haircut paired with a hot-towel treatment and beard sculpt.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80',
    icon: '<path d="M3 12h18M5 8h14M5 16h14" />',
    features: [
      'Precision haircut of your choice',
      'Hot-towel treatment & steam',
      'Beard sculpt & razor line-up',
      'Wash & relaxing scalp massage',
      'Finishing product application'
    ],
    includes: [
      'Precision haircut',
      'Hot towel treatment',
      'Beard sculpt & line-up',
      'Wash & scalp massage',
      'Premium product finish'
    ],
    overview: [
      'The Signature is the ritual that put Blackwood & Blade on the map — an unhurried hour where the haircut and the shave meet. It begins with a warm towel to soften the hair and the mood, moves through a precise cut and beard sculpt, and closes with a wash and scalp massage that makes the rest of your day an afterthought.',
      'It is the package most clients book before a wedding, an interview, or any day they want to feel put together. If you only try one thing at the salon, make it this.'
    ],
    faqs: [
      { q: 'Do I need a beard to book The Signature?', a: 'No. The beard sculpt adapts to whatever you have — from a full beard to five days of stubble to a clean jawline shave.' },
      { q: 'How often should I book it?', a: 'Every 3–4 weeks keeps the cut and the line-up sharp. Members can fold it into their monthly allowance.' },
      { q: 'Is the hot towel really hot?', a: 'Warm and relaxing — each towel is steamed to a comfortable temperature and changed through the treatment.' }
    ],
    tiers: [
      { label: 'One session', price: '$85', note: 'Book anytime' },
      { label: 'Signature + beard deep-condition', price: '$105', note: 'Add-on treatment' },
      { label: 'Inside The Insider plan', price: '$79/mo', note: '2 services per month' }
    ]
  },

  {
    id: 'full-service',
    name: 'The Full Service',
    category: 'Packages',
    price: 130,
    duration: '90 min',
    tagline: 'Ninety minutes of head-to-neck care.',
    summary: 'Cut, wash, hot-towel shave, beard sculpt and detailing — the complete groom.',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=80',
    icon: '<path d="M12 2l2.5 6.5L21 10l-5 4.5L17 21l-5-3-5 3 1-6.5L3 10l6.5-1.5z" />',
    features: [
      'Cut, wash & scalp massage',
      'Hot-towel & straight-razor shave',
      'Beard sculpt & conditioning',
      'Eyebrow & ear detailing',
      'Premium finish & styling'
    ],
    includes: [
      'Cut, wash & scalp massage',
      'Hot towel & straight-razor shave',
      'Beard sculpt & conditioning',
      'Eyebrow & ear detailing',
      'Premium product finish'
    ],
    overview: [
      'The Full Service is our complete head-to-neck experience, designed for the client who wants everything handled in one appointment. It pairs the cut and wash of The Signature with a traditional straight-razor shave, conditioning for the beard, and the detailing most barbers skip.',
      'Set aside the time, put your phone away, and leave with the cleanest version of yourself you have seen in months. This is the appointment clients book quarterly and talk about all year.'
    ],
    faqs: [
      { q: 'What is a straight-razor shave?', a: 'A traditional barber shave with a single-blade razor, hot towels and pre-shave oil. Closer than a cartridge razor, kinder to the skin, and finished with balm.' },
      { q: 'I have sensitive skin — is it safe?', a: 'Yes. We prep with oil and steam, and you can opt out of the razor pass for a clipper line-up at the same price.' },
      { q: 'Can I book the Full Service on a weekend?', a: 'Weekend slots are the first to go — book two weeks ahead if you need a Saturday or Sunday.' }
    ],
    tiers: [
      { label: 'One session', price: '$130', note: '90 minutes' },
      { label: 'Groom\'s Day upgrade', price: '$180', note: 'Wedding-ready package' },
      { label: 'Inside The Legacy plan', price: '$149/mo', note: '3 services per month' }
    ]
  },

  {
    id: 'royal-shave',
    name: 'Royal Hot-Towel Shave',
    category: 'Beard',
    price: 55,
    duration: '45 min',
    tagline: 'The traditional shave, preserved in full.',
    summary: 'Steam, oil, straight-razor and balm — a shave that becomes the best part of your week.',
    image: 'https://images.unsplash.com/photo-1587909209111-5097ee578ec3?auto=format&fit=crop&w=1200&q=80',
    icon: '<path d="M3 12h18M5 8h14M5 16h14" />',
    features: [
      'Hot-towel steam prep',
      'Pre-shave oil application',
      'Straight-razor passes',
      'Cool towel & aftershave balm',
      'Optional eyebrow tidy'
    ],
    includes: [
      'Hot towel steam',
      'Pre-shave oil & cream',
      'Straight-razor shave',
      'Cool towel & balm finish'
    ],
    overview: [
      'The Royal Hot-Towel Shave is a ritual that most men have only seen in films. It starts with a steamed towel to soften the stubble, layers on oil and lather, and finishes with single passes of a straight razor wielded by a barber who has done it thousands of times.',
      'This is the service that converts skeptics. The shave is closer, the skin feels calmer, and for forty-five minutes the world is politely asked to wait outside.'
    ],
    faqs: [
      { q: 'How long does the shave stay close?', a: 'Most clients get two to three days of a clean look, versus one with a cartridge razor.' },
      { q: 'Can I get it if I have a beard?', a: 'Yes — we shave the cheeks, neck and edges while keeping your beard intact and lined up.' },
      { q: 'Is it safe for acne-prone skin?', a: 'We work around active breakouts and always sanitise the blade between passes. Let your barber know ahead.' }
    ],
    tiers: [
      { label: 'Royal Shave', price: '$55', note: '45 minutes' },
      { label: 'Shave + beard sculpt', price: '$75', note: 'Full face package' },
      { label: 'Quarterly for Insiders', price: '$0', note: 'Included in The Insider plan' }
    ]
  },

  {
    id: 'beard-sculpt',
    name: 'Beard Trim & Line-Up',
    category: 'Beard',
    price: 30,
    duration: '25 min',
    tagline: 'Structure for the face you actually have.',
    summary: 'Shape, clean edges and condition — your beard, but intentional.',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80',
    icon: '<path d="M6 4l6 6 6-6M4 14h16M6 20h12" />',
    features: [
      'Beard length & shape consult',
      'Precision trim and fade-in',
      'Razor-sharp cheek & neck lines',
      'Beard oil & brush finish',
      'Growth stage advice'
    ],
    includes: [
      'Trim & shape',
      'Line-up on cheeks and neck',
      'Conditioning oil finish'
    ],
    overview: [
      'A great beard is trimmed, not just grown. The Beard Sculpt session shapes your existing growth to your face — removing the strays, squaring the cheeks, and defining the neck so the beard reads intentional rather than accidental.',
      'Twenty-five focused minutes, plus honest advice on your growth stage and the oils that will keep it soft. The most popular weekly stop for our regulars.'
    ],
    faqs: [
      { q: 'How often should I get a line-up?', a: 'Every two to three weeks keeps edges crisp. Weekly if you are in a profession that is photographed.' },
      { q: 'I\'m growing my beard — will you cut it?', a: 'No. We only shape and line-up while your beard grows out, and we will tell you exactly what we are removing.' },
      { q: 'Do you sell the oils you use?', a: 'Yes — our house beard oil, balm and brushes are at the front desk.' }
    ],
    tiers: [
      { label: 'Trim & line-up', price: '$30', note: '25 minutes' },
      { label: 'Beard deep-condition', price: '$25', note: 'Add-on treatment' },
      { label: 'Weekly for Regulars', price: '$0', note: '1 service/mo included' }
    ]
  },

  {
    id: 'style-consult',
    name: 'Style Consultation & Restyle',
    category: 'Hair',
    price: 65,
    duration: '45 min',
    tagline: 'Change the script. Change the cut.',
    summary: 'A structured restyle session for the client who wants a new direction.',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=80',
    icon: '<path d="M3 12h18M5 8h14M5 16h14" />',
    features: [
      'Face-shape & hair-type analysis',
      'Lifestyle & maintenance fit',
      'A new cut, styled and cut in',
      'Before/after product plan',
      'Grow-out roadmap if needed'
    ],
    includes: [
      'Face-shape analysis',
      'New cut & finish styling',
      'Written product plan'
    ],
    overview: [
      'Restyle is for the client who is ready for a change but does not know which change. We study your face shape, hair density and the five minutes you are actually willing to spend styling, then design a cut that fits all three.',
      'You walk out with the new look already cut in, plus a simple product plan so it survives real life. No judgement, no push — just a better script.'
    ],
    faqs: [
      { q: 'Can I bring photos of what I don\'t want?', a: 'Even more useful than what you like. Show us both and we will triangulate the right direction.' },
      { q: 'What if I hate the result?', a: 'We guarantee the cut for seven days — come back and we will adjust it at no charge.' },
      { q: 'Do you charge extra if I change my mind mid-cut?', a: 'Never. The session is the price of the session.' }
    ],
    tiers: [
      { label: 'Restyle session', price: '$65', note: '45 minutes' },
      { label: 'Restyle + colour', price: '$95', note: 'With gray blending' },
      { label: 'First-timer price', price: '$45', note: 'Code FIRSTBLADE' }
    ]
  },

  {
    id: 'scalp-revive',
    name: 'Scalp Revive & Massage',
    category: 'Treatments',
    price: 35,
    duration: '20 min',
    tagline: 'The quiet foundation of great hair.',
    summary: 'A scalp treatment and massage that resets tension and feeds the roots.',
    image: 'https://images.unsplash.com/photo-1635273051932-7e4b6f6c9b6d?auto=format&fit=crop&w=1200&q=80',
    icon: '<path d="M12 2l2.5 6.5L21 10l-5 4.5L17 21l-5-3-5 3 1-6.5L3 10l6.5-1.5z" />',
    features: [
      'Scalp assessment',
      'Hot-towel relaxation',
      'Nourishing oil massage',
      'Clarifying rinse',
      'Home-care recommendation'
    ],
    includes: [
      'Scalp assessment',
      'Warm oil massage',
      'Clarifying wash & finish'
    ],
    overview: [
      'Hair grows from the scalp, yet the scalp is the most neglected part of most grooming routines. The Scalp Revive is twenty minutes of warm oil, deliberate pressure and a clarifying wash that leaves you lighter, calmer and with visibly better-conditioned hair.',
      'Add it to any cut, or book it on its own before a long week. It is the closest thing a barbershop does to a reset button.'
    ],
    faqs: [
      { q: 'Will it help with a dry, flaky scalp?', a: 'Yes — the treatment hydrates and the clarifying rinse removes buildup. We also recommend a home routine to keep it that way.' },
      { q: 'Is it good for thinning hair?', a: 'The massage improves scalp circulation and the treatment conditions the hair you have. It is a complement, not a cure.' },
      { q: 'Can I combine it with a haircut?', a: 'Absolutely — it slots neatly into The Signature or The Full Service.' }
    ],
    tiers: [
      { label: 'Standalone', price: '$35', note: '20 minutes' },
      { label: 'Add to any cut', price: '$25', note: 'When booking a service' },
      { label: 'Monthly for members', price: '$0', note: 'Insider & Legacy plans' }
    ]
  },

  {
    id: 'grooms-day',
    name: "Groom's Day",
    category: 'Packages',
    price: 180,
    duration: '120 min',
    tagline: 'Two hours before the biggest day.',
    summary: 'The wedding-ready package — cut, shave, facial and full detail for you and your groomsmen.',
    image: 'https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?auto=format&fit=crop&w=1200&q=80',
    icon: '<path d="M12 2l2.5 6.5L21 10l-5 4.5L17 21l-5-3-5 3 1-6.5L3 10l6.5-1.5z" />',
    features: [
      'Cut, wash & styling',
      'Royal hot-towel shave',
      'Beard sculpt & conditioning',
      'Eyebrow, ear & nose detailing',
      'Prewedding skin reset'
    ],
    includes: [
      'Precision cut & styling',
      'Royal hot-towel shave',
      'Beard sculpt & conditioning',
      'Detailing & skin reset',
      'Take-home grooming kit'
    ],
    overview: [
      'Groom\'s Day is our two-hour, everything-at-once package for the man about to be photographed more in one afternoon than in the previous year. Cut, royal shave, beard work, detailing and a calming skin reset — sequenced so the results peak exactly on the day.',
      'It is booked as a single experience or shared with groomsmen, and it comes with a take-home kit so the look survives from rehearsal to reception.'
    ],
    faqs: [
      { q: 'How far ahead should I book?', a: 'Two to three weeks before the wedding for the groom, one week for groomsmen. Saturdays disappear fast.' },
      { q: 'Is there a discount for the whole party?', a: 'Groups of four or more get 10% off and a reserved block of chairs. Mention it when booking.' },
      { q: 'Should I get a trial run?', a: 'Yes — book a Signature or Classic 2–4 weeks out so we both know exactly how the final look will sit.' }
    ],
    tiers: [
      { label: 'The groom', price: '$180', note: '120 minutes' },
      { label: 'Per groomsman', price: '$95', note: 'Cut + shave + line-up' },
      { label: 'Full party (4+)', price: '-10%', note: 'Reserved block' }
    ]
  }
];
