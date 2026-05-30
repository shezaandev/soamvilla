import { SpaceCard, AmenityItem, TrustItem, DistanceChip, HouseRule } from "./types";

// High-resolution handpicked premium local images
export const VILLA_IMAGES = {
  // Terrace dining at dusk (fairy lights, pergola, warm glowing dinner setup)
  terraceDusk: "/images/terrace-dusk.jpg",
  
  // Living room interior (warm cane furniture, sage green kitchen cabinets, tropical plants)
  livingRoom: "/images/living-room.jpg",
  
  // Bedroom 1 (tropical wallpaper mural feel, wood ceiling, golden rays)
  bedroomTropical: "/images/bedroom-tropical.jpg",
  
  // Bedroom 2 (teal/luxury boutique headboard details, crisp white sheets)
  bedroomTeal: "/images/bedroom-teal.jpg",
  
  // Plunge pool connected directly to living room with premium stone tiling
  plungePool: "/images/plunge-pool.jpg",
  
  // Jacuzzi / freestanding bathtub ground floor
  jacuzziBath: "/images/jacuzzi-bath.jpg",
  
  // Dramatic landscape of misty mountains representing Lonavala at golden hour
  lonavalaHills: "/images/lonavala-hills.jpg",
  
  // Extra detailed view of the outdoor table setup
  terraceTableDetail: "/images/terrace-table.jpg"
};

export const TRUST_BAR_ITEMS: TrustItem[] = [
  {
    number: "3",
    label: "BEDROOMS",
    sub: "King beds + theatre room"
  },
  {
    number: "5.0★",
    label: "MAKEMYTRIP",
    sub: "Rated excellent"
  },
  {
    number: "10",
    label: "MINUTES",
    sub: "From City Centre"
  },
  {
    number: "2",
    label: "CARS",
    sub: "Free onsite parking"
  }
];

export const SPACE_CARDS: SpaceCard[] = [
  {
    id: "space-theatre",
    name: "Theatre Bedroom",
    photoUrl: "/images/theatre-bedroom.jpg",
    badge: "GROUND FLOOR",
    detail: "Acoustic cinema · Sofa cum bed · Netflix",
    description: "The ultimate cozy movie retreat. Fully acoustic treated with a professional scale projector display, deep couch loungers, and surround sound."
  },
  {
    id: "space-bedroom-one",
    name: "Bedroom One",
    photoUrl: VILLA_IMAGES.bedroomTropical,
    badge: "UPPER FLOOR",
    detail: "King bed · Attached balcony · En-suite bath",
    description: "A gorgeous tropical sanctuary framing warm Lonavala light, complete with elegant Balinese mural wallpaper, customized local wood furniture, and a sun-soaked balcony."
  },
  {
    id: "space-bedroom-two",
    name: "Bedroom Two",
    photoUrl: VILLA_IMAGES.bedroomTeal,
    badge: "UPPER FLOOR",
    detail: "King bed · Attached balcony · En-suite bath",
    description: "Serene teal accents meet luxury comfort. Featuring premium plush linens, an elegant private sit-out balcony, and high-contrast timber wood details."
  },
  {
    id: "space-rooftop",
    name: "Rooftop Terrace",
    photoUrl: VILLA_IMAGES.terraceDusk,
    badge: "ROOFTOP",
    detail: "Sunset views · Candlelit dining · Open sky",
    description: "Our signature space. A breathtaking wooden dining gazebo surrounded by beautiful fairy lights, overlooking rolling green hills at golden hour."
  },
  {
    id: "space-pool",
    name: "Plunge Pool",
    photoUrl: VILLA_IMAGES.plungePool,
    badge: "GROUND FLOOR",
    detail: "Connected to living room · Patio seating",
    description: "Take a refreshing dip. Connected directly to the living room via large slide glass doors, keeping the pool a center for lighthearted leisure."
  }
];

