import { Project, Service, Testimonial, Stat, TimelineStep, FAQItem, WhyChooseUsItem, TeamMember } from './types';

export const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=90',
    subtitle: 'BESPOKE INTERIOR ARCHITECTURE',
    title: 'Crafting Homes of Eternal Elegance',
    description: 'We blend modern minimalism with luxury gold accents to build state-of-the-art residences tailored to your exquisite taste.',
    cta: 'Explore Portfolio'
  },
  {
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=2000&q=90',
    subtitle: 'PREMIUM COMMERCIAL DESIGN',
    title: 'Transforming Workspaces into Masterpieces',
    description: 'Sophisticated interior solutions for executive offices, high-end commercial lounges, and corporate headquarters.',
    cta: 'View Services'
  },
  {
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=90',
    subtitle: 'CURATED MATERIAL EXCELLENCE',
    title: 'Where Every Tiny Detail Tells a Story',
    description: 'Handpicked Italian marbles, warm textured linen, custom engineered timber, and premium brass accents.',
    cta: 'Book Consultation'
  }
];

export const STATS_DATA: Stat[] = [
  {
    id: 'exp',
    value: '12+',
    numberValue: 12,
    suffix: '+',
    label: 'Years of Legacy',
    description: 'Transforming spaces across premium locations since 2014.'
  },
  {
    id: 'projects',
    value: '450+',
    numberValue: 450,
    suffix: '+',
    label: 'Luxury Deliveries',
    description: 'Successfully handed over custom-designed villas, apartments, and workspaces.'
  },
  {
    id: 'architects',
    value: '25+',
    numberValue: 25,
    suffix: '+',
    label: 'Master Craftsmen',
    description: 'An in-house team of expert architects, designers, and site engineers.'
  },
  {
    id: 'satisfaction',
    value: '100%',
    numberValue: 100,
    suffix: '%',
    label: 'Client Satisfaction',
    description: 'Our client retention and referrals stand as our absolute pride.'
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'residential',
    title: 'Residential Interiors',
    slug: 'residential-interiors',
    iconName: 'Home',
    description: 'Complete luxury interior architecture and decoration solutions for private villas, estates, and luxury penthouses.',
    detailedDescription: 'Our signature residential service transforms your home into a personalized sanctuary. From space configuration and partition layouts to custom carpentry, detailed ceiling designs, and curate furniture picking, we manage every layer. We specialize in producing fluid transitions between rooms, utilizing soft color palettes, warm natural lighting, and refined luxury textures that elevate your standard of living.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Bespoke spatial layout planning and furniture zoning',
      'Curated moodboards, material palettes, and 3D interior renderings',
      'End-to-end site coordination, premium woodwork, and styling'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial Interiors',
    slug: 'commercial-interiors',
    iconName: 'Briefcase',
    description: 'High-end design layouts for corporate headquarters, premium retail shops, executive cabins, and boutique hotels.',
    detailedDescription: 'We merge brand identity with architectural utility. Our commercial services focus on creating collaborative workspaces, inspiring executive offices, and luxury retail lounges that captivate your clientele. Every detail is engineered for durability, acoustics, optimized lighting, and professional prestige, ensuring that your office leaves an unforgettable impression.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Ergonomic zoning and acoustic optimization strategies',
      'Custom luxury reception counters and corporate lounge architecture',
      'Integrated heavy-duty cabling, smart lighting, and ventilation planning'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchens',
    slug: 'modular-kitchens',
    iconName: 'Flame',
    description: 'Sleek, ergonomic, European-style kitchens using marine-grade plywood, quartz countertops, and smart fittings.',
    detailedDescription: 'The kitchen is the heart of the home. Our modular designs focus on flawless ergonomic flow, intelligent corner cabinets, and premium material durability. We construct custom solutions with soft-close Blum hardware, anti-fingerprint acrylic finishes, built-in premium appliances, and solid quartz or marble counter slabs that combine outstanding aesthetics with pure utility.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    features: [
      'L-shaped, U-shaped, Parallel, and Island-centric kitchen layouts',
      'Rust-proof, water-resistant marine plywood carcasses (BWP grade)',
      'High-end built-in pantry storage, profile LED light triggers, and appliance housings'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'living-room',
    title: 'Living Rooms',
    slug: 'living-rooms',
    iconName: 'Tv',
    description: 'Stunning media centers, custom accent paneling, premium couches, and conversational luxury layouts.',
    detailedDescription: 'Your living room is where your personal brand meets family comfort. We create warm, conversational social layouts with custom wood panelling, marble wall backdrops for smart TVs, and integrated floating consoles. Combined with luxurious custom upholstery, accent chairs, and layered ambient lighting, we make your main room the ultimate hosting space.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Custom Italian marble backing and hidden TV wiring panels',
      'Handmade couches and bespoke velvet or leather accent seating',
      'Designer wood veneer screens and architectural display alcoves'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'bedroom',
    title: 'Bedrooms',
    slug: 'bedrooms',
    iconName: 'Bed',
    description: 'Serene sanctuaries with tufted headboards, hidden walk-in wardrobes, and soothing, bespoke lighting.',
    detailedDescription: 'A premium bedroom should feel like checking into a boutique six-star resort every evening. We prioritize soft acoustic textures, custom built-in upholstered headboards, bedside custom floating nightstands with built-in wireless charging, and gorgeous glass wardrobe shutters with interior motion sensor strip lights.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Hotel-style floor-to-ceiling headboard designs and back-paneling',
      'Walk-in wardrobes with premium leather drawer liners and pull-out trays',
      'Warm custom accent lighting, reading spotlights, and smart automation switches'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'false-ceiling',
    title: 'False Ceiling & POP',
    slug: 'false-ceilings',
    iconName: 'Layers',
    description: 'Architectural layered ceiling layouts with shadow grooves, cove lighting, and luxury geometric POP elements.',
    detailedDescription: 'A beautiful ceiling is often described as the fifth wall. We craft spectacular plaster-of-Paris (POP) designs, featuring flush linear channels, drop-pendant alignments, magnetic track housings, and shadow groves that separate walls from the ceiling. This provides a contemporary floating architectural aesthetic.',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Shadow grooves (12mm gaps) for a minimalist "floating ceiling" look',
      'Gypsum boards by Saint-Gobain and precision-framed heavy-duty channels',
      'Seamless integration for centralized AC grills, speakers, and track lines'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'lighting',
    title: 'Lighting Design',
    slug: 'lighting-design',
    iconName: 'Lightbulb',
    description: 'Bespoke lighting plans: task, accent, and mood lighting using high-CRI fixtures and smart dimming integrations.',
    detailedDescription: 'Lighting dictates emotion. We design premium illumination setups using high Color Rendering Index (CRI >95) spotlight fixtures that render natural textures beautifully. We calculate precise lux levels, install layered warm LED strip coves, install magnetic gold track rails, and connect smart dimming systems for customizable scenes.',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Custom lighting lux analysis and detailed wiring schedules',
      'Warm-dim (2700K - 4000K) smart LED strip integrations',
      'Stunning statement chandeliers, decorative wall sconces, and gold track designs'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'furniture',
    title: 'Furniture Design',
    slug: 'furniture-design',
    iconName: 'Armchair',
    description: 'Custom-crafted sofas, dining tables, lounge chairs, and consoles created in our state-of-the-art facility.',
    detailedDescription: 'When ready-made furniture falls short of perfect symmetry, we manufacture it in our carpentry workshop. We design dining tables using thick marble slabs or solid teak, premium custom metal pedestals with brushed gold finish, and accent couches stuffed with multi-density foam and wrapped in spill-proof high-grade fabric.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Solid Burma Teak, white ash wood, and metal frame engineering',
      'Handpicked luxury fabrics: velvets, textured boucle, and Italian leather',
      'Custom dimension optimization matching your specific room size'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80'
    ]
  },
  {
    id: 'renovation',
    title: 'Complete Renovation',
    slug: 'complete-renovation',
    iconName: 'Sparkles',
    description: 'Transforming legacy spaces into modern high-contrast design masterpieces with minimal structural disturbance.',
    detailedDescription: 'Our turnkey renovation service breathes new life into existing residences and offices. We meticulously assess structural columns, redesign internal partitions for an open-concept flow, replace damp-prone plumbing, update old electrical circuits, and overlay gorgeous large-format vitrified marble tiles without the need for extensive demolitions.',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Turnkey dismantling, debris removal, and wet works',
      'Re-routing layouts for contemporary open-space configurations',
      'Waterproofing, premium wall micro-cementing, and high-gloss polish overlay'
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'
    ]
  }
];

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'proj1',
    title: 'The Ivory Crest Villa',
    category: 'residential',
    categoryLabel: 'Residential Villa',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An expansive 6,500 sq.ft. double-height luxury villa designed with a delicate balance of warm beige natural stones, custom brass partitions, and tailored architectural lighting.',
    location: 'Jubilee Hills, Hyderabad',
    year: '2025',
    size: '6,500 Sq.Ft.',
    client: 'Narasimha Raju',
    highlights: [
      'Custom water-cut Italian Statuario flooring layout',
      'Double-height ceiling paneling utilizing cured teak-veneer and champagne gold brass lines',
      'Central hanging sculptural chandelier from pre-cast ceiling groove'
    ]
  },
  {
    id: 'proj2',
    title: 'Neo-Classic Penthouse Suite',
    category: 'residential',
    categoryLabel: 'Luxury Apartment',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A 4-BHK duplex penthouse featuring neoclassical moldings on walls, high-contrast dark charcoal cabinetry, and a magnificent custom glass closet system.',
    location: 'Whitefield, Bengaluru',
    year: '2025',
    size: '4,200 Sq.Ft.',
    client: 'Maheshwari Dev',
    highlights: [
      'Hidden walk-in wardrobe behind velvet-padded accent panels',
      'Custom wall molding overlays paired with luxury charcoal lacquer coatings',
      'Elegant quartz island counter with integrated smart kitchen fittings'
    ]
  },
  {
    id: 'proj3',
    title: 'Aura Executive Headquarters',
    category: 'commercial',
    categoryLabel: 'Corporate Office',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Corporate headquarters for an investment bank designed to convey prestige and modern efficiency, highlighting raw warm concrete finishes, black metal framing, and soft warm wood veneers.',
    location: 'Gachibowli Financial District, Hyderabad',
    year: '2024',
    size: '12,500 Sq.Ft.',
    client: 'Aura Capital Corp',
    highlights: [
      'Acoustic felt-slat wood ceiling system running across corporate open workspaces',
      'Exclusive executive boardrooms featuring monolithic quartz tables and built-in hidden AV terminals',
      'Lobby visual centerpiece including cascading LED linear lighting accents'
    ]
  },
  {
    id: 'proj4',
    title: 'The Culinary Canvas',
    category: 'modular-kitchen',
    categoryLabel: 'Premium Modular Kitchen',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A beautiful open-concept modular kitchen outfitted with handle-less profile cabinets in matte anti-fingerprint charcoal polymer, matching integrated golden handles and a Calacatta gold quartz breakfast island.',
    location: 'Kadavanthra, Kochi',
    year: '2025',
    size: '480 Sq.Ft.',
    client: 'Dr. Suresh & Family',
    highlights: [
      'Integrated heavy-duty pantry cabinet including custom soft-closing trays',
      'Stunning Calacatta Gold premium quartz waterfall counter cladding',
      'Touchless sensor under-cabinet LED strip lights for task operations'
    ]
  },
  {
    id: 'proj5',
    title: 'Zenith Master Bedroom',
    category: 'bedroom',
    categoryLabel: 'Bespoke Master Suite',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A serene Japanese-Scandinavian (Japandi) master bedroom using micro-cemented warm wall textures, a custom built-in low height platform bed with fluted solid oak panel backing, and a warm golden glow.',
    location: 'Alipore, Kolkata',
    year: '2024',
    size: '650 Sq.Ft.',
    client: 'Vikram & Ananya Sen',
    highlights: [
      'Bespoke oak fluted wall panelling matching warm bronze light switches',
      'Integrated floating reading nightstands with embedded magnetic chargers',
      'Soothing indirect lighting layout to maximize sleep hygiene and absolute tranquility'
    ]
  },
  {
    id: 'proj6',
    title: 'The Amber Lounge Living Room',
    category: 'living-room',
    categoryLabel: 'Contemporary Living Room',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An executive living room with custom beige-leather modular sofas, a matching bespoke bronze-finished central nesting coffee table, and an accent wall finished with liquid metal paint coatings.',
    location: 'Ecr, Chennai',
    year: '2025',
    size: '850 Sq.Ft.',
    client: 'Siddharth Alwar',
    highlights: [
      'Accent wall detailed in hand-crafted textured bronze liquid metal coating',
      'Plush custom-crafted modular sofa styled with imported linen upholstery',
      'Inlaid natural brass floor tiles running along rich dark oak parquet blocks'
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Raghunath Reddy',
    role: 'Managing Director, Reddy Estates',
    quote: 'Maalavika Nirmaan exceeded our grandest expectations. From our initial meeting to the final hand-over of our Jubilee Hills villa, the experience was thoroughly professional. Their attention to detail on the marble selections and custom teak partitions is truly exceptional. It feels like living inside a luxury resort.',
    rating: 5,
    projectType: 'Luxury Villa Interior',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 't2',
    name: 'Priya Vasudevan',
    role: 'Creative Director, Vasudev Designs',
    quote: 'As a creative myself, I am extremely picky with materials and layouts. Maalavika Nirmaan worked collaboratively with me on our Whitefield duplex. Their lighting layout calculations are incredibly meticulous—they designed cove light triggers and track rails that create a stunning architectural mood.',
    rating: 5,
    projectType: 'Residential Duplex Penthouse',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 't3',
    name: 'Anish Abraham',
    role: 'Partner, Abraham & Partners Advisors',
    quote: 'They handled our entire corporate headquarters in Gachibowli on a very tight schedule. The result is an amazing acoustic slat wood environment, sleek meeting rooms, and executive spaces that represent our brand to high-net-worth clients perfectly. Highly recommended for commercial design.',
    rating: 5,
    projectType: 'Commercial Corporate Office',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80'
  }
];

