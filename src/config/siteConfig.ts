/**
 * JESH EV CHARGER — Master Editable Site Configuration
 * ----------------------------------------------------
 * Update charging capacities, indicative tariffs, project milestones,
 * business descriptions, facility statuses, location settings, and
 * contact details from this single source of truth.
 */

export type FacilityStatusLabel =
  | 'Under Construction'
  | 'Coming Soon'
  | 'Planned Expansion'
  | 'Planned Facility';

export interface ChargingPhaseConfig {
  id: string;
  phaseLabel: string;
  title: string;
  brandPartner: string;
  status: FacilityStatusLabel;
  targetDate: string;
  dateNote: string;
  totalCapacityKw: number;
  dispensers: number;
  chargingGuns: number;
  chargerBreakdown: string[];
  indicativeTariffInr: number;
  tariffNote: string;
  description: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    domain: string;
    positioning: string;
    developmentNotice: string;
  };
  images: {
    hero: string;
    evCharging: string;
    mydukurCafe: string;
    veeraiahHotel: string;
    swimmingPool: string;
    lawnAndLounge: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    highlights: Array<{
      label: string;
      value: string;
      detail: string;
    }>;
  };
  pillars: Array<{
    number: string;
    title: string;
    subtitle: string;
    description: string;
    targetSection: string;
  }>;
  charging: {
    sectionTitle: string;
    sectionSummary: string;
    accuracyDisclaimer: string;
    totals: {
      tataPowerKw: number;
      jeshOwnBrandKw: number;
      totalPlannedDcKw: number;
      totalChargingGuns: number;
      proposedTransformerKva: number;
    };
    phases: ChargingPhaseConfig[];
  };
  mydukurCafe: {
    name: string;
    status: FacilityStatusLabel;
    headline: string;
    description: string;
    features: Array<{
      title: string;
      detail: string;
    }>;
    sampleNote: string;
  };
  veeraiahHotel: {
    name: string;
    status: FacilityStatusLabel;
    tagline: string;
    headline: string;
    description: string;
    disclaimer: string;
    mealPeriods: string[];
    categories: {
      vegetarian: {
        title: string;
        subtitle: string;
        sampleOfferings: Array<{ name: string; note: string }>;
      };
      nonVegetarian: {
        title: string;
        subtitle: string;
        sampleOfferings: Array<{ name: string; note: string }>;
      };
    };
  };
  swimmingPool: {
    statusBanner: string;
    status: FacilityStatusLabel;
    headline: string;
    description: string;
    mainPool: {
      title: string;
      dimensions: string;
      type: string;
      detail: string;
    };
    kidsPool: {
      title: string;
      dimensions: string;
      type: string;
      detail: string;
    };
    amenities: string[];
  };
  facilities: {
    washrooms: {
      status: FacilityStatusLabel;
      title: string;
      description: string;
      features: Array<{ title: string; detail: string }>;
    };
    waitingLounge: {
      status: FacilityStatusLabel;
      headline: string;
      title: string;
      description: string;
      wifiNotice: string;
      features: Array<{ title: string; detail: string }>;
    };
    openLawn: {
      status: FacilityStatusLabel;
      headline: string;
      title: string;
      description: string;
      features: string[];
    };
  };
  about: {
    headline: string;
    story: string[];
    milestones: Array<{
      period: string;
      title: string;
      status: FacilityStatusLabel;
      detail: string;
    }>;
  };
  location: {
    venueName: string;
    addressLines: string[];
    highwayCorridor: string;
    /**
     * Used by Google Maps Places API (New) to center the interactive map
     * on the NH-40 Mydukur corridor without fabricating exact site coordinates.
     * Once exact site GPS coordinates are confirmed, set `configuredCoordinates`
     * below to `{ lat: ..., lng: ... }`.
     */
    mapSearchQuery: string;
    configuredCoordinates: { lat: number; lng: number } | null;
    coordinateNotice: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string | null;
    emailDisplay: string;
    emailHref: string | null;
    whatsappNumberE164: string | null; // e.g. '919876543210' once official number is active
    whatsappPrefillMessage: string;
    contactNotice: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'JESH EV CHARGER',
    tagline: 'CHARGE. REFRESH. RESTART.',
    domain: 'jeshev.in',
    positioning:
      'A modern highway destination on NH-40 for electric vehicle fast charging, authentic dining, family recreation, and restful travel breaks.',
    developmentNotice:
      'Project currently in planning and active Phase 1 construction. Hospitality and Phase 2 charging facilities are planned developments.',
  },
  images: {
    hero: '/src/assets/images/hero_ev_destination_1796807584028.jpg',
    evCharging: '/src/assets/images/ev_charging_canopy_1796807583887.jpg',
    mydukurCafe: '/src/assets/images/mydukur_cafe_interior_1796807584844.jpg',
    veeraiahHotel: '/src/assets/images/veeraiah_andhra_feast_1796807585222.jpg',
    swimmingPool: '/src/assets/images/resort_swimming_pool_1796807586496.jpg',
    lawnAndLounge: '/src/assets/images/highway_lawn_lounge_1796807587844.jpg',
  },
  hero: {
    kicker: 'NH-40 · Near Mydukur, Kadapa District · Under Development',
    headline: 'Your highway break. Reimagined.',
    subheadline:
      'Charge your EV. Enjoy delicious food. Take a refreshing swim. Relax and restart your journey.',
    highlights: [
      {
        label: 'Planned DC Capacity',
        value: '540 kW',
        detail: '8 charging guns across Phase 1 & Phase 2',
      },
      {
        label: 'Phase 1 Launch Target',
        value: '12 Jan 2027',
        detail: 'Tata Power EZ Charge · Under Construction',
      },
      {
        label: 'Dining Destinations',
        value: 'Cafe & Hotel',
        detail: 'Mydukur Cafe & Veeraiah Hotel · Coming Soon',
      },
      {
        label: 'Leisure & Refreshment',
        value: 'Pool & Lawn',
        detail: '25×70 ft main pool, kids pool & lounge · Planned',
      },
    ],
  },
  pillars: [
    {
      number: '01',
      title: 'Charge',
      subtitle: 'High-Power DC Fast Charging',
      description:
        'A 540 kW planned fast-charging hub backed by a proposed 630 kVA transformer—starting with 240 kW Tata Power EZ Charge in Phase 1 and expanding with 300 kW JESH EV chargers in Phase 2.',
      targetSection: '#ev-charging',
    },
    {
      number: '02',
      title: 'Dine',
      subtitle: 'Mydukur Cafe & Veeraiah Hotel',
      description:
        'From quick filter coffee, fresh juices, and cafe snacks to full traditional Andhra and Rayalaseema vegetarian and non-vegetarian family meals.',
      targetSection: '#mydukur-cafe',
    },
    {
      number: '03',
      title: 'Refresh',
      subtitle: 'Pool, Washrooms, Lounge & Lawn',
      description:
        'Outdoor swimming and kids pools, dedicated clean male and female washrooms, a quiet laptop-ready waiting lounge, and a landscaped open lawn.',
      targetSection: '#swimming-pool',
    },
  ],
  charging: {
    sectionTitle: 'High-Power Highway Charging Architecture',
    sectionSummary:
      'Engineered for long-distance electric cars, SUVs, and commercial fleets travelling the NH-40 corridor. Two coordinated phases bring 540 kW of total planned DC fast-charging power to Mydukur.',
    accuracyDisclaimer:
      'All tariffs shown are planned and indicative until officially confirmed prior to commissioning. Launch dates remain subject to project readiness and grid approvals. Live charger availability is not yet active.',
    totals: {
      tataPowerKw: 240,
      jeshOwnBrandKw: 300,
      totalPlannedDcKw: 540,
      totalChargingGuns: 8,
      proposedTransformerKva: 630,
    },
    phases: [
      {
        id: 'phase-1',
        phaseLabel: 'Phase 1',
        title: 'Tata Power EZ Charge',
        brandPartner: 'Tata Power EZ Charge',
        status: 'Under Construction',
        targetDate: '12 January 2027',
        dateNote: 'Expected launch target (subject to project readiness)',
        totalCapacityKw: 240,
        dispensers: 2,
        chargingGuns: 4,
        chargerBreakdown: ['240 kW DC Fast Charging Hub', '2 High-Power Dispensers', '4 Charging Guns'],
        indicativeTariffInr: 20,
        tariffNote: 'Indicative planned tariff until officially confirmed',
        description:
          'Active Phase 1 civil and electrical development in partnership with Tata Power EZ Charge, delivering rapid highway turnaround for four simultaneous EV bays.',
      },
      {
        id: 'phase-2',
        phaseLabel: 'Phase 2',
        title: 'JESH EV Own Brand',
        brandPartner: 'JESH EV CHARGER',
        status: 'Planned Expansion',
        targetDate: 'May 2027',
        dateNote: 'Planned development expansion (not yet operational)',
        totalCapacityKw: 300,
        dispensers: 2,
        chargingGuns: 4,
        chargerBreakdown: [
          '1 × 120 kW DC Fast Charger',
          '1 × 180 kW DC Fast Charger',
          '4 Charging Guns · 300 kW Total',
        ],
        indicativeTariffInr: 17,
        tariffNote: 'Indicative planned tariff until officially confirmed',
        description:
          'Dedicated Phase 2 JESH EV branded fast-charging expansion adding dual 120 kW and 180 kW DC units to serve growing highway EV adoption across Rayalaseema.',
      },
    ],
  },
  mydukurCafe: {
    name: 'Mydukur Cafe',
    status: 'Coming Soon',
    headline: 'Fresh brews, quick bites, and relaxed highway stops.',
    description:
      'Designed as a bright, contemporary cafe and fast-food pavilion where EV drivers and families can step out of the car, stretch their legs, and enjoy fresh refreshments while charging.',
    features: [
      {
        title: 'Tea & Coffee Bar',
        detail: 'Freshly brewed South Indian filter coffee, masala chai, and hot beverages prepared to order.',
      },
      {
        title: 'Fresh Juices & Cool Drinks',
        detail: 'Seasonal fresh fruit juices, cooling highway refreshers, and chilled beverages.',
      },
      {
        title: 'Fast Food & Snacks',
        detail: 'Quick-serve hot snacks, tiffins, and crisp cafe favourites suited for brief charging stops.',
      },
      {
        title: 'Family-Friendly Seating',
        detail: 'Clean indoor seating with natural light, comfortable tables, and calm highway views.',
      },
    ],
    sampleNote: 'Planned hospitality facility — final menu items and pricing will be published prior to opening.',
  },
  veeraiahHotel: {
    name: 'Veeraiah Hotel',
    status: 'Coming Soon',
    tagline: 'Authentic Taste. Highway Hospitality.',
    headline: 'Traditional Andhra & Rayalaseema family dining.',
    description:
      'A dedicated sit-down family restaurant bringing the warmth and depth of Rayalaseema and Andhra cuisine to NH-40 travellers—serving unhurried afternoon meals, evening dinners, and regional specialities.',
    disclaimer:
      'Planned restaurant development. Categories below represent sample planned offerings only; final menu selections and prices will be confirmed at launch.',
    mealPeriods: ['Lunch & Afternoon Meals', 'Evening Meals', 'Family Dining', 'Andhra-Style Specials'],
    categories: {
      vegetarian: {
        title: 'Vegetarian Meals',
        subtitle: 'Authentic Andhra & Rayalaseema vegetarian dining',
        sampleOfferings: [
          {
            name: 'Traditional Andhra Vegetarian Meals',
            note: 'Sample planned category — steamed rice, pappu, sambar, rasam, chutneys & curd',
          },
          {
            name: 'Rayalaseema Special Veg Curries',
            note: 'Sample planned category — seasonal regional preparations with traditional spice blends',
          },
          {
            name: 'Fresh Gongura & Pachadi Accompaniments',
            note: 'Sample planned category — classic Andhra pickled and freshly ground accompaniments',
          },
          {
            name: 'Wholesome Evening Vegetarian Dining',
            note: 'Sample planned category — family-friendly freshly cooked dinner selections',
          },
        ],
      },
      nonVegetarian: {
        title: 'Non-Vegetarian Meals',
        subtitle: 'Traditional Rayalaseema non-vegetarian specialities',
        sampleOfferings: [
          {
            name: 'Traditional Non-Vegetarian Meals',
            note: 'Sample planned category — hearty regional meals prepared with authentic Andhra spices',
          },
          {
            name: 'Rayalaseema-Style Special Dishes',
            note: 'Sample planned category — slow-cooked regional meat and poultry preparations',
          },
          {
            name: 'Aromatic Highway Biryani & Rice Specials',
            note: 'Sample planned category — freshly prepared lunch and evening family portions',
          },
          {
            name: 'Family Non-Veg Platter Dining',
            note: 'Sample planned category — dedicated kitchen preparation and comfortable group seating',
          },
        ],
      },
    },
  },
  swimmingPool: {
    statusBanner: 'Swimming Pool – Coming Soon / Planned Facility',
    status: 'Planned Facility',
    headline: 'A resort-grade pause along the national highway.',
    description:
      'Far beyond a conventional transit stop, JESH EV CHARGER is planned with a clean, hygienic outdoor swimming complex surrounded by poolside seating and calm landscaping for families and travellers.',
    mainPool: {
      title: 'Main Outdoor Swimming Pool',
      dimensions: '25 ft × 70 ft',
      type: 'Full-length outdoor leisure pool',
      detail: 'Generously proportioned swimming deck designed for refreshing highway breaks and relaxation.',
    },
    kidsPool: {
      title: 'Dedicated Kids Swimming Pool',
      dimensions: '25 ft × 15 ft',
      type: 'Separate shallow children’s zone',
      detail: 'Thoughtfully separated shallow area giving families peace of mind while children play safely.',
    },
    amenities: [
      'Family-friendly outdoor pool environment',
      'Separate children’s swimming zone',
      'Poolside loungers and shaded seating',
      'Clean, hygienic deck and changing access',
      'Planned architectural evening lighting',
    ],
  },
  facilities: {
    washrooms: {
      status: 'Planned Facility',
      title: 'Clean & Hygienic Washrooms',
      description:
        'High-standard restroom blocks engineered specifically for highway families and long-distance travellers, with intuitive access directly from the charging bays and dining areas.',
      features: [
        {
          title: 'Dedicated Male Washrooms',
          detail: 'Well-ventilated, spacious, and maintained to strict highway hospitality standards.',
        },
        {
          title: 'Dedicated Female Washrooms',
          detail: 'Private, well-lit, and family-friendly facilities designed for comfort and safety.',
        },
        {
          title: 'Handwashing & Refresh Stations',
          detail: 'Modern basins, clean water supply, and hygienic touchpoints throughout.',
        },
        {
          title: 'Convenient Highway Access',
          detail: 'Barrier-free pathways linking EV charging bays, cafe, and dining spaces.',
        },
      ],
    },
    waitingLounge: {
      status: 'Planned Facility',
      headline: 'Your time. Your space. Your comfort.',
      title: 'Waiting Lounge & Workspace',
      description:
        'A calm, climate-conscious indoor pavilion where EV owners can unwind in cushioned seating or catch up on calls and laptop work while their vehicle fast-charges outside.',
      wifiNotice: 'Wi-Fi connectivity is planned and will be confirmed prior to facility opening.',
      features: [
        {
          title: 'EV Customer Relaxation Zone',
          detail: 'Quiet, comfortable seating oriented towards the charging bays and open greenery.',
        },
        {
          title: 'Laptop-Ready Work Desks',
          detail: 'Dedicated work tables with convenient power points for remote professionals.',
        },
        {
          title: 'Planned Wi-Fi Facility',
          detail: 'High-speed traveller Wi-Fi (planned facility, subject to final confirmation).',
        },
        {
          title: 'Peaceful Acoustic Setting',
          detail: 'A restorative break away from highway noise for solo drivers and families.',
        },
      ],
    },
    openLawn: {
      status: 'Planned Facility',
      headline: 'Pause the journey. Enjoy the moment.',
      title: 'Open Lawn & Refreshment Area',
      description:
        'An expansive, manicured green outdoor space designed for families, children, and EV travellers to breathe fresh air, enjoy evening landscape lighting, and unwind between legs of their drive.',
      features: [
        'Open landscaped green lawn',
        'Shaded outdoor seating clusters',
        'Family-friendly fresh-air environment',
        'Warm architectural landscape lighting',
      ],
    },
  },
  about: {
    headline: 'Reimagining highway hospitality along NH-40.',
    story: [
      'Electric mobility is transforming intercity travel across Andhra Pradesh and Rayalaseema. Yet fast charging alone is only half the journey—travellers deserve clean washrooms, authentic meals, safe spaces for children, and a calm place to recharge themselves.',
      'JESH EV CHARGER is being developed near Mydukur on NH-40 as a unified highway lifestyle destination: combining 540 kW of planned DC fast-charging infrastructure with Mydukur Cafe, Veeraiah Hotel, a planned outdoor swimming complex, workspace lounge, and landscaped open lawn.',
    ],
    milestones: [
      {
        period: 'Now',
        title: 'Phase 1 Site & Charging Construction',
        status: 'Under Construction',
        detail: 'Active civil, electrical, and 240 kW Tata Power EZ Charge hub installation.',
      },
      {
        period: '12 Jan 2027',
        title: 'Phase 1 Target Launch',
        status: 'Coming Soon',
        detail: 'Targeted start of 240 kW DC fast charging (2 dispensers, 4 guns), subject to project readiness.',
      },
      {
        period: 'May 2027',
        title: 'Phase 2 JESH EV Expansion',
        status: 'Planned Expansion',
        detail: 'Planned addition of 120 kW + 180 kW JESH EV branded DC fast chargers (300 kW, 4 guns).',
      },
      {
        period: 'Destination Rollout',
        title: 'Dining, Swimming Pool & Oasis Facilities',
        status: 'Planned Facility',
        detail: 'Mydukur Cafe, Veeraiah Hotel, swimming pools, lounge, washrooms, and open lawn.',
      },
    ],
  },
  location: {
    venueName: 'JESH EV CHARGER',
    addressLines: [
      'NH-40, near Mydukur',
      'Kadapa District',
      'Andhra Pradesh, India',
    ],
    highwayCorridor: 'National Highway 40 (Kurnool – Kadapa – Chittoor Corridor)',
    mapSearchQuery: 'NH 40, Mydukur, Andhra Pradesh, India',
    configuredCoordinates: null,
    coordinateNotice:
      'Map shows the general NH-40 Mydukur corridor via Google Maps. Exact highway entrance pin will be updated in siteConfig.ts prior to Phase 1 commissioning.',
  },
  contact: {
    phoneDisplay: '+91 XXXXX XXXXX (Coming Soon)',
    phoneHref: null,
    emailDisplay: 'contact@jeshev.in (Placeholder)',
    emailHref: null,
    whatsappNumberE164: null,
    whatsappPrefillMessage:
      'Hello JESH EV CHARGER team, I would like to connect regarding your NH-40 Mydukur EV charging and hospitality destination.',
    contactNotice:
      'Official phone, email, and WhatsApp helpline numbers will be published prior to launch. Update them anytime in src/config/siteConfig.ts.',
  },
};
