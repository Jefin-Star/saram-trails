export const BRAND_LOGO_URL =
  '/assets/aistudio/bcc9ead5-a456-4cd6-b8fe-16515032d54b_2b7c7626.jpg';

export const IMAGES = {
  backwaters: '/src/assets/images/hero_kerala_backwaters_1796189850727.jpg',
  munnar: '/src/assets/images/hero_munnar_tea_hills_1796189851269.jpg',
  temple: '/src/assets/images/hero_sacred_temple_1796189853151.jpg',
  ayurveda: '/src/assets/images/card_ayurveda_retreat_1796189851841.jpg',
  himalayas: '/src/assets/images/card_himalayas_chardham_1796189851705.jpg',
  global: '/src/assets/images/card_global_horizons_1796189852757.jpg',
  keralaBeach: '/src/assets/images/dest_kerala_beach_1796190987796.jpg',
  forestWildlife: '/src/assets/images/dest_forest_wildlife_1796190988482.jpg',
  royalHeritage: '/src/assets/images/dest_royal_heritage_1796190988819.jpg',
  kashiGanga: '/src/assets/images/dest_kashi_ganga_1796190988758.jpg',
  dubaiSkyline: '/src/assets/images/dest_dubai_skyline_1796190988992.jpg',
  londonThames: '/src/assets/images/dest_london_thames_1796190989803.jpg',
  heroTrekking: '/src/assets/images/hero_trekking_hiking_1796283709143.jpg',
  heroAyurveda: '/src/assets/images/hero_ayurveda_retreat_1796283709008.jpg',
};

export interface HeroSlide {
  id: string;
  label: string;
  region: string;
  caption: string;
  image: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'backwaters',
    label: '01. Kerala Backwaters',
    region: 'Alleppey · Kumarakom · Kochi',
    caption: 'Private kettuvallam houseboat cruises across emerald lagoons',
    image: IMAGES.backwaters,
    alt: 'Traditional wooden Kerala houseboat gliding across calm palm-lined backwaters at sunrise',
  },
  {
    id: 'trekking',
    label: '02. Trekking and Hiking',
    region: 'Munnar · Wayanad · Himalayas',
    caption: 'Guided mountain ridge trails and scenic highland hikes',
    image: IMAGES.heroTrekking,
    alt: 'Mountain trekking trail winding along lush emerald Western Ghats ridges at sunrise',
  },
  {
    id: 'ayurda-retreats',
    label: '03. Ayurda Retreats',
    region: 'Kerala Heritage Sanctuary · Wellness',
    caption: 'Restorative Ayurvedic healing in tranquil courtyard retreats',
    image: IMAGES.heroAyurveda,
    alt: 'Traditional Kerala wooden nalukettu courtyard and herbal gardens at an Ayurveda wellness retreat',
  },
  {
    id: 'temples',
    label: '04. Sacred Sanctums',
    region: '108 Shivalaya · Char Dham · Kashi',
    caption: 'Reverent pilgrimage circuits arranged with elder-friendly care',
    image: IMAGES.temple,
    alt: 'Ancient South Indian stone temple courtyard lit by traditional brass oil lamps at dusk',
  },
];

export interface Pillar {
  index: string;
  title: string;
  description: string;
}

export const SARAM_PILLARS: Pillar[] = [
  {
    index: '01.',
    title: 'Listen First',
    description:
      'Understanding family schedules, elder mobility, child meal timings, and personal preferences before shaping a single kilometer.',
  },
  {
    index: '02.',
    title: 'Thoughtful Planning',
    description:
      'Fatigue-free driving routes, verified darshan timings, sanitized vehicles, and hygienic stays selected for real comfort.',
  },
  {
    index: '03.',
    title: 'Dedicated Support',
    description:
      'Direct coordination desk in Kochi assisting your chauffeur and itinerary round the clock from departure to homecoming.',
  },
  {
    index: '04.',
    title: 'Travel with Confidence',
    description:
      'Dependable arrangements, transparent pricing, and a calm, smooth travel experience for families and senior citizens alike.',
  },
];

export interface TravelService {
  index: string;
  title: string;
  summary: string;
  details: string;
  enquiryType: string;
  featured?: boolean;
}