export const WHY_CHOOSE_US_DATA: WhyChooseUsItem[] = [
  {
    id: 'why1',
    title: 'In-House Precision Facility',
    description: 'We don\'t outsource. Our modular kitchens and bespoke furniture are constructed in our private, advanced carpentry workshop, ensuring strict quality control and seamless timelines.',
    iconName: 'Building'
  },
  {
    id: 'why2',
    title: 'No Hidden Cost Guarantee',
    description: 'Our detailed BOQ (Bill of Quantities) provides structural clarity down to the exact hinges and paints. Once the final contract is signed, the price remains locked without hidden escalations.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'why3',
    title: 'Turnkey Execution Management',
    description: 'From layout partitions, plumbing, structural lighting conduits to final decorative placement, we coordinate everything. You only interact with a single designated project manager.',
    iconName: 'Briefcase'
  },
  {
    id: 'why4',
    title: 'Generous 10-Year Warranty',
    description: 'Our confidence in our materials is backed by written long-term warranties. We use boiling-water-proof (BWP) grade plywood and certified hardware partners such as Blum, Hafele, and Hettich.',
    iconName: 'Award'
  }
];

export const PROCESS_TIMELINE_DATA: TimelineStep[] = [
  {
    step: '01',
    title: 'Discovery & Consultation',
    description: 'An interactive discussion at our studio or your site to define your personal aesthetic style, specific requirements, and budget expectations.',
    details: [
      'In-person space visualization review',
      'Initial zoning sketches and structural ideas',
      'Detail-oriented moodboard and color exploration'
    ]
  },
  {
    step: '02',
    title: 'Spatial Layout & 3D Visualizer',
    description: 'Our architectural team drafts comprehensive floor layout plan proposals and produces stunning, photorealistic 3D virtual representations.',
    details: [
      'Precise laser-measured digital floor layout plans',
      'High-definition realistic architectural 3D renderings',
      'Iterative customization to lock material finishes'
    ]
  },
  {
    step: '03',
    title: 'Detailed BOQ & Material Selection',
    description: 'A complete itemized pricing breakdown alongside a collaborative visit to our design lounge or partner showrooms to handpick actual slabs, veneers, and fittings.',
    details: [
      'Item-by-item Bill of Quantities transparency',
      'Selection of actual Italian marble lots, timber veneer flutes',
      'Locking hardware fixtures (soft-close hinges, linear tracks)'
    ]
  },
  {
    step: '04',
    title: 'Turnkey Carpentry & Execution',
    description: 'Precision on-site preparation combined with modular carpentry in our dust-free facility. We execute layout walls, plumbing, lighting channels, and joinery.',
    details: [
      'In-house modular woodwork fabrication using laser edgebanding',
      'On-site conduit laying, ceiling framework, and POP application',
      'Strict quality audits overseen by senior project engineers'
    ]
  },
  {
    step: '05',
    title: 'Styling & Seamless Hand-Over',
    description: 'A deep cleaning, rigorous final hardware audit, lighting scene calibrations, and curating styling before handing over the keys to your masterpiece.',
    details: [
      'Rigorous soft-close mechanism stress tests',
      'Deep professional polishing and post-construction cleaning',
      'Design styling review and formal hand-over ceremony'
    ]
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'f1',
    question: 'How much does luxury interior design cost on average?',
    answer: 'Our pricing varies depending on the materials selected, structural modifications, and square footage. A complete high-end residential interior project typically starts from INR 12-15 Lakhs for premium apartments and INR 30+ Lakhs for custom luxury villas. Every item is detailed in a fully transparent Bill of Quantities (BOQ) with zero hidden fees.',
    category: 'pricing'
  },
  {
    id: 'f2',
    question: 'What is the typical timeline for handing over a home?',
    answer: 'An end-to-end turnkey residential project for a 3-BHK or 4-BHK home typically takes between 60 to 95 working days. This timeframe covers detailed 3D design selections, modular wood fabrication in our dust-free carpentry factory, ceiling plastering, on-site execution, lighting alignment, deep cleaning, and final styling hand-over.',
    category: 'process'
  },
  {
    id: 'f3',
    question: 'Do you manufacture furniture and woodwork in-house?',
    answer: 'Yes! Unlike general contractors who hire local carpenters to fabricate cabinets on-site, Maalavika Nirmaan owns a state-of-the-art modular factory. We use computer-controlled CNC routers and automated edgebanders. This ensures flat surfaces, water-tight laminations, dust-free outcomes, and spectacular premium finishes that are simply impossible to recreate on-site.',
    category: 'materials'
  },
  {
    id: 'f4',
    question: 'Can I choose specific material brands for hardware and fittings?',
    answer: 'Absolutely. We partner with the world\'s leading luxury hardware and material brands. By default, we use Saint-Gobain Gypsum, Blum (Austria) and Hettich (Germany) drawer channels, Hafele (Germany) custom wardrobes, and Century or Greenply BWP (Boiling Water Proof) marine-grade plywood carcasses. You have absolute freedom to inspect certificates of origin.',
    category: 'materials'
  },
  {
    id: 'f5',
    question: 'How do you coordinate with builders or structural engineers?',
    answer: 'We coordinate entirely with your site\'s primary civil engineers, builders, and electricians. We provide them with detailed physical working drawings (including electric conduit routings, lighting triggers, AC slotting points, and plumbing inlet/outlet plans). This minimizes errors and avoids unnecessary breaking or re-work later.',
    category: 'process'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team1',
    name: 'Maalavika Reddy',
    role: 'Principal Architect & Founder',
    bio: 'With over 14 years of luxury architectural experience, Maalavika holds a master\'s degree in interior architecture from Milan. She curates the studio\'s signature aesthetic—minimalism paired with subtle gold details.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80'
  },
  {
    id: 'team2',
    name: 'Karthik Nirmaan',
    role: 'Co-Founder & Head of Projects',
    bio: 'Karthik oversees all complex on-site execution, structural modifications, and our modular manufacturing factory. His engineering background guarantees that beautiful designs translate into flawless, durable structures.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=500&q=80'
  }
];
