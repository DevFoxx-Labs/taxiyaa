export interface CityServiceItem {
  slug: string;
  title: string;
  badge: string;
  vehicleType: string;
  startingPrice: string;
  capacity: string;
  description: string;
  features: string[];
  recommendedVehicles: string[];
}

export interface CityData {
  slug: string;
  name: string;
  region: string;
  state: string;
  tagline: string;
  airport: string;
  heroImage: string;
  description: string;
  services: CityServiceItem[];
  popularRoutes: {
    to: string;
    distance: string;
    time: string;
    startingFare: string;
  }[];
  localPackages: {
    hours: string;
    distance: string;
    sedan: string;
    suv: string;
    tempo: string;
  }[];
}

export const citiesData: CityData[] = [
  {
    slug: "delhi",
    name: "Delhi NCR",
    region: "North India",
    state: "Delhi",
    tagline: "Premier Car, SUV, Tempo Traveller & Luxury Bus Rentals in Delhi NCR",
    airport: "Indira Gandhi International Airport (IGI T1, T2, T3)",
    heroImage: "/images/Sunny India Gate Taxi Welcome.png",
    description: "Taxiyaa operates comprehensive passenger transport and car rental services across Delhi NCR, Connaught Place, South Delhi, Dwarka, Rohini, Noida, and Gurugram. From 24/7 IGI airport pickups to outstation weekend cabs to Agra, Jaipur, Shimla, and Haridwar, we offer transparent pricing with verified commercial chauffeurs.",
    services: [
      {
        slug: "car-rental-delhi",
        title: "Car Rental in Delhi NCR",
        badge: "Sedan & Hatchback",
        vehicleType: "Economy & Executive Sedans",
        startingPrice: "₹12/km",
        capacity: "4 Passengers",
        description: "Rent clean, air-conditioned Swift Dzire, Toyota Etios, and Honda Amaze cabs for Delhi city sightseeing, corporate meetings, and outstation trips.",
        features: ["24/7 Doorstep Delhi NCR Pickup", "GPS Navigation & Telemetry", "Fixed Airport Flat Rates", "Zero Surge Guarantee"],
        recommendedVehicles: ["Maruti Swift Dzire", "Toyota Etios", "Hyundai Aura", "Honda City"]
      },
      {
        slug: "luxury-car-rental-delhi",
        title: "Luxury Car Rental in Delhi",
        badge: "VIP & Executive",
        vehicleType: "Mercedes, BMW, Audi & Fortuner",
        startingPrice: "₹45/km",
        capacity: "4-7 Passengers",
        description: "Executive luxury car hire in Delhi for embassies, VVIP delegations, corporate leadership summits, and destination wedding groom cars.",
        features: ["Chauffeur in Formal Attire", "Mercedes E/S-Class & BMW 5/7 Series", "Red-Carpet Presentation", "Complimentary Water & Mints"],
        recommendedVehicles: ["Mercedes-Benz E-Class", "BMW 5 Series", "Audi A6", "Toyota Fortuner 4x4", "Toyota Vellfire VIP"]
      },
      {
        slug: "tempo-traveller-delhi",
        title: "Tempo Traveller on Rent in Delhi",
        badge: "Group Minibus",
        vehicleType: "9, 12, 16, 20 & 26 Seater Tempo Travellers",
        startingPrice: "₹22/km",
        capacity: "9 to 26 Passengers",
        description: "Spacious luxury Tempo Travellers and 1x1 Maharaja Recliner vans for family holidays, corporate team outings, and pilgrimages from Delhi.",
        features: ["Push-back Reclining Seats", "Individual AC Vents", "HD LED TV & Sound System", "Spacious Luggage Boot"],
        recommendedVehicles: ["12-Seater Luxury TT", "16-Seater Executive TT", "1x1 Maharaja Tempo Traveller", "Force Urbania 13-Seater"]
      },
      {
        slug: "mini-bus-delhi",
        title: "Mini Bus Rental in Delhi",
        badge: "20-35 Seater Bus",
        vehicleType: "20, 25 & 35 Seater Executive Coaches",
        startingPrice: "₹30/km",
        capacity: "20 to 35 Passengers",
        description: "Compact luxury buses for school excursions, wedding guest transfers, and corporate group shuttles across Delhi NCR.",
        features: ["Air Suspension Comfort", "Dual High-Capacity AC", "Ample Overhead Racks", "Experienced Interstate Drivers"],
        recommendedVehicles: ["Tata 22-Seater Coach", "Eicher 25-Seater Bus", "Swaraj Mazda 32-Seater"]
      },
      {
        slug: "bus-rental-delhi",
        title: "Luxury Bus Rental in Delhi",
        badge: "40-56 Seater Bus",
        vehicleType: "Volvo, Scania & BharatBenz Luxury Coaches",
        startingPrice: "₹42/km",
        capacity: "41 to 56 Passengers",
        description: "Large 45-56 seater luxury coaches, sleeper buses, and buses with washroom facilities for long-distance tours and grand events.",
        features: ["Onboard Clean Restroom Option", "Volvo Multi-Axle Smooth Glide", "Sleeper Berths for Night Travel", "All India Tourist Permit"],
        recommendedVehicles: ["Volvo 9600 Luxury Coach", "BharatBenz 45-Seater", "Sleeper Bus (32 Berths)"]
      }
    ],
    popularRoutes: [
      { to: "Agra (Taj Mahal)", distance: "230 km", time: "3.5 hrs", startingFare: "₹2,499" },
      { to: "Jaipur (Pink City)", distance: "270 km", time: "4.0 hrs", startingFare: "₹3,299" },
      { to: "Haridwar & Rishikesh", distance: "220 km", time: "4.0 hrs", startingFare: "₹2,999" },
      { to: "Shimla (Himachal)", distance: "340 km", time: "7.0 hrs", startingFare: "₹4,899" },
      { to: "Chandigarh", distance: "245 km", time: "4.0 hrs", startingFare: "₹2,899" },
      { to: "Kullu Manali", distance: "530 km", time: "11.0 hrs", startingFare: "₹7,499" }
    ],
    localPackages: [
      { hours: "4 Hours", distance: "40 km", sedan: "₹1,200", suv: "₹1,800", tempo: "₹3,000" },
      { hours: "8 Hours", distance: "80 km", sedan: "₹2,200", suv: "₹3,200", tempo: "₹5,200" },
      { hours: "12 Hours", distance: "120 km", sedan: "₹3,100", suv: "₹4,500", tempo: "₹7,500" }
    ]
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    region: "West India",
    state: "Maharashtra",
    tagline: "24/7 Car, SUV, Force Urbania & Luxury Bus Rentals in Mumbai",
    airport: "Chhatrapati Shivaji Maharaj International Airport (CSMIA T1 & T2)",
    heroImage: "/images/Golden Taxi Adventure by the Lake.png",
    description: "Taxiyaa is headquartered in Mumbai (Goregaon West) and offers 24/7 verified commercial cab rentals, airport transfers, luxury wedding convoys, and outstation cabs to Pune, Lonavala, Nashik, Shirdi, Goa, and Mahabaleshwar.",
    services: [
      {
        slug: "car-rental-mumbai",
        title: "Car Rental in Mumbai",
        badge: "Sedan & Hatchback",
        vehicleType: "Sanitized City & Highway Sedans",
        startingPrice: "₹12/km",
        capacity: "4 Passengers",
        description: "Hassle-free car hire across Mumbai, Goregaon, Andheri, Bandra, BKC, South Mumbai, Thane, and Navi Mumbai.",
        features: ["Doorstep 24/7 Pickup", "Zero Surge Pricing", "Experienced City Drivers", "Clean Sanitized Fleet"],
        recommendedVehicles: ["Maruti Swift Dzire", "Toyota Etios", "Honda Amaze", "Maruti Ertiga"]
      },
      {
        slug: "luxury-car-rental-mumbai",
        title: "Luxury Car Rental in Mumbai",
        badge: "VIP & Groom Car",
        vehicleType: "Mercedes, BMW, Audi & Fortuner",
        startingPrice: "₹50/km",
        capacity: "4-7 Passengers",
        description: "Premium luxury chauffeur-driven cars for Bollywood shoots, business summits in BKC, and grand wedding baraat entries.",
        features: ["Uniformed Chauffeurs", "Spotless Interiors", "Custom Floral Ribbon Styling", "High Privacy Glass"],
        recommendedVehicles: ["Mercedes-Benz E-Class", "BMW 5 Series", "Toyota Fortuner", "Toyota Vellfire Lounge"]
      },
      {
        slug: "tempo-traveller-mumbai",
        title: "Tempo Traveller in Mumbai",
        badge: "Group Minibus",
        vehicleType: "12, 17 & 26 Seater Luxury Tempo Travellers",
        startingPrice: "₹20/km",
        capacity: "12 to 26 Passengers",
        description: "Top-rated Tempo Travellers for Ashtavinayak pilgrimages, Shirdi Sai Baba darshan, family weekend getaways to Lonavala and Alibaug.",
        features: ["Push-back Reclining Seats", "Powerful Dual AC", "Overhead Racks & Deep Boot", "Experienced Mountain Chauffeurs"],
        recommendedVehicles: ["12-Seater AC Tempo Traveller", "17-Seater Deluxe Minibus", "26-Seater Tourist Coach"]
      },
      {
        slug: "force-urbania-mumbai",
        title: "Force Urbania Rental in Mumbai",
        badge: "VIP Luxury Van",
        vehicleType: "10, 13 & 17 Seater Monocoque Luxury Vans",
        startingPrice: "₹28/km",
        capacity: "10 to 17 Passengers",
        description: "Ultra-modern Force Urbania passenger van on rent in Mumbai. Monocoque European chassis, airline-style overhead AC, and whisper-quiet suspension.",
        features: ["European Safety Standard Monocoque Body", "Individual Reclining Seats with Armrests", "Smart TV & High-End Sound System", "Spacious Interior Height"],
        recommendedVehicles: ["Force Urbania Medium (10 Seater)", "Force Urbania Long (13 Seater)", "Force Urbania Grand (17 Seater)"]
      },
      {
        slug: "mini-bus-mumbai",
        title: "Mini Bus Rental in Mumbai",
        badge: "20-35 Seater Bus",
        vehicleType: "Executive 20 to 35 Seater AC Coaches",
        startingPrice: "₹30/km",
        capacity: "20 to 35 Passengers",
        description: "Reliable AC mini-coaches for corporate team outings, school field trips, and family marriage guest transportation.",
        features: ["Air Suspension Glide", "Individual Reclining Seats", "Audio-Video Screen", "All Maharashtra Tourist Permits"],
        recommendedVehicles: ["20-Seater Deluxe Coach", "25-Seater Executive Bus", "32-Seater Tourist Bus"]
      },
      {
        slug: "bus-rental-mumbai",
        title: "Luxury Tourist Bus Rental in Mumbai",
        badge: "40-56 Seater Bus",
        vehicleType: "Volvo, Scania & Buses with Washroom",
        startingPrice: "₹45/km",
        capacity: "40 to 56 Passengers",
        description: "Large 45-56 seater luxury buses, sleeper coaches for Goa trips, and buses with clean onboard washrooms.",
        features: ["Onboard Restroom / Toilet Availability", "Multi-Axle Volvo Coach", "Sleeper Berths for Overnight Travel", "Experienced Long-Distance Crew"],
        recommendedVehicles: ["Volvo B11R Luxury Coach", "45-Seater AC Tourist Bus", "Bus with Attached Washroom"]
      }
    ],
    popularRoutes: [
      { to: "Pune (Expressway)", distance: "150 km", time: "3.0 hrs", startingFare: "₹2,499" },
      { to: "Lonavala & Khandala", distance: "85 km", time: "2.0 hrs", startingFare: "₹1,899" },
      { to: "Nashik & Trimbakeshwar", distance: "165 km", time: "3.5 hrs", startingFare: "₹2,799" },
      { to: "Shirdi (Samruddhi Mahamarg)", distance: "240 km", time: "4.5 hrs", startingFare: "₹3,999" },
      { to: "Goa (NH 66)", distance: "580 km", time: "10.0 hrs", startingFare: "₹8,999" },
      { to: "Mahabaleshwar", distance: "230 km", time: "5.0 hrs", startingFare: "₹3,899" }
    ],
    localPackages: [
      { hours: "4 Hours", distance: "40 km", sedan: "₹1,299", suv: "₹1,899", tempo: "₹3,199" },
      { hours: "8 Hours", distance: "80 km", sedan: "₹2,299", suv: "₹3,299", tempo: "₹5,499" },
      { hours: "12 Hours", distance: "120 km", sedan: "₹3,299", suv: "₹4,699", tempo: "₹7,699" }
    ]
  },
  {
    slug: "pune",
    name: "Pune",
    region: "West India",
    state: "Maharashtra",
    tagline: "Trusted Cab, Tempo Traveller & Corporate Car Hire in Pune",
    airport: "Pune International Airport (Lohegaon)",
    heroImage: "/images/city_pune_thumb.png",
    description: "Taxiyaa Pune provides 24/7 cab rentals, IT employee shuttles for Hinjewadi & Magarpatta, Pune airport transfers, and outstation trips to Mumbai, Mahabaleshwar, Shirdi, Lavasa, and Goa.",
    services: [
      {
        slug: "car-rental-pune",
        title: "Car Rental in Pune",
        badge: "Sedan & SUV",
        vehicleType: "Swift Dzire, Ertiga & Innova Crysta",
        startingPrice: "₹12/km",
        capacity: "4-7 Passengers",
        description: "Local hourly rentals and intercity cabs connecting Pune, Hinjewadi, Baner, Wakad, Kothrud, and Viman Nagar.",
        features: ["Doorstep Pickup Across Pune", "Zero Surge Guarantee", "Airport Pickups & Drops", "Corporate Billing"],
        recommendedVehicles: ["Swift Dzire", "Maruti Ertiga", "Toyota Innova Crysta"]
      },
      {
        slug: "tempo-traveller-pune",
        title: "Tempo Traveller Rental in Pune",
        badge: "Group Minibus",
        vehicleType: "12 to 26 Seater Luxury Vans",
        startingPrice: "₹21/km",
        capacity: "12 to 26 Passengers",
        description: "Spacious tempo travellers for Ashtavinayak darshan from Pune, Mahabaleshwar family trips, and corporate weekend outings.",
        features: ["Push-back Reclining Seats", "High Cooling AC", "Audio-Video Entertainment", "Experienced Drivers"],
        recommendedVehicles: ["12-Seater Luxury TT", "17-Seater Executive Coach", "26-Seater Minibus"]
      }
    ],
    popularRoutes: [
      { to: "Mumbai (Expressway)", distance: "150 km", time: "3.0 hrs", startingFare: "₹2,499" },
      { to: "Mahabaleshwar & Panchgani", distance: "120 km", time: "3.0 hrs", startingFare: "₹2,699" },
      { to: "Shirdi Sai Baba", distance: "185 km", time: "4.0 hrs", startingFare: "₹3,299" },
      { to: "Lavasa", distance: "60 km", time: "2.0 hrs", startingFare: "₹1,799" },
      { to: "Goa", distance: "450 km", time: "8.5 hrs", startingFare: "₹7,499" }
    ],
    localPackages: [
      { hours: "4 Hours", distance: "40 km", sedan: "₹1,199", suv: "₹1,799", tempo: "₹2,999" },
      { hours: "8 Hours", distance: "80 km", sedan: "₹2,199", suv: "₹3,199", tempo: "₹4,999" }
    ]
  },
  {
    slug: "gurugram",
    name: "Gurugram (Gurgaon)",
    region: "North India",
    state: "Haryana",
    tagline: "Corporate Cabs, Luxury Executive Cars & Outstation Travel in Gurugram",
    airport: "Direct link to Delhi IGI Airport (T1, T2, T3 via Expressway)",
    heroImage: "/images/Corporate Taxi Arrival with Friendly Mascot.png",
    description: "Premium mobility for Cyber City, Golf Course Road, Sohna Road, and Udyog Vihar. 24/7 airport transfers, executive sedans, and weekend outstation cabs to Jaipur, Agra, and Neemrana.",
    services: [
      {
        slug: "corporate-cabs-gurugram",
        title: "Corporate Cabs in Gurugram",
        badge: "Executive Fleet",
        vehicleType: "Dzire, Innova Crysta & Camry",
        startingPrice: "₹13/km",
        capacity: "4-7 Passengers",
        description: "Punctual corporate mobility for IT MNCs, leadership visits, and client meetings across Cyber Hub and Golf Course Road.",
        features: ["Dedicated Account Manager", "Priority Dispatch", "GST Compliant Invoicing", "Verified Chauffeurs"],
        recommendedVehicles: ["Swift Dzire", "Toyota Innova Crysta", "Toyota Camry Hybrid"]
      }
    ],
    popularRoutes: [
      { to: "Jaipur (Delhi-Mumbai Exp)", distance: "240 km", time: "3.5 hrs", startingFare: "₹2,999" },
      { to: "Agra (Yamuna Exp)", distance: "210 km", time: "3.5 hrs", startingFare: "₹2,499" },
      { to: "Neemrana Fort Palace", distance: "90 km", time: "1.5 hrs", startingFare: "₹1,899" },
      { to: "Chandigarh", distance: "270 km", time: "4.5 hrs", startingFare: "₹3,199" }
    ],
    localPackages: [
      { hours: "4 Hours", distance: "40 km", sedan: "₹1,200", suv: "₹1,800", tempo: "₹3,000" },
      { hours: "8 Hours", distance: "80 km", sedan: "₹2,200", suv: "₹3,200", tempo: "₹5,200" }
    ]
  },
  {
    slug: "noida",
    name: "Noida & Greater Noida",
    region: "North India",
    state: "Uttar Pradesh",
    tagline: "Reliable Cab & Tempo Traveller Rental in Noida & Greater Noida",
    airport: "IGI Airport Transfers & upcoming Jewar International Airport link",
    heroImage: "/images/Sunny India Gate Taxi Welcome.png",
    description: "Dependable 24/7 cab rentals across Noida Sectors 18, 62, 137, Expressway, and Greater Noida Pari Chowk. Direct starting point for the Yamuna Expressway to Agra and Mathura.",
    services: [
      {
        slug: "car-rental-noida",
        title: "Car Rental in Noida",
        badge: "Sedan & SUV",
        vehicleType: "Swift Dzire, Ertiga & Innova Crysta",
        startingPrice: "₹12/km",
        capacity: "4-7 Passengers",
        description: "City rides, IT park commutes, and outstation taxi bookings right at the start of the Yamuna Expressway.",
        features: ["Doorstep Pickup across all Sectors", "Yamuna Expressway Specialists", "IGI Airport Fixed Fares", "Zero Surge Pricing"],
        recommendedVehicles: ["Swift Dzire", "Maruti Ertiga", "Innova Crysta"]
      }
    ],
    popularRoutes: [
      { to: "Agra (Yamuna Expressway)", distance: "195 km", time: "2.5 hrs", startingFare: "₹2,299" },
      { to: "Mathura & Vrindavan", distance: "140 km", time: "2.0 hrs", startingFare: "₹1,999" },
      { to: "Haridwar & Rishikesh", distance: "210 km", time: "3.5 hrs", startingFare: "₹2,899" },
      { to: "Bareilly & Lucknow", distance: "480 km", time: "7.0 hrs", startingFare: "₹6,499" }
    ],
    localPackages: [
      { hours: "4 Hours", distance: "40 km", sedan: "₹1,150", suv: "₹1,750", tempo: "₹2,950" },
      { hours: "8 Hours", distance: "80 km", sedan: "₹2,150", suv: "₹3,150", tempo: "₹5,100" }
    ]
  }
];

export function getCityBySlug(slug: string): CityData | undefined {
  const norm = slug.toLowerCase();
  return citiesData.find((c) => c.slug.toLowerCase() === norm);
}

export function getCityService(citySlug: string, serviceSlug: string): { city: CityData; service: CityServiceItem } | undefined {
  const city = getCityBySlug(citySlug);
  if (!city) return undefined;
  const sNorm = serviceSlug.toLowerCase();
  const service = city.services.find((s) => s.slug.toLowerCase() === sNorm);
  if (!service) return undefined;
  return { city, service };
}

