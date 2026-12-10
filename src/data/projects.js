// Project content. Text is quoted from the source PDF; nothing has been added.
// Image paths point to files extracted from the PDF into /public/images.
// `lowRes: true` marks images whose embedded resolution in the PDF is too small
// for large display — they are shown no larger than their native size and are
// listed in IMAGE_REPLACEMENTS.md.

// Images under 900 px wide are capped near their native size (never blown up).
const img = (src, w, h, alt, extra = {}) => ({ src, w, h, alt, lowRes: w < 900, ...extra });

const spreads = Array.from({ length: 16 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  return img(`/images/cold-blooded/spread-${n}.webp`, 303, 292, `Cold Blooded booklet, spread ${i + 1} of 16.`, {
    lowRes: true
  });
});

export const projects = [
  {
    slug: 'cold-blooded',
    category: 'Editorial Design',
    title: 'Cold Blooded',
    kind: 'Academic Project',
    focus: 'Magazine Layout & Art Direction',
    role: 'I led the Winter Olympics booklet from concept to print. I designed the flatplan, established the typographic hierarchy, created the visual language, and refined layouts for clarity and cinematic impact. I also curated imagery, guided pacing and tone, and handled all production details from color workflow to print‑ready files.',
    tools: ['InDesign', 'Photoshop', 'Concept Development', 'Lightroom'],
    cover: img(
      '/images/cold-blooded/spreads-overview.jpg',
      3000,
      2250,
      'Cold Blooded booklet spreads laid out at an angle, including the Kaillie Humphries feature and “04 The Legends” opener.'
    ),
    hero: img(
      '/images/cold-blooded/cover-mockup.webp',
      512,
      342,
      'Cold Blooded booklet cover on a grey surface: title over a grid of black-and-white athlete photos and blue squares.',
      { lowRes: true }
    ),
    sections: [
      {
        type: 'feature',
        image: img(
          '/images/cold-blooded/spreads-overview.jpg',
          3000,
          2250,
          'Cold Blooded booklet spreads laid out at an angle, including the Kaillie Humphries feature and “04 The Legends” opener.'
        )
      },
      {
        type: 'spreads',
        label: 'The full booklet',
        images: [
          img('/images/cold-blooded/front-cover.webp', 165, 292, 'Cold Blooded booklet front cover.', { lowRes: true }),
          ...spreads,
          img('/images/cold-blooded/back-cover.webp', 165, 292, 'Cold Blooded booklet back cover.', { lowRes: true })
        ]
      }
    ],
    missing: [
      'Year / date of the project',
      'Course or institution the academic project was for',
      'Higher-resolution exports of the cover mockup and the 16 spreads + covers (see IMAGE_REPLACEMENTS.md)'
    ]
  },
  {
    slug: 'momentum3',
    category: 'Branding',
    title: 'Momentum³',
    kind: 'Academic Project',
    focus: 'Brand Identity System',
    role: 'I created the Momentum3 brand system, building a bold identity centered on movement and clarity. I designed the mark to capture forward motion with clean geometry and a tight, modern palette. I kept the overall direction minimal and purposeful, giving the brand a clear sense of drive and progression.',
    tools: ['InDesign', 'Photoshop', 'Concept Development', 'Lightroom'],
    // Swatches as shown on slide 8 (colour values sampled from the PDF render;
    // not official brand specs).
    palette: ['#111313', '#e0e31b', '#f3f2ee'],
    cover: img(
      '/images/momentum3/event-arch.webp',
      1584,
      993,
      'Momentum3 start arch on a snowy mountain course: black and yellow graphics with the pixel-arrow mark, MOMENTUM³ wordmark, “Stop 03” and “Never idle”.'
    ),
    hero: img(
      '/images/momentum3/athlete-wetsuit.jpg',
      2112,
      1104,
      'Surfer celebrating on the beach in a black and yellow Momentum3 rash guard, carried by a crowd.'
    ),
    sections: [
      {
        type: 'grid',
        label: 'Identity',
        title: 'Marks',
        columns: 3,
        bleed: true,
        images: [
          img('/images/momentum3/mark-primary.jpg', 1989, 1015, 'Momentum3 primary mark: pixel-arrow symbol above the MOMENTUM³ wordmark, charcoal on yellow.', {
            caption: 'Primary',
            note: 'Default lockup'
          }),
          img('/images/momentum3/mark-secondary.jpg', 1988, 1015, 'Momentum3 secondary mark: stacked “MOME / NTUM³” wordmark in off-white on charcoal.', {
            caption: 'Secondary',
            note: 'Wide formats, signage, apparel strips'
          }),
          img('/images/momentum3/mark-tertiary.jpg', 1927, 982, 'Momentum3 tertiary mark: single-line MOMENTUM³ wordmark in charcoal on white.', {
            caption: 'Tertiary',
            note: 'Apparel tags'
          })
        ]
      },
      {
        type: 'feature',
        image: img(
      '/images/momentum3/event-arch.webp',
      1584,
      993,
      'Momentum3 start arch on a snowy mountain course: black and yellow graphics with the pixel-arrow mark, MOMENTUM³ wordmark, “Stop 03” and “Never idle”.'
    )
      },
      {
        type: 'grid',
        label: 'Event',
        columns: 2,
        images: [
          img(
            '/images/momentum3/watersports-tower.webp',
            1536,
            1024,
            'Wooden judging tower in the surf wrapped in black and yellow Momentum3 banners, with jet skis below and green mountains behind.'
          ),
          img(
            '/images/momentum3/event-cubes.webp',
            2400,
            2389,
            'Three stacked Momentum3 wayfinding cubes in black and yellow, with arrows to Athletes, Audience and Merch and a map of the skate bowl, street park and merch area; a skater in white stands beside them holding a pink skateboard.'
          )
        ]
      },
      {
        type: 'grid',
        label: 'Apparel & merchandise',
        columns: 2,
        images: [
          img('/images/momentum3/beanie.webp', 1509, 2000, 'Black ribbed Momentum3 beanie with glitch-style yellow knit marks and a vertical yellow wordmark tag on the cuff.'),
          img('/images/momentum3/beanie-model.webp', 1359, 1800, 'Model wearing the black and yellow Momentum3 beanie with a black hooded jacket.'),
          img('/images/momentum3/cap.webp', 1507, 2000, 'Black five-panel Momentum3 cap with yellow contrast stitching, embroidered pixel-arrow mark and MOMENTUM³ wordmark, brown leather strap.'),
          img('/images/momentum3/cap-model.webp', 1362, 1800, 'Model wearing the black Momentum3 five-panel cap with the yellow embroidered logo and a black hooded jacket.'),
          img('/images/momentum3/tee-flat.webp', 520, 686, 'Black Momentum3 T-shirt laid flat, with a small yellow starburst graphic around the pixel-arrow mark on the chest.'),
          img('/images/momentum3/tee-model.webp', 511, 680, 'Model wearing the black Momentum3 T-shirt with the yellow starburst chest graphic.'),
          img('/images/momentum3/tee-angled.webp', 517, 686, 'Black Momentum3 T-shirt from an angle, showing the yellow starburst chest graphic and the small woven label at the hem.'),
          img('/images/momentum3/tee-detail.webp', 514, 680, 'Close-up of the yellow starburst graphic on the black T-shirt: zebra-striped rays around the pixel-arrow mark.'),
          img('/images/momentum3/hoodie.webp', 1494, 2000, 'White hoodie with black sleeve panels and a black-and-yellow Momentum3 graphic band across the chest reading “EST 2026”.'),
          img('/images/momentum3/lanyard-badge.webp', 2000, 1760, 'Yellow Momentum3 lanyard with distressed black wordmark print, holding a collage-style athlete credential listing name, country and stance.')
        ]
      },
      {
        type: 'grid',
        label: 'Social',
        columns: 4,
        // Tiles match the video's studio backdrop so the looping video blends in.
        tint: '#ece9e4',
        images: [
          img('/images/momentum3/instagram-champion.webp', 1121, 1403, 'Phone showing a momentum³ Instagram post: a black, white and yellow collage poster reading “Champion” for Nyjah Huston, ranked 01 for the 2026 season.'),
          img('/images/momentum3/instagram-countdown.webp', 1440, 1800, 'Phone showing a momentum³ Instagram post: a black-and-white collage countdown reading “21 days until drop-in”.'),
          img('/images/momentum3/instagram-athletes.webp', 1600, 2000, 'Phone showing a momentum³ Instagram post introducing athlete Mason Broussard: a torn-paper collage with his portrait, a surfing photo and “Never idle”.'),
          img('/images/momentum3/instagram-motion-poster.webp', 1120, 1402, 'Animated momentum³ Instagram post on a phone: skate, surf and snowboard clips cycle in a black frame and end on the pixel-arrow mark and “Never IDL3”.', {
            video: '/images/momentum3/instagram-motion.mp4',
            poster: '/images/momentum3/instagram-motion-poster.webp'
          })
        ]
      },
      {
        type: 'grid',
        label: 'Posters',
        columns: 3,
        images: [
          img('/images/momentum3/poster-built-for-the-moment.webp', 1600, 2000, 'Momentum3 poster: a model in the white Momentum3 hoodie, eyes covered by a torn strip showing a snowboarder, over a collage of mountains, nets, yellow shapes and “Built for the moment³”.'),
          img('/images/momentum3/poster-momentum-collage.webp', 1600, 2000, 'Momentum3 poster: a torn-paper collage in yellow, black and grey with a skateboarder, the stacked MOME/NTUM³ wordmark and pixel-arrow marks on white.'),
          img('/images/momentum3/poster-never-idle.webp', 1600, 2000, 'Momentum3 poster: a yellow and black collage reading “Never IDL3” with a snowboarder, a face and the wordmark, laid over graph paper.')
        ]
      }
    ],
    missing: [
      'Year / date of the project',
      'Course or institution the academic project was for',
      'What Momentum3 is (the PDF does not describe the brand itself)'
    ]
  },
  {
    // Source: EP-Presentation-CadeBrown.pptx (slide text; speaker notes not used).
    slug: 'nothing-but-time',
    category: 'Album Package Design',
    title: 'Nothing But Time',
    info: [
      { label: 'Project', text: 'Album package design', large: true },
      { label: 'Year', text: '2026', large: true },
      {
        label: 'Deliverables',
        list: ['Front cover', 'Back cover', 'Booklet insert', 'Side A / Side B record labels']
      },
      { label: 'Typeface', text: 'IBM Plex Mono', large: true }
    ],
    cover: img(
      '/images/nothing-but-time/package-front-back.webp',
      2000,
      1790,
      'Nothing But Time album package: orange collage front sleeve and blue collage back sleeve, each with a green vinyl record sliding out.'
    ),
    hero: img(
      '/images/nothing-but-time/package-front-back.webp',
      2000,
      1790,
      'Nothing But Time album package: orange collage front sleeve and blue collage back sleeve, each with a green vinyl record sliding out.'
    ),
    sections: [
      {
        type: 'story',
        label: '01 / Overview',
        title: 'One release, four surfaces',
        cards: [
          { title: 'The package', text: 'Front cover, back cover, booklet insert and Side A / Side B record labels.' },
          {
            title: 'The method',
            text: 'Hand-built collage from found imagery plus images and type I made, scanned and finished in Photoshop.'
          },
          {
            title: 'The voice',
            text: 'One collage language carried across every format, so the package reads as a single object.'
          }
        ],
        tags: ['handmade', 'torn paper', 'layered', 'archival', 'rhythmic', 'monospaced']
      },
      {
        type: 'story',
        label: '02 / Making',
        title: 'From paper to print',
        steps: [
          { title: 'Gather', text: 'Found imagery plus images and type I made.' },
          { title: 'Collage', text: 'Layered by hand into covers, insert and labels.' },
          { title: 'Scan', text: 'Every piece scanned in.' },
          { title: 'Photoshop', text: 'Color corrected, shadows added to separate layers.' },
          { title: 'Print', text: 'Output as sleeve, insert and record labels.' }
        ]
      },
      {
        type: 'grid',
        label: '03 / Making',
        title: 'The physical pieces, documented',
        columns: 3,
        images: [
          img('/images/nothing-but-time/documented-front.webp', 2000, 2000, 'The printed front sleeve with its green record, photographed from above.', {
            caption: 'Front'
          }),
          img('/images/nothing-but-time/documented-back.webp', 2000, 2000, 'The printed blue back sleeve with its green record, photographed from above.', {
            caption: 'Back'
          }),
          img('/images/nothing-but-time/insert-spread.webp', 2000, 1429, 'The open booklet insert: lyrics and credits in monospaced type beside torn collage strips.', {
            caption: 'Insert spread'
          })
        ]
      },
      {
        type: 'story',
        label: '04 / Extending the system',
        title: 'Two sides, one record',
        cards: [
          { title: 'Label details', text: 'Catalog number, side and speed are set in the same mono type as the booklet.' }
        ],
        meta: 'Side A / 45RPM Stereo / NBT-2026-001',
        images: [
          img('/images/nothing-but-time/record-side-a.webp', 2000, 1997, 'Green translucent 7-inch record with the orange Side A label.', {
            caption: 'Side A record'
          })
        ]
      },
      {
        type: 'story',
        label: '05 / Booklet insert',
        title: 'The insert keeps the same voice',
        body: [
          'Printed type and images, collaged in the same torn, layered style.',
          'Lyrics, credits and titles in Plex Mono.'
        ],
        images: [
          img('/images/nothing-but-time/insert-spread.webp', 2000, 1429, 'The open booklet insert: lyrics and credits in monospaced type beside torn collage strips.', {
            caption: 'Insert spread'
          })
        ]
      }
    ],
    missing: []
  },
  {
    slug: 'media-production-group',
    category: 'Experience',
    title: 'Media Production Group, Auburn University',
    kind: 'Internship',
    focus: 'Branding, editorial & promotional design',
    role: 'During my internship at Media Production Group at Auburn University, I contributed to a variety of branding, editorial, and promotional design projects for Auburn University and its partners. I contributed on the Harbert Magazine, the Winchester Gala Program, Harbert College of Business merchandise, and the visual identity for the We Spoke Podcast, while also creating digital and print assets for event promotions. I helped develop cohesive visual systems across multiple platforms, focused on strong storytelling, consistency, and professional communication.',
    tools: null,
    cover: img(
      '/images/experience/harbert-magazine.webp',
      1328,
      1648,
      'Harbert Magazine, Fall 2025 cover: “A Prepared Mind” spelled in Scrabble tiles on a wooden table.'
    ),
    hero: img(
      '/images/experience/gala-program.jpg',
      1376,
      1824,
      'Gala program cover, “Celebrating Auburn Real Estate”, May 8, 2025, The Winchester Institute — illustrated blue city skyline.'
    ),
    sections: [
      {
        type: 'grid',
        columns: 3,
        images: [
          img(
            '/images/experience/harbert-tee.webp',
            1280,
            1920,
            'Back of a navy T-shirt with an orange Harbert Graduate Business Programs crest featuring an eagle and campus buildings.',
            { flushBottom: true }
          ),
          img(
            '/images/experience/harbert-magazine.webp',
            1328,
            1648,
            'Harbert Magazine, Fall 2025 cover: “A Prepared Mind” spelled in Scrabble tiles on a wooden table.'
          ),
          img(
            '/images/experience/harbert-tee-cap.webp',
            1376,
            1824,
            'Navy T-shirt with an expressive orange Harbert Graduate Business Programs eagle illustration, worn with a backwards cap.',
            { flushBottom: true }
          )
        ]
      }
    ],
    missing: [
      'Internship dates and job title',
      'Images of the We Spoke Podcast identity and the event-promotion assets mentioned in the text'
    ]
  }
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
