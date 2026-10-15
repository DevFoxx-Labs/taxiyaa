export interface RouteItem {
  id: string;
  slug: string;
  title: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  startingFare: string;
  category: "expressway" | "pilgrimage" | "hill-station" | "coastal";
  heroImage: string;
  description: string;
  highlights: string[];
  keyAttractions: string[];
  recommendedFleet: {
    vehicle: string;
    type: string;
    fare: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const routesData: RouteItem[] = [
  {
    id: "route1",
    slug: "mumbai-to-pune-cab",
    title: "Mumbai to Pune Cab Service",
    from: "Mumbai",
    to: "Pune",
    distance: "150 km",
    duration: "3.0 Hours",
    startingFare: "₹2,499",
    category: "expressway",
    heroImage: "/images/fleet/swift_dzire.jpg",
    description: "Book fast, comfortable Mumbai to Pune one-way and roundtrip cabs via the Yashwantrao Chavan Mumbai-Pune Expressway. Doorstep pickups across Mumbai suburbs and drop-offs anywhere in Pune, Baner, Hinjewadi IT Park, Wakad, or Vimannagar.",
    highlights: [
      "Fixed transparent pricing via Mumbai-Pune Expressway",
      "One-way drop & roundtrip daily cab options",
      "Pickups from Mumbai CSMIA Airport, Goregaon, BKC, Thane & Navi Mumbai",
      "Sanitized Sedans, Ertigas, Innova Crystas & Tempo Travellers",
    ],
    keyAttractions: ["Lonavala Food Stops", "Khandala Ghat Views", "Somatane Toll Plaza", "Hinjewadi Tech Hub"],
    recommendedFleet: [
      { vehicle: "Swift Dzire / Etios", type: "Executive Sedan (4 Seats)", fare: "₹2,499 Flat / ₹12 per km" },
      { vehicle: "Maruti Ertiga AC", type: "Family SUV (6 Seats)", fare: "₹3,299 Flat / ₹15 per km" },
      { vehicle: "Toyota Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹4,499 Flat / ₹18 per km" },
      { vehicle: "Tempo Traveller", type: "Group Minibus (17 Seats)", fare: "₹6,999 Flat / ₹24 per km" },
    ],
    faqs: [
      { question: "Are toll fees included in the Mumbai to Pune cab fare?", answer: "Toll charges for the Mumbai-Pune Expressway can be bundled into a transparent fixed fare quote or paid directly as per actuals." },
      { question: "Can I book a cab directly from CSMIA Mumbai Airport to Hinjewadi Pune?", answer: "Yes! Your driver meets you at CSMIA Terminal 1 or 2 and drives directly to Hinjewadi, Wakad, or Baner without any delay." },
    ]
  },
  {
    id: "route2",
    slug: "mumbai-to-lonavala-cab",
    title: "Mumbai to Lonavala & Khandala Cab",
    from: "Mumbai",
    to: "Lonavala",
    distance: "85 km",
    duration: "2.0 Hours",
    startingFare: "₹1,899",
    category: "hill-station",
    heroImage: "/images/fleet/ertiga_suv.jpg",
    description: "Enjoy a scenic weekend roadtrip from Mumbai to Lonavala and Khandala. Perfect for monsoon getaways, resort stays, and family sightseeing tours.",
    highlights: [
      "Quick 2-hour highway drive from Mumbai suburbs",
      "Doorstep pick-up & custom sightseeing packages",
      "Scenic monsoon waterfall & chikki market stopovers",
    ],
    keyAttractions: ["Tiger Point", "Bhushi Dam", "Rajmachi Fort View", "Wax Museum", "Lonavala Chikki Market"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹1,899" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹2,499" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹3,499" },
    ],
    faqs: [
      { question: "Can we include local Lonavala sightseeing in the cab rental?", answer: "Yes! Taxiyaa provides full-day sightseeing packages covering Tiger Point, Bhushi Dam, and Karla Caves." },
    ]
  },
  {
    id: "route3",
    slug: "mumbai-to-nashik-taxi",
    title: "Mumbai to Nashik & Trimbakeshwar Taxi",
    from: "Mumbai",
    to: "Nashik",
    distance: "165 km",
    duration: "3.5 Hours",
    startingFare: "₹2,799",
    category: "pilgrimage",
    heroImage: "/images/shirdi_temple.jpg",
    description: "Travel smoothly from Mumbai to Nashik and Trimbakeshwar Jyotirlinga. Ideal for wine vineyard tours at Sula, religious temple visits, and business travel.",
    highlights: [
      "Comfortable drive via Samruddhi Mahamarg / NH 160",
      "Trimbakeshwar Jyotirlinga Temple Darshan packages",
      "Sula Vineyards & Someshwar Waterfall sightseeing stops",
    ],
    keyAttractions: ["Trimbakeshwar Temple", "Sula Vineyards", "Panchavati", "Kalaram Temple", "Muktidham"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹2,799" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹3,599" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹4,999" },
    ],
    faqs: [
      { question: "Can we combine Trimbakeshwar temple visit with Nashik city drop?", answer: "Yes, our driver will take you directly to Trimbakeshwar Jyotirlinga first and then drop you at your Nashik hotel." },
    ]
  },
  {
    id: "route4",
    slug: "mumbai-to-shirdi-taxi",
    title: "Mumbai to Shirdi Sai Baba Taxi",
    from: "Mumbai",
    to: "Shirdi",
    distance: "240 km",
    duration: "4.5 Hours",
    startingFare: "₹3,999",
    category: "pilgrimage",
    heroImage: "/images/flight_booking.jpg",
    description: "Dedicated spiritual roadtrip from Mumbai to Shirdi Sai Baba Temple via the modern Hindu Hrudaysamrat Balasaheb Thackeray Samruddhi Mahamarg. Includes optional Shanisingnapur stopover.",
    highlights: [
      "Ultra-fast smooth ride via Samruddhi Mahamarg Expressway",
      "Doorstep morning pickup & evening return packages",
      "Optional Shanisingnapur temple detour inclusion",
    ],
    keyAttractions: ["Shirdi Sai Baba Samadhi Mandir", "Dwarkamai", "Chavadi", "Shanisingnapur Temple"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹3,999" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹4,999" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹6,499" },
      { vehicle: "Tempo Traveller", type: "Group Minibus (17 Seats)", fare: "₹8,999" },
    ],
    faqs: [
      { question: "How long does it take from Mumbai to Shirdi via Samruddhi Mahamarg?", answer: "Travel time has been reduced to approx 4.5 hours via the Samruddhi Mahamarg expressway." },
    ]
  },
  {
    id: "route5",
    slug: "mumbai-to-goa-outstation",
    title: "Mumbai to Goa Outstation Cab & Bus",
    from: "Mumbai",
    to: "Goa",
    distance: "580 km",
    duration: "10.0 Hours",
    startingFare: "₹8,999",
    category: "coastal",
    heroImage: "/images/fleet/innova_crysta.jpg",
    description: "Travel from Mumbai to North or South Goa in pure luxury. Choose between comfortable Innova Crysta SUVs, Force Urbania luxury vans, or Sleeper Coaches.",
    highlights: [
      "Highway roadtrip via Mumbai-Goa Highway (NH 66)",
      "North & South Goa resort drops (Calangute, Baga, Candolim, Panjim)",
      "Reclining seat fleet with dual AC & experienced highway drivers",
    ],
    keyAttractions: ["Panjim Casino Hub", "Baga & Calangute Beaches", "Dudsagar Waterfalls", "Old Goa Churches"],
    recommendedFleet: [
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹11,999" },
      { vehicle: "Force Urbania / Maharaja TT", type: "VIP Luxury Van (13 Seats)", fare: "₹16,999" },
      { vehicle: "Luxury Volvo / Sleeper Bus", type: "Coach (32 Berths)", fare: "Custom Package" },
    ],
    faqs: [
      { question: "Are state entry permit taxes included for Goa?", answer: "Yes, Taxiyaa assists with commercial vehicle state permits so your trip is completely hassle-free." },
    ]
  },
  {
    id: "route6",
    slug: "mumbai-to-mahabaleshwar-cab",
    title: "Mumbai to Mahabaleshwar & Panchgani Cab",
    from: "Mumbai",
    to: "Mahabaleshwar",
    distance: "230 km",
    duration: "5.0 Hours",
    startingFare: "₹3,899",
    category: "hill-station",
    heroImage: "/images/services/service_corporate.jpg",
    description: "Escape to the cool strawberry hills of Mahabaleshwar and Panchgani. Enjoy mountain ghat roadtrips with experienced hill station drivers.",
    highlights: [
      "Scenic mountain drive through Pasarni Ghat",
      "Panchgani & Mahabaleshwar resort drop-offs",
      "Strawberry farm & point-to-point sightseeing packages",
    ],
    keyAttractions: ["Arthur's Seat", "Venna Lake", "Mapro Garden", "Table Land Panchgani", "Elphinstone Point"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹3,899" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹4,799" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹6,299" },
    ],
    faqs: [
      { question: "Are your drivers experienced in driving on Mahabaleshwar mountain ghats?", answer: "Yes! All Taxiyaa chauffeurs assigned for hill station routes are expert drivers trained for mountain terrain." },
    ]
  },
  {
    id: "route7",
    slug: "mumbai-to-alibaug-cab",
    title: "Mumbai to Alibaug & Nagaon Beach Cab",
    from: "Mumbai",
    to: "Alibaug",
    distance: "95 km",
    duration: "2.5 Hours",
    startingFare: "₹2,199",
    category: "coastal",
    heroImage: "/images/fleet/ertiga_suv.jpg",
    description: "Hassle-free road trip from Mumbai to Alibaug, Varsoli, Nagaon, and Kashid beaches. Ideal for beach resort weekend getaways.",
    highlights: [
      "Direct road commute via Atal Setu (MTHL) / Pen Highway",
      "Doorstep pickup from Mumbai & drop to Alibaug beach resorts",
      "Kashid & Murud Janjira fort excursion options",
    ],
    keyAttractions: ["Alibaug Beach", "Nagaon Water Sports", "Kashid Beach", "Murud Janjira Sea Fort"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹2,199" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹2,899" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹3,899" },
    ],
    faqs: [
      { question: "Can we travel to Alibaug via the new Atal Setu (MTHL) bridge?", answer: "Yes! Our cabs can take the Atal Setu route for a faster and smoother drive from South & Central Mumbai." },
    ]
  },
  {
    id: "route8",
    slug: "mumbai-to-surat-taxi",
    title: "Mumbai to Surat & Gujarat Intercity Taxi",
    from: "Mumbai",
    to: "Surat",
    distance: "280 km",
    duration: "5.0 Hours",
    startingFare: "₹4,499",
    category: "expressway",
    heroImage: "/images/fleet/swift_dzire.jpg",
    description: "Punctual intercity cab service from Mumbai to Surat, Vapi, Valsad, and Vadodara via National Highway 48 for business travelers & textile traders.",
    highlights: [
      "Smooth NH 48 highway drive with experienced drivers",
      "Surat Diamond Bourse & Textile Market business drops",
      "Clean AC Sedans, Innova Crystas & Luxury Coaches",
    ],
    keyAttractions: ["Surat Diamond Bourse", "Textile Market", "Dumas Beach", "Science Centre"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹4,499" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹6,999" },
      { vehicle: "Tempo Traveller", type: "Group Minibus (17 Seats)", fare: "₹9,999" },
    ],
    faqs: [
      { question: "Do you offer corporate billing for Mumbai to Surat business travel?", answer: "Yes, Taxiyaa provides GST compliant invoicing and corporate booking options." },
    ]
  },
  {
    id: "route9",
    slug: "mumbai-to-ashtavinayak-tour",
    title: "Mumbai to Ashtavinayak 8-Temple Pilgrimage",
    from: "Mumbai",
    to: "Ashtavinayak Circuit",
    distance: "650 km Circuit",
    duration: "2-3 Days",
    startingFare: "Custom Quote",
    category: "pilgrimage",
    heroImage: "/images/shirdi_temple.jpg",
    description: "Complete 8-Ganesh Temple pilgrimage tour starting from Mumbai. Visit Mayureshwar, Siddhivinayak, Ballaleshwar, Varadhavinayak, Chintamani, Girijatmaj, Vighnahar & Mahaganapati.",
    highlights: [
      "Custom 2-Day or 3-Day sacred Ashtavinayak circuit itinerary",
      "Clean sanitized family vehicles & Tempo Travellers",
      "Experienced drivers well-versed in temple timings & rituals",
    ],
    keyAttractions: [
      "Mayureshwar (Morgaon)",
      "Siddhivinayak (Siddhatek)",
      "Ballaleshwar (Pali)",
      "Varadhavinayak (Mahad)",
      "Chintamani (Theur)",
      "Girijatmaj (Lenyadri)",
      "Vighnahar (Ozar)",
      "Mahaganapati (Ranjangaon)",
    ],
    recommendedFleet: [
      { vehicle: "Maruti Ertiga AC", type: "Family SUV (6 Seats)", fare: "₹15/km Custom Package" },
      { vehicle: "Toyota Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹18/km Custom Package" },
      { vehicle: "Tempo Traveller", type: "Group Minibus (17 Seats)", fare: "₹24/km Custom Package" },
    ],
    faqs: [
      { question: "What is the recommended sequence for Ashtavinayak Yatra?", answer: "The traditional sequence starts at Morgaon and concludes back at Morgaon, covering all 8 holy shrines across Maharashtra." },
    ]
  },
  {
    id: "route10",
    slug: "mumbai-to-jyotirlinga-circuit",
    title: "Trimbakeshwar, Bhimashankar & Grishneshwar Tour",
    from: "Mumbai",
    to: "Jyotirlinga Shrines",
    distance: "750 km Circuit",
    duration: "3-4 Days",
    startingFare: "Custom Quote",
    category: "pilgrimage",
    heroImage: "/images/flight_booking.jpg",
    description: "Spiritual pilgrimage tour covering 3 sacred Lord Shiva Jyotirlingas in Maharashtra: Trimbakeshwar (Nashik), Bhimashankar (Pune), and Grishneshwar (Ellora/Aurangabad).",
    highlights: [
      "Covers 3 major Jyotirlingas in one seamless roadtrip",
      "Ellora Caves & Shirdi add-on options available",
      "Dedicated senior citizen care & courteous driver assistance",
    ],
    keyAttractions: ["Trimbakeshwar Temple", "Bhimashankar Wildlife Sanctuary", "Grishneshwar Temple", "Ellora Caves"],
    recommendedFleet: [
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "Custom Package" },
      { vehicle: "Maharaja Tempo Traveller", type: "1x1 VIP Recliner (12 Seats)", fare: "Custom Package" },
    ],
    faqs: [
      { question: "Can we add Shirdi and Shanisingnapur to the Jyotirlinga tour?", answer: "Yes! We can customize the itinerary to include Shirdi Sai Baba and Shanisingnapur along with the 3 Jyotirlingas." },
    ]
  },
  {
    id: "route11",
    slug: "mumbai-to-kolhapur-mahalaxmi",
    title: "Mumbai to Kolhapur & Mahalaxmi Temple Cab",
    from: "Mumbai",
    to: "Kolhapur",
    distance: "380 km",
    duration: "7.0 Hours",
    startingFare: "₹5,999",
    category: "pilgrimage",
    heroImage: "/images/fleet/innova_crysta.jpg",
    description: "Travel comfortably from Mumbai to Kolhapur for Shri Ambabai Mahalaxmi Temple darshan and authentic Kolhapuri culinary & shopping exploration.",
    highlights: [
      "Smooth travel via NH 48 (Mumbai-Satara-Kolhapur Highway)",
      "Doorstep hotel drop in Kolhapur & temple visit assistance",
      "Optional Satara & Karad stopovers",
    ],
    keyAttractions: ["Mahalaxmi Temple", "Shalini Palace", "Rankala Lake", "Panhala Fort", "Kolhapuri Chappal Market"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹5,999" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹8,499" },
    ],
    faqs: [
      { question: "How long does the drive take from Mumbai to Kolhapur?", answer: "The highway drive takes approx 7 hours via the Mumbai-Pune Expressway and NH 48." },
    ]
  },
  {
    id: "route12",
    slug: "mumbai-to-igatpuri-matheran",
    title: "Mumbai to Igatpuri & Matheran Hill Resort",
    from: "Mumbai",
    to: "Igatpuri / Matheran",
    distance: "120 km",
    duration: "2.5 Hours",
    startingFare: "₹2,299",
    category: "hill-station",
    heroImage: "/images/services/service_corporate.jpg",
    description: "Quick weekend roadtrip from Mumbai to Igatpuri VIP villas or Matheran Dasturi Naka. Enjoy serene mountain fog and resort stays.",
    highlights: [
      "Fast drive via Mumbai-Nashik Highway / Kasara Ghat",
      "Vipassana Meditation Centre Igatpuri & Matheran drops",
      "Clean sanitized AC vehicles",
    ],
    keyAttractions: ["Dhammagiri Vipassana Center", "Bhavali Dam Igatpuri", "Matheran Dasturi Naka", "Echo Point"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹2,299" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹2,999" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹3,999" },
    ],
    faqs: [
      { question: "Where does the cab drop us for Matheran?", answer: "Vehicles are allowed up to Dasturi Naka (Matheran entrance point), where our cab drops you conveniently." },
    ]
  },
  {
    id: "route13",
    slug: "delhi-to-agra-cab",
    title: "Delhi to Agra Cab & Taj Mahal Tour",
    from: "Delhi NCR",
    to: "Agra",
    distance: "230 km",
    duration: "3.5 Hours",
    startingFare: "₹2,499",
    category: "expressway",
    heroImage: "/images/route_delhi_agra.png",
    description: "Book fast, premium Delhi to Agra cabs via the 6-lane Yamuna Expressway. Doorstep pickups across Delhi, Noida, and Gurugram for Taj Mahal day-tours, Agra Fort visits, and business travel.",
    highlights: [
      "Smooth 3-hour journey via Yamuna Expressway",
      "Same-day return & one-way drop cab options",
      "Taj Mahal & Agra Fort tourist guide stopovers",
      "Sanitized Sedans, Ertigas, Innova Crystas & Tempo Travellers",
    ],
    keyAttractions: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Mehtab Bagh", "Sadar Bazaar"],
    recommendedFleet: [
      { vehicle: "Swift Dzire / Etios", type: "Executive Sedan (4 Seats)", fare: "₹2,499 Flat / ₹12 per km" },
      { vehicle: "Maruti Ertiga AC", type: "Family SUV (6 Seats)", fare: "₹3,299 Flat / ₹15 per km" },
      { vehicle: "Toyota Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹4,299 Flat / ₹18 per km" },
      { vehicle: "Tempo Traveller", type: "Group Minibus (12-16 Seats)", fare: "₹6,499 Flat / ₹22 per km" },
    ],
    faqs: [
      { question: "How long does it take from Delhi to Agra via Yamuna Expressway?", answer: "The drive takes approx 3.5 hours from Central Delhi or Noida via the Yamuna Expressway." },
      { question: "Can we do a same-day Delhi to Agra round-trip tour?", answer: "Yes! Taxiyaa offers same-day Taj Mahal sightseeing packages with zero return waiting hassle." },
    ]
  },
  {
    id: "route14",
    slug: "delhi-to-jaipur-cab",
    title: "Delhi to Jaipur Cab (Pink City Tour)",
    from: "Delhi NCR",
    to: "Jaipur",
    distance: "270 km",
    duration: "4.0 Hours",
    startingFare: "₹3,299",
    category: "expressway",
    heroImage: "/images/route_delhi_jaipur.png",
    description: "Travel smoothly from Delhi or Gurugram to Jaipur via the new Delhi-Mumbai Expressway (NE-4). Ideal for royal heritage vacations, Amer Fort tours, and corporate business conferences.",
    highlights: [
      "Direct drive via Delhi-Mumbai Expressway (NE-4)",
      "Pickups from Delhi IGI Airport, Gurugram, and Noida",
      "Royal palace & Rajasthani culinary stopovers",
    ],
    keyAttractions: ["Hawa Mahal", "Amer Fort", "City Palace", "Jantar Mantar", "Nahargarh Fort"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹3,299" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹4,299" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹5,499" },
      { vehicle: "Maharaja Tempo Traveller", type: "VIP Recliner (12 Seats)", fare: "₹8,499" },
    ],
    faqs: [
      { question: "How fast is travel between Delhi and Jaipur now?", answer: "With the new Delhi-Mumbai Expressway stretch, driving time from Gurugram/Sohna to Dausa/Jaipur is around 3.5 to 4 hours." },
    ]
  },
  {
    id: "route15",
    slug: "delhi-to-shimla-cab",
    title: "Delhi to Shimla & Kufri Hill Cab",
    from: "Delhi NCR",
    to: "Shimla",
    distance: "340 km",
    duration: "7.0 Hours",
    startingFare: "₹4,899",
    category: "hill-station",
    heroImage: "/images/ai_dest_shimla.png",
    description: "Scenic mountain road trip from Delhi to Queen of Hills, Shimla and Kufri via Himalayan Expressway. Expert hill chauffeurs, heated AC options, and doorstep resort drop-offs.",
    highlights: [
      "Smooth climb via Himalayan Expressway (NH 5)",
      "Expert mountain drivers trained for hairpin turns",
      "Kufri snow point & Mall Road sightseeing options",
    ],
    keyAttractions: ["The Ridge & Mall Road", "Jakhu Temple", "Kufri Snow Point", "Christ Church", "Tara Devi Temple"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹4,899" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹6,999" },
      { vehicle: "Force Urbania / Tempo Traveller", type: "Group Van (12-17 Seats)", fare: "₹10,499" },
    ],
    faqs: [
      { question: "Are your cabs equipped for winter driving in Shimla?", answer: "Yes, all our hill vehicles are all-weather verified with experienced mountain chauffeurs." },
    ]
  },
  {
    id: "route16",
    slug: "delhi-to-manali-cab",
    title: "Delhi to Manali, Solang & Rohtang Cab",
    from: "Delhi NCR",
    to: "Manali",
    distance: "530 km",
    duration: "11.0 Hours",
    startingFare: "₹7,499",
    category: "hill-station",
    heroImage: "/images/Scenic Mountain Road Van Adventure.png",
    description: "Travel to the paradise valleys of Kullu and Manali. Explore Solang Valley adventure sports, Atal Tunnel, and Old Manali cafes in comfortable SUVs and luxury vans.",
    highlights: [
      "Fast drive via Kiratpur-Manali 4-lane expressway tunnel stretch",
      "Solang Valley, Atal Tunnel & Sissu day trip customization",
      "Push-back reclining seats and dual AC climate control",
    ],
    keyAttractions: ["Hadimba Temple", "Solang Valley", "Atal Tunnel", "Rohtang Pass", "Old Manali", "Jogini Waterfall"],
    recommendedFleet: [
      { vehicle: "Innova Crysta", type: "Luxury Hill SUV (7 Seats)", fare: "₹9,999" },
      { vehicle: "Force Urbania Monocoque", type: "VIP Luxury Van (13 Seats)", fare: "₹15,999" },
      { vehicle: "Tempo Traveller", type: "Group Minibus (17 Seats)", fare: "₹17,499" },
    ],
    faqs: [
      { question: "Can the cab take us through the Atal Tunnel to Sissu?", answer: "Yes! Our multi-day Manali packages include excursions through the world-famous Atal Tunnel to Sissu, Lahaul Valley." },
    ]
  },
  {
    id: "route17",
    slug: "delhi-to-haridwar-cab",
    title: "Delhi to Haridwar & Har Ki Pauri Taxi",
    from: "Delhi NCR",
    to: "Haridwar",
    distance: "215 km",
    duration: "4.0 Hours",
    startingFare: "₹2,999",
    category: "pilgrimage",
    heroImage: "/images/ai_dest_haridwar.png",
    description: "Spiritual pilgrimage taxi from Delhi NCR to the holy banks of Haridwar. Attend the sacred evening Ganga Aarti at Har Ki Pauri with comfortable doorstep pickup.",
    highlights: [
      "Swift highway journey via Delhi-Meerut Expressway",
      "Har Ki Pauri evening Aarti darshan timings coordination",
      "Clean sanitized AC cabs for family & senior citizens",
    ],
    keyAttractions: ["Har Ki Pauri", "Mansa Devi Temple", "Chandi Devi Temple", "Shanti Kunj", "Maya Devi Mandir"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹2,999" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹3,899" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹4,999" },
    ],
    faqs: [
      { question: "Can we combine Haridwar and Rishikesh in one weekend trip?", answer: "Yes! We offer bundled Haridwar-Rishikesh weekend tour packages covering both cities." },
    ]
  },
  {
    id: "route18",
    slug: "delhi-to-rishikesh-cab",
    title: "Delhi to Rishikesh Yoga & Adventure Cab",
    from: "Delhi NCR",
    to: "Rishikesh",
    distance: "240 km",
    duration: "4.5 Hours",
    startingFare: "₹3,299",
    category: "pilgrimage",
    heroImage: "/images/ai_dest_rishikesh.png",
    description: "Travel to the World Capital of Yoga. Perfect for white water river rafting, Parmarth Niketan Ganga Aarti, yoga ashrams, and wellness retreats.",
    highlights: [
      "Direct expressway route via Meerut-Muzaffarnagar-Roorkee",
      "Tapovan, Shivpuri rafting camps, and ashram drop-offs",
      "Experienced chauffeurs with luggage support",
    ],
    keyAttractions: ["Lakshman Jhula & Ram Jhula", "Triveni Ghat Aarti", "Beatles Ashram", "Shivpuri Rafting Point", "Neer Garh Waterfall"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹3,299" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹4,299" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹5,499" },
      { vehicle: "Tempo Traveller", type: "Group Minibus (17 Seats)", fare: "₹7,999" },
    ],
    faqs: [
      { question: "Can the cab drop us directly at Shivpuri adventure camps?", answer: "Yes, our drivers drop you right at your river rafting camps or resorts in Tapovan or Shivpuri." },
    ]
  },
  {
    id: "route19",
    slug: "delhi-to-dehradun-cab",
    title: "Delhi to Dehradun & Mussoorie Cab",
    from: "Delhi NCR",
    to: "Dehradun / Mussoorie",
    distance: "250 km",
    duration: "5.0 Hours",
    startingFare: "₹3,499",
    category: "hill-station",
    heroImage: "/images/guide_weekend.png",
    description: "Travel to Uttarakhand capital Dehradun or the Queen of Hills Mussoorie. Clean AC cabs, scenic mountain passes, and on-time pickups from Delhi IGI Airport.",
    highlights: [
      "Direct drive via Saharanpur-Dehradun expressway corridor",
      "Dehradun city, FRI, and Mussoorie Mall Road drops",
      "Spacious luggage trunk capacity for long stays",
    ],
    keyAttractions: ["Robber's Cave", "Sahastradhara", "Kempty Falls Mussoorie", "Gun Hill", "Forest Research Institute"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹3,499" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹5,699" },
    ],
    faqs: [
      { question: "Can we extend the Dehradun booking up to Mussoorie?", answer: "Yes, our chauffeurs will take you smoothly up the 30 km mountain stretch to Mussoorie resorts." },
    ]
  },
  {
    id: "route20",
    slug: "delhi-to-chandigarh-cab",
    title: "Delhi to Chandigarh & Tricity Taxi",
    from: "Delhi NCR",
    to: "Chandigarh",
    distance: "245 km",
    duration: "4.0 Hours",
    startingFare: "₹2,899",
    category: "expressway",
    heroImage: "/images/fleet/swift_dzire.jpg",
    description: "Fast intercity taxi between Delhi NCR and Chandigarh, Mohali, and Panchkula via National Highway 44. Ideal for business professionals, IT commuters, and students.",
    highlights: [
      "Smooth NH 44 multi-lane highway commute",
      "Murthal Dhaba food stopover inclusion (Amrik Sukhdev)",
      "Mohali IT Park and Chandigarh Sector drop-offs",
    ],
    keyAttractions: ["Rock Garden", "Sukhna Lake", "Rose Garden", "Sector 17 Plaza", "Elante Mall"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹2,899" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹4,899" },
    ],
    faqs: [
      { question: "Is a breakfast stop at Murthal allowed?", answer: "Of course! Our drivers happily stop at iconic Murthal dhabas such as Amrik Sukhdev for parathas." },
    ]
  },
  {
    id: "route21",
    slug: "delhi-to-amritsar-cab",
    title: "Delhi to Amritsar Golden Temple Taxi",
    from: "Delhi NCR",
    to: "Amritsar",
    distance: "450 km",
    duration: "7.5 Hours",
    startingFare: "₹5,999",
    category: "pilgrimage",
    heroImage: "/images/Golden Roadside Adventure.png",
    description: "Spiritual and heritage tour from Delhi to the sacred Sri Harmandir Sahib (Golden Temple) and Wagah Border in Amritsar.",
    highlights: [
      "Grand Trunk Road (NH 44) smooth highway drive",
      "Golden Temple Darshan and Wagah Border Beating Retreat ceremony",
      "Sanitized spacious SUVs with dual air conditioning",
    ],
    keyAttractions: ["Sri Harmandir Sahib (Golden Temple)", "Jallianwala Bagh", "Wagah Border", "Gobindgarh Fort"],
    recommendedFleet: [
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹8,499" },
      { vehicle: "Tempo Traveller", type: "Group Minibus (17 Seats)", fare: "₹12,999" },
    ],
    faqs: [
      { question: "Does the driver coordinate with the Wagah Border parade timings?", answer: "Yes, our drivers ensure you arrive at the Wagah Border in time to secure good seating for the ceremony." },
    ]
  },
  {
    id: "route22",
    slug: "delhi-to-jim-corbett-cab",
    title: "Delhi to Jim Corbett National Park Taxi",
    from: "Delhi NCR",
    to: "Jim Corbett (Ramnagar)",
    distance: "245 km",
    duration: "5.0 Hours",
    startingFare: "₹3,999",
    category: "hill-station",
    heroImage: "/images/Scenic Mountain Road Van Adventure.png",
    description: "Wildlife safari roadtrip to India's oldest national park in Ramnagar, Uttarakhand. Doorstep pickup in Delhi for jungle resort stays and tiger safari zones.",
    highlights: [
      "Direct scenic drive through Gajraula and Kashipur",
      "Dhikala, Bijrani, and Jhirna safari resort drop-offs",
      "High ground clearance SUVs ideal for national park terrain",
    ],
    keyAttractions: ["Corbett Tiger Reserve Safari", "Garjiya Devi Temple", "Corbett Falls", "Kosi River"],
    recommendedFleet: [
      { vehicle: "Maruti Ertiga", type: "Family SUV (6 Seats)", fare: "₹4,699" },
      { vehicle: "Toyota Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹5,999" },
    ],
    faqs: [
      { question: "Can the taxi drive to resorts located inside buffer zones?", answer: "Yes, our experienced drivers can reach all registered luxury resorts along the Kosi River and Ramnagar belt." },
    ]
  },
  {
    id: "route23",
    slug: "char-dham-yatra-cab-package",
    title: "Char Dham Yatra Cab & Bus Package (Uttarakhand)",
    from: "Delhi / Haridwar",
    to: "Yamunotri, Gangotri, Kedarnath, Badrinath",
    distance: "1,600 km Circuit",
    duration: "10-12 Days",
    startingFare: "Custom Pilgrim Tariff",
    category: "pilgrimage",
    heroImage: "/images/ai_dest_haridwar.png",
    description: "Complete sacred Char Dham Yatra covering Yamunotri, Gangotri, Kedarnath, and Badrinath. Veteran mountain drivers, oxygen cylinder assistance, and daily temple coordination.",
    highlights: [
      "10 to 12 day holy Himalayan circuit covering all 4 sacred Dhams",
      "Specialized mountain vehicles (Innova Crysta, Force Urbania & 4x4)",
      "Helipad transfers (Phata, Guptkashi, Sersi) for Kedarnath helicopter darshan",
    ],
    keyAttractions: ["Yamunotri Temple", "Gangotri Temple", "Kedarnath Jyotirlinga", "Badrinath Temple", "Mana Village"],
    recommendedFleet: [
      { vehicle: "Innova Crysta", type: "Hill Terrain SUV (7 Seats)", fare: "Custom Package" },
      { vehicle: "Maharaja Tempo Traveller", type: "1x1 VIP Van (12 Seats)", fare: "Custom Package" },
      { vehicle: "Force Urbania Grand", type: "Mountain Coach (17 Seats)", fare: "Custom Package" },
    ],
    faqs: [
      { question: "What is the best time for Char Dham Yatra?", answer: "The pilgrimage portals (Kapat) open around Akshaya Tritiya (May) and operate through October before Diwali." },
    ]
  },
  {
    id: "route24",
    slug: "delhi-to-vaishno-devi-cab",
    title: "Delhi to Katra (Maa Vaishno Devi) Taxi",
    from: "Delhi NCR",
    to: "Katra (Jammu)",
    distance: "650 km",
    duration: "11.0 Hours",
    startingFare: "₹8,999",
    category: "pilgrimage",
    heroImage: "/images/Golden Journey with Taxiyaa.png",
    description: "Devotional roadtrip to the holy shrine of Mata Vaishno Devi in Katra, Jammu. Comfortable push-back recliner seats and smooth driving via Delhi-Amritsar-Katra expressway.",
    highlights: [
      "Expressway drive via Pathankot and Jammu",
      "Baan Ganga and Katra hotel doorstep drop",
      "24/7 dedicated dispatch for senior citizen pilgrimages",
    ],
    keyAttractions: ["Maa Vaishno Devi Bhawan", "Ardhkuwari Cave", "Bhairon Temple", "Baan Ganga", "Patnitop Excursion"],
    recommendedFleet: [
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹12,499" },
      { vehicle: "Tempo Traveller", type: "Pilgrim Coach (17 Seats)", fare: "₹17,999" },
    ],
    faqs: [
      { question: "How far is the Bhawan trek from the Katra drop point?", answer: "Our cab drops you at your Katra hotel or directly at the Baan Ganga checkpoint where the 12 km trek begins." },
    ]
  },
  {
    id: "route25",
    slug: "bangalore-to-mysore-cab",
    title: "Bangalore to Mysore & Coorg Cab",
    from: "Bangalore",
    to: "Mysore",
    distance: "145 km",
    duration: "2.5 Hours",
    startingFare: "₹2,299",
    category: "expressway",
    heroImage: "/images/route_bangalore_mysore.png",
    description: "Travel smoothly from Bengaluru to the Heritage City of Mysore via the 10-lane Bengaluru-Mysore Access-Controlled Expressway (NH 275).",
    highlights: [
      "Fast 2.5 hour commute via Bangalore-Mysore 10-lane Expressway",
      "Doorstep pickup across Bangalore (Indiranagar, Whitefield, Koramangala)",
      "Mysore Palace & Brindavan Gardens illumination tour stopovers",
    ],
    keyAttractions: ["Mysore Palace", "Chamundi Hill", "Brindavan Gardens", "St. Philomena's Cathedral", "Srirangapatna"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹2,299" },
      { vehicle: "Toyota Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹3,999" },
    ],
    faqs: [
      { question: "Can we extend this trip to Coorg or Ooty?", answer: "Yes! Taxiyaa provides custom South India holiday circuits combining Mysore, Coorg, and Ooty." },
    ]
  },
  {
    id: "route26",
    slug: "chennai-to-pondicherry-cab",
    title: "Chennai to Pondicherry ECR Coastal Cab",
    from: "Chennai",
    to: "Pondicherry",
    distance: "155 km",
    duration: "3.0 Hours",
    startingFare: "₹2,499",
    category: "coastal",
    heroImage: "/images/route_chennai_pondy.png",
    description: "Scenic drive along the picturesque East Coast Road (ECR) from Chennai to French colonial Pondicherry and Auroville.",
    highlights: [
      "Breathtaking Bay of Bengal coastal highway drive on ECR",
      "Mahabalipuram UNESCO shore temple stopover included",
      "White Town French Quarter & Promenade beach resort drops",
    ],
    keyAttractions: ["Promenade Beach", "Auroville", "French Colony (White Town)", "Sri Aurobindo Ashram", "Mahabalipuram"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹2,499" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹3,299" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹4,499" },
    ],
    faqs: [
      { question: "Can the driver stop at Mahabalipuram on the way?", answer: "Yes! Our ECR cab service includes a sightseeing stopover at the famous Mahabalipuram Shore Temple." },
    ]
  },
  {
    id: "route27",
    slug: "ahmedabad-to-udaipur-cab",
    title: "Ahmedabad to Udaipur (Lake City) Taxi",
    from: "Ahmedabad",
    to: "Udaipur",
    distance: "260 km",
    duration: "4.5 Hours",
    startingFare: "₹3,499",
    category: "expressway",
    heroImage: "/images/route_ahm_udaipur.png",
    description: "Comfortable interstate cab service connecting Gujarat commercial hub Ahmedabad with royal Udaipur in Rajasthan via National Highway 48.",
    highlights: [
      "Scenic highway cruise through Aravalli mountain foothills",
      "Lake Pichola, City Palace, and heritage resort doorstep drops",
      "Pickups from Ahmedabad Airport and Gandhinagar",
    ],
    keyAttractions: ["City Palace Udaipur", "Lake Pichola", "Jag Mandir", "Saheliyon Ki Bari", "Fateh Sagar Lake"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹3,499" },
      { vehicle: "Toyota Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹5,299" },
    ],
    faqs: [
      { question: "Is state border tax for Rajasthan included?", answer: "We provide upfront all-inclusive quotes covering the Rajasthan interstate tourist permit." },
    ]
  },
  {
    id: "route28",
    slug: "hyderabad-to-warangal-cab",
    title: "Hyderabad to Warangal Heritage Cab",
    from: "Hyderabad",
    to: "Warangal",
    distance: "150 km",
    duration: "3.0 Hours",
    startingFare: "₹2,499",
    category: "expressway",
    heroImage: "/images/route_hyd_warangal.png",
    description: "Travel back in time to the historic Kakatiya dynasty capital from Hyderabad. Direct highway cabs with AC comfort and courteous chauffeurs.",
    highlights: [
      "Smooth NH 163 highway drive from Hyderabad / Secunderabad",
      "Thousand Pillar Temple & Warangal Fort sightseeing tours",
      "Comfortable sanitized AC Sedans and family SUVs",
    ],
    keyAttractions: ["Thousand Pillar Temple", "Warangal Fort", "Bhadrakali Temple", "Ramappa Temple (UNESCO)", "Pakhal Lake"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹2,499" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹4,299" },
    ],
    faqs: [
      { question: "Can we visit the UNESCO Ramappa Temple during the trip?", answer: "Yes, our custom Warangal packages can include the historic Ramappa Temple at Palampet." },
    ]
  },
  {
    id: "route29",
    slug: "kolkata-to-digha-cab",
    title: "Kolkata to Digha Coastline Cab",
    from: "Kolkata",
    to: "Digha & Mandarmani",
    distance: "180 km",
    duration: "4.0 Hours",
    startingFare: "₹2,799",
    category: "coastal",
    heroImage: "/images/route_kolkata_digha.png",
    description: "Enjoy a weekend beach getaway from Kolkata to New Digha, Old Digha, and Mandarmani beach resorts with reliable doorstep cab service.",
    highlights: [
      "Comfortable drive via Kona Expressway and NH 116B",
      "Doorstep pickup across Kolkata, Howrah, and Salt Lake",
      "Beach resort and Mandarmani sea-beach drop-offs",
    ],
    keyAttractions: ["New Digha Sea Beach", "Mandarmani Beach", "Marine Aquarium", "Udaipur Beach", "Digha Science Centre"],
    recommendedFleet: [
      { vehicle: "Swift Dzire", type: "Sedan (4 Seats)", fare: "₹2,799" },
      { vehicle: "Maruti Ertiga", type: "SUV (6 Seats)", fare: "₹3,599" },
      { vehicle: "Innova Crysta", type: "Luxury SUV (7 Seats)", fare: "₹4,899" },
    ],
    faqs: [
      { question: "Do you provide roundtrip cabs with driver stay in Digha?", answer: "Yes! You can book 2-day or 3-day roundtrip cabs with driver accommodation included." },
    ]
  }
];

export function getRouteBySlug(slug: string): RouteItem | undefined {
  const normalized = slug.toLowerCase();
  return routesData.find(
    (r) =>
      r.slug.toLowerCase() === normalized ||
      r.id.toLowerCase() === normalized
  );
}