export const AMENITY_ITEMS: AmenityItem[] = [
  {
    id: 1,
    name: "Plunge Pool",
    description: "Connected directly to the living area with comfortable pool-side patio seating.",
    category: "luxury"
  },
  {
    id: 2,
    name: "Theatre Room",
    description: "Acoustic surround sound, massive HD projection, perfect for cinematic late nights.",
    category: "luxury"
  },
  {
    id: 3,
    name: "Jacuzzi Bathtub",
    description: "Ground floor private bathroom equipped with a luxury deep-soak bathtub.",
    category: "luxury"
  },
  {
    id: 4,
    name: "Rooftop Terrace",
    description: "Open-sky gazebo setup for candlelit dinners and beautiful evening stargazing.",
    category: "luxury"
  },
  {
    id: 5,
    name: "3 Bedrooms",
    description: "Plush King sized mattresses, upscale linens, with extra fold-away beds if needed.",
    category: "comfort"
  },
  {
    id: 6,
    name: "Balinese Decor",
    description: "Individually selected cane accents, warm tropical detailing, and sage-green cabinetry.",
    category: "comfort"
  },
  {
    id: 7,
    name: "Kitchenette",
    description: "Equipped for light breakfast prep, direct meal reheating, and beverage chilling.",
    category: "comfort"
  },
  {
    id: 8,
    name: "Free Onsite Parking",
    description: "Dedicated safe space on the premises for up to two luxury vehicles.",
    category: "comfort"
  },
  {
    id: 9,
    name: "Premium Streaming",
    description: "Complete Netflix, Prime Video, and Apple TV access in the custom theater room.",
    category: "comfort"
  },
  {
    id: 10,
    name: "Caretaker Included",
    description: "A polite, on-site caretaker ensures seamless assistance, housekeeping, and local coordination.",
    category: "service"
  },
  {
    id: 11,
    name: "Entire Private Villa",
    description: "No shared spaces or host presence — the entire estate is exclusively Yours to enjoy.",
    category: "luxury"
  },
  {
    id: 12,
    name: "Sunset Views",
    description: "Uninterrupted sweeping panoramas of Lonavala's misty hills from the rooftop terrace.",
    category: "location"
  },
  {
    id: 13,
    name: "3 Bathrooms",
    description: "Two en-suite upstairs bathrooms and one accessible guest bathroom on the ground level.",
    category: "comfort"
  },
  {
    id: 14,
    name: "City Centre Proximity",
    description: "Quiet residential pocket but located a short 10-minute drive from Lonavala market.",
    category: "location"
  }
];

export const GALLERY_PHOTOS = [
  {
    id: "g1",
    url: VILLA_IMAGES.terraceDusk,
    title: "Terrace Dining at Dusk",
    aspect: "aspect-video"
  },
  {
    id: "g2",
    url: VILLA_IMAGES.livingRoom,
    title: "Living Room Lounge",
    aspect: "aspect-square"
  },
  {
    id: "g3",
    url: VILLA_IMAGES.bedroomTropical,
    title: "Tropical Bedroom One",
    aspect: "aspect-[3/4]"
  },
  {
    id: "g4",
    url: VILLA_IMAGES.bedroomTeal,
    title: "Bespoke Bedroom Two",
    aspect: "aspect-square"
  },
  {
    id: "g5",
    url: VILLA_IMAGES.plungePool,
    title: "Chilled Plunge Pool",
    aspect: "aspect-[4/3]"
  },
  {
    id: "g6",
    url: VILLA_IMAGES.jacuzziBath,
    title: "Serene Bathroom Jacuzzi",
    aspect: "aspect-video"
  },
  {
    id: "g7",
    url: VILLA_IMAGES.terraceTableDetail,
    title: "Candlelit Dining Setup",
    aspect: "aspect-square"
  },
  {
    id: "g8",
    url: VILLA_IMAGES.lonavalaHills,
    title: "Lonavala Rolling Valley",
    aspect: "aspect-[4/5]"
  }
];

export const DISTANCE_CHIPS: DistanceChip[] = [
  {
    id: "d1",
    icon: "Car",
    label: "From Lonavala City Centre",
    value: "10 min drive"
  },
  {
    id: "d2",
    icon: "Train",
    label: "Railway Station",
    value: "12 min drive"
  },
  {
    id: "d3",
    icon: "MapPin",
    label: "From Mumbai (Expressway)",
    value: "~90 min"
  },
  {
    id: "d4",
    icon: "Compass",
    label: "From Pune City Hub",
    value: "~60 min"
  }
];

export const HOUSE_RULES: HouseRule[] = [
  {
    id: "hr1",
    title: "Check-in",
    detail: "From 2:00 PM onwards",
    type: "allowed"
  },
  {
    id: "hr2",
    title: "Check-out",
    detail: "By 12:00 PM (noon)",
    type: "allowed"
  },
  {
    id: "hr3",
    title: "Couples Welcome",
    detail: "Unmarried couples accepted warmly",
    type: "allowed"
  },
  {
    id: "hr4",
    title: "Local IDs Accepted",
    detail: "Aadhaar, Driving Licence, and Passport",
    type: "allowed"
  },
  {
    id: "hr5",
    title: "Free Parking",
    detail: "2 cars, secure, onsite and complimentary",
    type: "allowed"
  },
  {
    id: "hr6",
    title: "Private Villa",
    detail: "Entire property reserved exclusively for you",
    type: "allowed"
  },
  {
    id: "hr7",
    title: "No Pets",
    detail: "Animals are not permitted on the premises",
    type: "forbidden"
  },
  {
    id: "hr8",
    title: "No Full Cooking",
    detail: "Reheating only — no full heavy open flames",
    type: "forbidden"
  },
  {
    id: "hr9",
    title: "Age Requirement",
    detail: "Primary booking guest must be 18 years+",
    type: "info"
  },
  {
    id: "hr10",
    title: "Valid ID at Check-in",
    detail: "Mandatory physical ID card for all adult guests",
    type: "info"
  },
  {
    id: "hr11",
    title: "Caretaker On-site",
    detail: "Polite caretaker available for assistance",
    type: "info"
  },
  {
    id: "hr12",
    title: "Kitchen Use",
    detail: "Kitchenette for quick snacks & meal reheating",
    type: "info"
  }
];