export const TRAVEL_SERVICES: TravelService[] = [
  {
    index: '01.',
    title: 'Chauffeur-Driven Cars',
    summary: 'Safe, punctual, comfortable private transportation',
    details:
      'Courteous, uniformed local chauffeurs with well-maintained sedans, Innova Crysta, and luxury Tempo Travellers for business and family travel.',
    enquiryType: 'Chauffeur Car',
    featured: true,
  },
  {
    index: '02.',
    title: 'Pilgrimage Tours',
    summary: 'Major temples & spiritual destinations across India',
    details:
      'Senior-friendly darshan coordination, temple timing planning, 108 Shivalaya trails, Jyotirlinga yatras, and Sattvic meal stops.',
    enquiryType: 'Pilgrimage / 108 Shivalaya',
    featured: true,
  },
  {
    index: '03.',
    title: 'Group Tours',
    summary: 'Convenient group travel with stays & sightseeing',
    details:
      'Coordinated AC tourist coaches, group hotel check-ins, and balanced sightseeing schedules for extended families and associations.',
    enquiryType: 'Group Tour',
  },
  {
    index: '04.',
    title: 'Kerala Holidays',
    summary: 'Backwaters, mountains, beaches, wildlife & heritage',
    details:
      'Tailored itineraries spanning Fort Kochi heritage walks, Munnar tea estates, Thekkady wildlife, and private Alleppey houseboats.',
    enquiryType: 'Kerala Holidays',
  },
  {
    index: '05.',
    title: 'Kerala Ayurveda Trails',
    summary: 'Curated wellness retreats & nature-inspired journeys',
    details:
      'Authentic NABH-accredited and heritage courtyard Ayurveda sanctuaries with physician consultations and restorative herbal regimes.',
    enquiryType: 'Ayurveda',
  },
  {
    index: '06.',
    title: 'South India Tours',
    summary: 'Padmanabhaswamy Temple, Ooty vintage toy train & more',
    details:
      'Seamless multi-state routes uniting Tamil Nadu temple towns, Nilgiri hill stations, Coorg coffee estates, and Hampi heritage.',
    enquiryType: 'South India',
  },
  {
    index: '07.',
    title: 'India Tours',
    summary: 'Sacred Char Dham shrines, historic cities & landmarks',
    details:
      'Complete pan-India journeys across Rajasthan forts, Varanasi ghats, Ayodhya, Khajuraho, Gujarat, and Himalayan shrines.',
    enquiryType: 'Pan-India',
  },
  {
    index: '08.',
    title: 'International Tours',
    summary: 'Bali, Dubai, London, Singapore, Malaysia & Thailand',
    details:
      'Customizable global holidays for family vacations, honeymoons, corporate retreats, and Indian cultural circuits with visa & flight support.',
    enquiryType: 'International',
  },
  {
    index: '09.',
    title: 'Hotels & Accommodation',
    summary: 'Unique stays from Munnar bubbles to Himalayan camps',
    details:
      'Handpicked bubble resorts in Munnar, meadow-view pool resorts in Vagamon, alpine tent camping in the Himalayas, and beachfront heritage bungalows in Kerala.',
    enquiryType: 'Hotels/Tickets',
    featured: true,
  },
  {
    index: '10.',
    title: 'Flight & Train Tickets',
    summary: 'Flights, IRCTC reservations & Tatkal coordination',
    details:
      'Domestic and international flight ticketing, confirmed IRCTC rail reservations, Tatkal coordination, and synchronized pilgrimage transit.',
    enquiryType: 'Hotels/Tickets',
    featured: true,
  },
];

export const WHY_CHOOSE_US: Pillar[] = [
  {
    index: '01.',
    title: 'Comfortable Travel',
    description: 'Clean, spacious vehicles with planned rest halts and gentle driving pace.',
  },
  {
    index: '02.',
    title: 'Experienced Support',
    description: 'Seasoned Kochi travel coordinators and route-savvy regional chauffeurs.',
  },
  {
    index: '03.',
    title: 'Customized Itineraries',
    description: 'Every day shaped around your family’s pace, health needs, and interests.',
  },
  {
    index: '04.',
    title: 'Complete Arrangements',
    description: 'Cars, stays, rail/flight tickets, and temple passes managed under one roof.',
  },
  {
    index: '05.',
    title: 'Pilgrimage Specialists',
    description: 'Deep knowledge of Kerala, South Indian, 108 Shivalaya, and Char Dham rituals.',
  },
  {
    index: '06.',
    title: 'Travel with Confidence',
    description: '24/7 Kochi desk oversight so elders and families feel cared for throughout.',
  },
];

export type DestinationCategory =
  | 'all'
  | 'kerala'
  | 'south-india'
  | 'sacred-india'
  | 'pan-india'
  | 'global';

export interface DestinationCircuit {
  id: string;
  category: Exclude<DestinationCategory, 'all'>;
  categoryLabel: string;
  regionTag: string;
  title: string;
  subtitle: string;
  highlights: string[];
  careNote: string;
  enquiryType: string;
  image: string;
  featuredBadge?: string;
  motif: 'wave' | 'mountain' | 'temple' | 'lotus' | 'compass' | 'globe';
}

export const DESTINATION_CATEGORIES: { id: DestinationCategory; label: string }[] = [
  { id: 'all', label: 'All Circuits' },
  { id: 'kerala', label: 'Discover Kerala' },
  { id: 'south-india', label: 'South India' },
  { id: 'sacred-india', label: 'Sacred India & 108 Shivalaya' },
  { id: 'pan-india', label: 'Pan-India' },
  { id: 'global', label: 'Global Horizons' },
];

export const DESTINATIONS: DestinationCircuit[] = [
  // Discover Kerala
  {
    id: 'kerala-backwaters',
    category: 'kerala',
    categoryLabel: 'Discover Kerala',
    regionTag: 'Alleppey · Kumarakom · Ashtamudi · Kochi',
    title: 'Signature Backwater Voyages',
    subtitle:
      'Private kettuvallam houseboat experiences gliding past coconut groves, village canals, and tranquil lakes.',
    highlights: [
      'Alleppey & Kumarakom overnight luxury houseboats',
      'Ashtamudi tranquil lake retreats & sunset cruises',
      'Kochi harbor & backwater village canoe excursions',
      'Freshly prepared Kerala homestyle onboard dining',
    ],
    careNote:
      'Low-step boarding assistance and upper/lower deck seating options arranged for senior travelers and young children.',
    enquiryType: 'Kerala Holidays',
    image: IMAGES.backwaters,
    featuredBadge: 'Signature Experience',
    motif: 'wave',
  },
  {
    id: 'kerala-munnar',
    category: 'kerala',
    categoryLabel: 'Discover Kerala',
    regionTag: 'Western Ghats · Idukki',
    title: 'Munnar Tea Highlands',
    subtitle:
      'Mist-draped emerald tea plantations, Nilgiri tahr sanctuaries, and tranquil mountain reservoirs.',
    highlights: [
      'Tea Museum & Heritage Plantation Guided Walks',
      'Eravikulam National Park & Anamudi viewpoints',
      'Mattupetty Dam & Echo Point scenic drives',
      'Optional glamping & bubble resort stays',
    ],
    careNote:
      'Gradual uphill pacing with warm rest stops and experienced mountain-certified chauffeurs.',
    enquiryType: 'Kerala Holidays',
    image: IMAGES.munnar,
    motif: 'mountain',
  },
  {
    id: 'kerala-kochi',
    category: 'kerala',
    categoryLabel: 'Discover Kerala',
    regionTag: 'Ernakulam · Harbour Heritage',
    title: 'Kochi — Queen of the Arabian Sea',
    subtitle:
      'Centuries of maritime spice trade, Portuguese architecture, and waterfront evening strolls.',
    highlights: [
      'Fort Kochi Promenade & Iconic Chinese Fishing Nets',
      'Mattancherry Dutch Palace & Mural Galleries',
      'Paradesi Jewish Synagogue & Jew Town Antique Lanes',
      'Evening Kathakali classical dance performance',
    ],
    careNote:
      'Short walking stretches paired with drop-off vehicle proximity to heritage landmarks.',
    enquiryType: 'Kerala Holidays',
    image: IMAGES.ayurveda,
    motif: 'compass',
  },
  {
    id: 'kerala-wayanad',
    category: 'kerala',
    categoryLabel: 'Discover Kerala',
    regionTag: 'Northern Malabar Highlands',
    title: 'Wayanad Rainforests & Caves',
    subtitle:
      'Ancient Neolithic rock carvings, India’s largest earthen dam, and cascading forest waterfalls.',
    highlights: [
      'Edakkal Prehistoric Caves expedition',
      'Banasura Sagar Dam island vistas',
      'Soochipara Waterfalls & misty valley lookouts',
      'Coffee & pepper estate plantation stays',
    ],
    careNote:
      'Customized sightseeing choosing accessible viewpoints for elders while active members explore cave trails.',
    enquiryType: 'Kerala Holidays',
    image: IMAGES.forestWildlife,
    motif: 'mountain',
  },
  {
    id: 'kerala-alleppey',
    category: 'kerala',
    categoryLabel: 'Discover Kerala',
    regionTag: 'Kuttanad · Coastal Lagoons',
    title: 'Alleppey & Marari Coast',
    subtitle:
      'Overnight backwater houseboats paired with quiet golden beaches and fishing village mornings.',
    highlights: [
      'Overnight Private AC Houseboat Cruise',
      'Vembanad Lake sunrise & birdwatching',
      'Marari Beach heritage coastal cottages',
      'Coir village & Kuttanad paddy field views',
    ],
    careNote:
      'Verified hygienic houseboats with life jackets, calm anchoring zones, and dietary meal customization.',
    enquiryType: 'Kerala Holidays',
    image: IMAGES.backwaters,
    motif: 'wave',
  },
  {
    id: 'kerala-thekkady',
    category: 'kerala',
    categoryLabel: 'Discover Kerala',
    regionTag: 'Periyar Tiger Reserve · Cardamom Hills',
    title: 'Thekkady Wildlife & Spices',
    subtitle:
      'Scenic Periyar lake boat safaris amidst elephant herds and aromatic spice gardens.',
    highlights: [
      'Periyar Lake Boat Safari wildlife spotting',
      'Guided Cardamom & Black Pepper Spice Plantation Walk',
      'Elephant Junction ethical experience',
      'Traditional Kalaripayattu martial arts showcase',
    ],
    careNote:
      'Pre-booked boat tickets and shaded resting gazebos during spice walks.',
    enquiryType: 'Kerala Holidays',
    image: IMAGES.forestWildlife,
    motif: 'compass',
  },
  {
    id: 'kerala-vagamon',
    category: 'kerala',
    categoryLabel: 'Discover Kerala',
    regionTag: 'High Range Meadows · Kottayam-Idukki',
    title: 'Vagamon Pine Valleys',
    subtitle:
      'Unspoilt rolling green meadows, tall pine forests, and tranquil hilltop spiritual retreats.',
    highlights: [
      'Vagamon Pine Forest shaded nature trails',
      'Kurisumala Ashram serene hill monastery',
      'Vagamon Meadows & Marmala valley views',
      'Meadow-view private pool resort stays',
    ],
    careNote:
      'Peaceful offbeat retreat ideal for unhurried family bonding away from heavy tourist crowds.',
    enquiryType: 'Kerala Holidays',
    image: IMAGES.munnar,
    motif: 'mountain',
  },
  {
    id: 'kerala-kovalam',
    category: 'kerala',
    categoryLabel: 'Discover Kerala',
    regionTag: 'Southern Arabian Sea Coast',
    title: 'Kovalam Crescent Beaches',
    subtitle:
      'Iconic red-and-white striped lighthouse shores, calm crescent coves, and coastal Ayurveda.',
    highlights: [
      'Lighthouse Beach promenade & panoramic view',
      'Hawa (Eve’s) Beach evening breeze',
      'Samudra Beach serene coastal retreat',
      'Beachfront heritage bungalows & Ayurveda spas',
    ],
    careNote:
      'Easy access to Thiruvananthapuram Padmanabhaswamy Temple and airport within 30 minutes.',
    enquiryType: 'Kerala Holidays',
    image: IMAGES.keralaBeach,
    motif: 'wave',
  },

  // South India Tours
  {
    id: 'south-tamil-nadu',
    category: 'south-india',
    categoryLabel: 'South India Tours',
    regionTag: 'Tamil Nadu · Southern Horizons',
    title: 'Tamil Nadu Heritage & Nilgiris',
    subtitle:
      'Grand Dravidian temple cities, ocean-tip sunrises, and the nostalgic Nilgiri Mountain Railway.',
    highlights: [
      'Madurai Meenakshi & Rameswaram Island Bridge',
      'Kanyakumari Triveni Sangam sunrise & sunset',
      'Ooty vintage UNESCO toy train ride & botanical gardens',
      'Kodaikanal misty lake & Thanjavur Chola heritage',
    ],
    careNote:
      'Confirmed toy train seat reservations and comfortable AC sedans between temple and hill circuits.',
    enquiryType: 'South India',
    image: IMAGES.temple,
    motif: 'temple',
  },
  {
    id: 'south-karnataka',
    category: 'south-india',
    categoryLabel: 'South India Tours',
    regionTag: 'Karnataka · Palaces & Coffee Hills',
    title: 'Karnataka Royal & Coastal Trail',
    subtitle:
      'From Mysuru’s illuminated palaces and Coorg coffee estates to Hampi’s Vijayanagara stone wonders.',
    highlights: [
      'Mysuru Palace & Chamundi Hills',
      'Coorg misty coffee plantations & Abbey Falls',
      'Bengaluru gardens & Udupi Sri Krishna coastal cuisine',
      'Hampi UNESCO boulder ruins & Tungabhadra coracles',
    ],
    careNote:
      'Well-paced intercity driving segments with curated heritage hotels and pure vegetarian stops.',
    enquiryType: 'South India',
    image: IMAGES.royalHeritage,
    motif: 'compass',
  },
  {
    id: 'south-andhra',
    category: 'south-india',
    categoryLabel: 'South India Tours',
    regionTag: 'Andhra Pradesh · Hills & Coast',
    title: 'Tirupati & Eastern Ghats',
    subtitle:
      'Sacred Tirumala hills combined with the scenic Araku Valley and coastal Visakhapatnam.',
    highlights: [
      'Tirupati & Tirumala Sri Venkateswara Darshan coordination',
      'Sri Padmavathi Ammavari Temple, Tiruchanur',
      'Visakhapatnam coastal drives & Kailasagiri',
      'Seamless rail/flight + chauffeur transfers',
    ],
    careNote:
      'Dedicated assistance for Tirumala darshan slots and senior-citizen priority entry guidance.',
    enquiryType: 'South India',
    image: IMAGES.temple,
    motif: 'temple',
  },

  // Sacred India & 108 Shivalaya
  {
    id: 'sacred-108-shivalaya',
    category: 'sacred-india',
    categoryLabel: 'Sacred India',
    regionTag: 'Kerala · Kanyakumari · Gokarna',
    title: 'Special Feature: 108 Shivalaya Journey',
    subtitle:
      'Deeply reverent personalized pilgrimages across ancient Mahadeva temples with Vedic rituals & AC transit.',
    highlights: [
      'Vadakkunnathan (Thrissur), Vaikom & Ettumanoor Mahadeva Temples',
      'Kottiyoor Mahadeva & Thiruvanchikulam Mahadeva Temples',
      'Sthanumalayan Temple (Suchindram, Kanyakumari)',
      'Mahabaleshwar Temple (Gokarna) with Vedic pooja support',
    ],
    careNote:
      'Designed specifically for senior devotees: Nalambalam darshan pacing, priest coordination for Abhishekams, and Sattvic dining.',
    enquiryType: 'Pilgrimage / 108 Shivalaya',
    image: IMAGES.temple,
    featuredBadge: 'Signature Pilgrimage',
    motif: 'lotus',
  },
  {
    id: 'sacred-kerala-temples',
    category: 'sacred-india',
    categoryLabel: 'Sacred India',
    regionTag: 'Kerala Kshetra Circuits',
    title: 'Kerala Temple Tours',
    subtitle:
      'Sacred Kerala sanctums honoring traditional dress codes, Nirmalya darshan hours, and serene temple rhythms.',
    highlights: [
      'Guruvayur Sri Krishna Temple & Mammiyoor',
      'Sree Padmanabhaswamy Temple, Thiruvananthapuram',
      'Chottanikkara Bhagavathy & Vadakkunnathan Temple',
      'Ambalapuzha, Mannarsala & Kadampuzha custom add-ons',
    ],
    careNote:
      'Early-morning hotel wakeups and driver drop-offs right at authorized temple perimeter gates.',
    enquiryType: 'Pilgrimage / 108 Shivalaya',
    image: IMAGES.ayurveda,
    motif: 'lotus',
  },
  {
    id: 'sacred-jyotirlinga',
    category: 'sacred-india',
    categoryLabel: 'Sacred India',
    regionTag: 'Pan-India Dwadasa Jyotirlinga',
    title: 'Jyotirlinga Yatra',
    subtitle:
      'Structured multi-region yatras to India’s revered Jyotirlingas with Sahasralinga & Abhishekam coordination.',
    highlights: [
      'Rameswaram Ramanathaswamy & Somnath Jyotirlinga',
      'Mahakaleshwar (Ujjain Bhasma Aarti guidance) & Omkareshwar',
      'Kashi Vishwanath Dham (Varanasi)',
      'Custom 3-shrine, 5-shrine, or full 12-Jyotirlinga sequences',
    ],
    careNote:
      'Synchronized flight/train ticketing and wheelchair-accessible hotel proximity near temple corridors.',
    enquiryType: 'Pilgrimage / 108 Shivalaya',
    image: IMAGES.kashiGanga,
    motif: 'temple',
  },
  {
    id: 'sacred-south-temples',
    category: 'sacred-india',
    categoryLabel: 'Sacred India',
    regionTag: 'Tamil Nadu Divya Desams & Chola Shrines',
    title: 'South Indian Temple Tours',
    subtitle:
      'Monumental temple architecture and ancient sacred bathing traditions across Tamil Nadu.',
    highlights: [
      'Meenakshi Amman Temple, Madurai',
      'Brihadeeswarar Great Living Chola Temple, Thanjavur',
      'Ramanathaswamy Temple, Rameswaram (22 Theertham bathing assistance)',
      'Sri Ranganathaswamy Temple, Srirangam',
    ],
    careNote:
      'Local temple guides arranged for 22 Theertham rituals with dry-change rooms booked close to the shrine.',
    enquiryType: 'Pilgrimage / 108 Shivalaya',
    image: IMAGES.temple,
    motif: 'temple',
  },
  {
    id: 'sacred-north-pilgrimage',
    category: 'sacred-india',
    categoryLabel: 'Sacred India',
    regionTag: 'Uttarakhand · Uttar Pradesh · Haryana',
    title: 'North Indian Pilgrimage',
    subtitle:
      'Sacred Ganga evenings, Braj Bhumi devotion, and ancient Gita heritage circuits.',
    highlights: [
      'Haridwar Ganga Aarti at Har Ki Pauri & Rishikesh Ashrams',
      'Mathura Sri Krishna Janmabhoomi',
      'Vrindavan Banke Bihari & Prem Mandir',
      'Kurukshetra Brahma Sarovar & Jyotisar',
    ],
    careNote:
      'Strict pure-vegetarian / Sattvic meal curation and clean heritage stays along riverbanks.',
    enquiryType: 'Pilgrimage / 108 Shivalaya',
    image: IMAGES.kashiGanga,
    motif: 'lotus',
  },
  {
    id: 'sacred-char-dham',
    category: 'sacred-india',
    categoryLabel: 'Sacred India',
    regionTag: 'Garhwal Himalayas · Uttarakhand',
    title: 'Char Dham Himalayan Journeys',
    subtitle:
      'Complete Himalayan spiritual expedition with altitude acclimatization, helicopter & pony coordination.',
    highlights: [
      'Yamunotri & Gangotri river-source shrines',
      'Kedarnath Jyotirlinga (helicopter / palki / pony planning)',
      'Badrinath Dham & Mana Village',
      'Medical check readiness & oxygen-equipped transit planning',
    ],
    careNote:
      'Conservative daily drive hours, warm hospitality lodges, and priority helicopter slot advisory.',
    enquiryType: 'Pilgrimage / 108 Shivalaya',
    image: IMAGES.himalayas,
    featuredBadge: 'Helicopter & Medical Support',
    motif: 'mountain',
  },
  {
    id: 'sacred-sabarimala',
    category: 'sacred-india',
    categoryLabel: 'Sacred India',
    regionTag: 'Pathanamthitta · Periyar Reserve',
    title: 'Sabarimala Pilgrimage',
    subtitle:
      'Dedicated Ayyappa pilgrimage logistics from Kochi arrival to Pamba and Nilakkal transit.',
    highlights: [
      'Virtual Q-Pass slot registration assistance',
      'Sanitized AC transit to Nilakkal & Pamba base',
      'Traditional Irumudikettu preparation arrangements',
      'Optional Erumely, Pandalam & Kulathupuzha circuits',
    ],
    careNote:
      'Punctual 24-hour Kochi dispatch team tracking group returns from Pamba.',
    enquiryType: 'Pilgrimage / 108 Shivalaya',
    image: IMAGES.forestWildlife,
    motif: 'lotus',
  },
  {
    id: 'sacred-kashi-ayodhya',
    category: 'sacred-india',
    categoryLabel: 'Sacred India',
    regionTag: 'Varanasi · Ayodhya · Prayagraj',
    title: 'Kashi & Ayodhya Spiritual Trail',
    subtitle:
      'Dawn boats on the Ganga, newly consecrated Ayodhya Dham, and Triveni Sangam prayers.',
    highlights: [
      'Kashi Vishwanath Dham Corridor & Sugam Darshan guidance',
      'Subah-e-Banaras private sunrise boat ride',
      'Sri Ram Janmabhoomi Mandir in Ayodhya',
      'Optional Prayagraj Triveni Sangam & Sarnath visit',
    ],
    careNote:
      'E-rickshaw / battery cart last-mile coordination near Kashi and Ayodhya zones for senior comfort.',
    enquiryType: 'Pilgrimage / 108 Shivalaya',
    image: IMAGES.kashiGanga,
    motif: 'temple',
  },

  // Pan-India Circuits
  {
    id: 'pan-north',
    category: 'pan-india',
    categoryLabel: 'Pan-India Circuits',
    regionTag: 'Golden Triangle & Ganga Belt',
    title: 'North India Heritage & Faith',
    subtitle:
      'Iconic monuments and timeless river cities woven into seamless chauffeur and rail itineraries.',
    highlights: [
      'Delhi Old & New heritage landmarks',
      'Agra Taj Mahal sunrise & Fatehpur Sikri',
      'Varanasi & Ayodhya spiritual heartland',
      'Haridwar & Rishikesh Himalayan foothills',
    ],
    careNote:
      'Trusted partner chauffeurs and vetted 4/5-star hotels with vegetarian dining options.',
    enquiryType: 'Pan-India',
    image: IMAGES.royalHeritage,
    motif: 'compass',
  },
  {
    id: 'pan-west',
    category: 'pan-india',
    categoryLabel: 'Pan-India Circuits',
    regionTag: 'Rajasthan · Gujarat · Maharashtra · Goa',
    title: 'West India Royal & Coastal',
    subtitle:
      'Palatial desert forts, Rann & Somnath heritage, vibrant Mumbai, and laid-back Goan shores.',
    highlights: [
      'Rajasthan: Jaipur, Udaipur, Jodhpur & Jaisalmer',
      'Gujarat: Somnath, Dwarka, Gir & Statue of Unity',
      'Mumbai coastal heritage & Elephanta',
      'Goa heritage churches & quiet South Goa beaches',
    ],
    careNote:
      'Balanced driving distances with heritage haveli stays and family-friendly leisure days.',
    enquiryType: 'Pan-India',
    image: IMAGES.royalHeritage,
    motif: 'compass',
  },
  {
    id: 'pan-central',
    category: 'pan-india',
    categoryLabel: 'Pan-India Circuits',
    regionTag: 'Heart of Incredible India',
    title: 'Central India Temples & Wildlife',
    subtitle:
      'UNESCO sculptural marvels, sacred Shipra ghats, and renowned tiger reserves of Madhya Pradesh.',
    highlights: [
      'Ujjain Mahakaleshwar & Omkareshwar sacred river',
      'Khajuraho UNESCO Western Group of Temples',
      'Bhopal, Sanchi Stupa & Pachmarhi hills',
      'Optional Kanha or Bandhavgarh safari extensions',
    ],
    careNote:
      'Seamless rail and private car connections curated out of our Kochi desk.',
    enquiryType: 'Pan-India',
    image: IMAGES.temple,
    motif: 'temple',
  },
  {
    id: 'pan-south',
    category: 'pan-india',
    categoryLabel: 'Pan-India Circuits',
    regionTag: 'Five Southern States',
    title: 'Grand South India Odyssey',
    subtitle:
      'Comprehensive southern journeys bridging Kerala, Tamil Nadu, Karnataka, Andhra Pradesh, and Telangana.',
    highlights: [
      'Kerala backwaters & Munnar misty hills',
      'Tamil Nadu temple architecture & Nilgiri hills',
      'Karnataka palaces, Coorg & Hampi',
      'Andhra Pradesh & Telangana (Hyderabad heritage & Ramoji)',
    ],
    careNote:
      'Single-point Kochi coordination throughout multi-state border crossings.',
    enquiryType: 'Pan-India',
    image: IMAGES.backwaters,
    motif: 'compass',
  },

  // Global Horizons
  {
    id: 'global-bali',
    category: 'global',
    categoryLabel: 'Global Horizons',
    regionTag: 'Indonesia · Island of the Gods',
    title: 'Bali Cultural & Cliffside Retreat',
    subtitle:
      'Terraced Ubud rice paddies, ancient sea temples, and serene Indian Ocean sunsets.',
    highlights: [
      'Ubud royal palaces, sacred water temples & swing valleys',
      'Uluwatu cliff sunset & Kecak fire dance',
      'Nusa Dua calm beaches & family villa stays',
      'Customizable for honeymoons, families & wellness groups',
    ],
    careNote:
      'Private English-speaking driver-guides and Indian/vegetarian restaurant choices pre-mapped.',
    enquiryType: 'International',
    image: IMAGES.global,
    featuredBadge: 'Family & Honeymoon Favorite',
    motif: 'globe',
  },
  {
    id: 'global-dubai',
    category: 'global',
    categoryLabel: 'Global Horizons',
    regionTag: 'United Arab Emirates',
    title: 'Dubai Skyline & Desert Horizons',
    subtitle:
      'Architectural wonders, gentle evening desert safaris, and effortless multi-generation family fun.',
    highlights: [
      'Burj Khalifa At The Top & Dubai Marina dhow dinner',
      'Museum of the Future & Old Dubai Creek souks',
      'Abu Dhabi BAPS Hindu Mandir & Sheikh Zayed Mosque',
      'Visa processing, airport meet-and-greet & private transfers',
    ],
    careNote:
      'Direct Kochi-to-Dubai flight coordination and senior-friendly private vehicle desert dinners.',
    enquiryType: 'International',
    image: IMAGES.dubaiSkyline,
    motif: 'globe',
  },
  {
    id: 'global-london',
    category: 'global',
    categoryLabel: 'Global Horizons',
    regionTag: 'United Kingdom',
    title: 'London & British Heritage',
    subtitle:
      'Historic royal palaces, Thames cruises, West End evenings, and curated countryside excursions.',
    highlights: [
      'Westminster, Buckingham Palace & Tower of London',
      'Windsor Castle, Stonehenge & Oxford day trips',
      'Scottish Highlands or Lake District extensions',
      'Central hotel stays near accessible transit & Indian dining',
    ],
    careNote:
      'Custom itineraries for family reunions, corporate retreats, and golden-anniversary milestones.',
    enquiryType: 'International',
    image: IMAGES.londonThames,
    motif: 'globe',
  },
  {
    id: 'global-singapore',
    category: 'global',
    categoryLabel: 'Global Horizons',
    regionTag: 'Garden City · Southeast Asia',
    title: 'Singapore Family & Garden Escape',
    subtitle:
      'Clean, wheelchair-friendly urban gardens, Sentosa Island wonders, and seamless family logistics.',
    highlights: [
      'Gardens by the Bay Cloud Forest & Marina Bay Sands',
      'Sentosa Island, Universal Studios & S.E.A. Aquarium',
      'Night Safari & Little India heritage walk',
      'Optional luxury cruise departures from Marina Bay',
    ],
    careNote:
      'Ideal first international trip for grandparents and grandchildren together.',
    enquiryType: 'International',
    image: IMAGES.dubaiSkyline,
    motif: 'globe',
  },
  {
    id: 'global-malaysia',
    category: 'global',
    categoryLabel: 'Global Horizons',
    regionTag: 'Kuala Lumpur · Genting · Langkawi',
    title: 'Malaysia Highlands & Islands',
    subtitle:
      'Iconic Petronas Twin Towers, Batu Caves, cool Genting Highlands, and Langkawi island beaches.',
    highlights: [
      'Kuala Lumpur City Tour & Batu Caves Murugan Temple',
      'Genting Highlands cable car & cool mountain resort',
      'Langkawi SkyCab & island mangrove boat tours',
      'Abundant South & North Indian vegetarian cuisine',
    ],
    careNote:
      'Easily combined with Singapore on a single seamless 7-to-9 day family circuit.',
    enquiryType: 'International',
    image: IMAGES.forestWildlife,
    motif: 'globe',
  },
  {
    id: 'global-thailand',
    category: 'global',
    categoryLabel: 'Global Horizons',
    regionTag: 'Bangkok · Phuket · Krabi',
    title: 'Thailand Temples & Turquoise Bays',
    subtitle:
      'Gilded Bangkok river temples, Phuket coastal resorts, and calm Phi Phi island cruises.',
    highlights: [
      'Bangkok Grand Palace, Wat Arun & Chao Phraya cruise',
      'Phuket coastal viewpoints & cultural shows',
      'Krabi limestone islands & Andaman sunset sails',
      'Tailored for family holidays, honeymoons & corporate offsites',
    ],
    careNote:
      'Private speedboat options and vetted family resorts away from noisy nightlife zones.',
    enquiryType: 'International',
    image: IMAGES.global,
    motif: 'globe',
  },
];

export interface TravelWay {
  index: string;
  title: string;
  tagline: string;
  points: string[];
}

export const TRAVEL_YOUR_WAY: TravelWay[] = [
  {
    index: '01.',
    title: 'Family Holidays',
    tagline: 'Child & senior-friendly pacing',
    points: [
      'Ground-floor or elevator-equipped heritage stays on request',
      'Flexible sightseeing hours respecting children’s rest & meals',
      'Spacious AC Innova Crysta & clean rest-stop planning',
    ],
  },
  {
    index: '02.',
    title: 'Group Journeys',
    tagline: 'Tourist coaches & coordinated check-ins',
    points: [
      'Luxury push-back coaches and Tempo Travellers for 12–45 guests',
      'Pre-assigned rooming lists for swift hotel check-ins',
      'Dedicated tour coordinator for family reunions & corporate teams',
    ],
  },
  {
    index: '03.',
    title: 'Spiritual Journeys',
    tagline: 'Special Darshan & Sattvic dining',
    points: [
      'Verified temple opening timings, dress codes & pooja guidance',
      'Strict pure-vegetarian and Sattvic food arrangements',
      'Wheelchair, palki, helicopter & Virtual Q-Pass support',
    ],
  },
];

export const JOURNEY_STEPS: Pillar[] = [
  {
    index: '01.',
    title: 'Tell Us Your Plan',
    description:
      'Share your preferred dates, destinations, family members, and any elder or dietary needs via form or WhatsApp.',
  },
  {
    index: '02.',
    title: 'We Plan Your Journey',
    description:
      'Our Kochi travel specialists craft a clear, fatigue-free itinerary with vehicle, hotel, and darshan options.',
  },
  {
    index: '03.',
    title: 'Confirm Your Trip',
    description:
      'Review transparent pricing, lock in your chauffeur, rooms, rail/flight tickets, and special passes seamlessly.',
  },
  {
    index: '04.',
    title: 'Travel & Enjoy',
    description:
      'Set off with peace of mind while our Kochi support desk coordinates with your chauffeur round the clock.',
  },
];

export const CONTACT_INFO = {
  whatsappDisplay: '+91 81368 90767',
  whatsappHref: 'https://wa.me/918136890767',
  email: 'saramtrails@zohomail.in',
  emailHref: 'mailto:saramtrails@zohomail.in',
  instagramHandle: '@saramtrails',
  instagramHref:
    'https://www.instagram.com/saramtrails?utm_source=qr&evlk=NmJoOWF6cnVwdWQ2',
  facebookName: 'Saram Trails',
  facebookHref: 'https://www.facebook.com/share/1RwRsygR7T/',
  xHandle: '@SaramTrails',
  xHref: 'https://x.com/SaramTrails',
  officeLocation: 'Kochi, Kerala, India',
};
