/*
 * Home page sections carried over from the live site (www.taxiyaa.com, the
 * `master` branch) so the redesign drops none of the information that brings
 * visitors in: all services, every vehicle, pilgrimage packages, the cities
 * we drive to, the comparison with cab apps, About, trip guides and the Mumbai
 * pickup areas.
 *
 * Facts and rates come from data/servicesData.ts and data/routesData.ts. The
 * live site's unconfirmed claims stay out until the owner confirms them:
 * corporate client names (LAND-01), named testimonials (owner-todo 2026-11-16
 * #3), "100% verified drivers", "100% guaranteed dispatch", "2-minute
 * dispatch", GPS tracking and uniformed drivers (owner-todo 2026-11-30 #4).
 *
 * Hindi is a DRAFT for review by a fluent speaker (owner-todo 2026-12-01 #9).
 */
import type { Locale } from "@/lib/i18n";

export type ServiceText = { meta: string; title: string; body: string };
export type VehicleSpec = { name: string; type: string; seats: string; bags: string; use: string; rate: string };
export type Package = { tag: string; title: string; body: string; fleet: string; href: string };

const en = {
  services: {
    eyebrow: "Our offerings",
    title: "Every cab & travel service,",
    titleAccent: "one call away.",
    intro: "From local city taxis to intercity outstation cabs, airport drops, luxury vans, buses and pilgrimages.",
    all: "See all services",
    /** null = use the catalog text in data/servicesData.ts unchanged. */
    items: null as Record<string, ServiceText> | null,
  },
  vehicles: {
    title: "Every vehicle, in detail",
    seats: "Seats",
    bags: "Luggage",
    from: "From",
    book: "Book",
    items: [
      { name: "Swift Dzire / Toyota Etios", type: "Executive sedan", seats: "4 passengers", bags: "2–3 large bags", use: "City trips, airport drops and budget outstation trips", rate: "₹12/km" },
      { name: "Maruti Ertiga AC", type: "Family SUV", seats: "6 passengers", bags: "3–4 large bags", use: "Family trips to Pune or Lonavala and group airport drops", rate: "₹15/km" },
      { name: "Toyota Innova Crysta", type: "Premium SUV", seats: "7 passengers", bags: "4–5 large bags", use: "Corporate guests, long highway trips and wedding convoys", rate: "₹18/km" },
      { name: "Force Urbania", type: "Luxury van", seats: "10–17 passengers", bags: "Deep rear boot", use: "Monocoque body and a smooth ride for corporate groups and families", rate: "₹28/km" },
      { name: "Mercedes-Benz / BMW / Fortuner", type: "Luxury car & SUV", seats: "4–7 passengers", bags: "3–4 bags", use: "Groom cars, VIP guests and executive delegations", rate: "₹35/km" },
      { name: "Mini bus", type: "20 / 25 / 35 seats", seats: "20–35 passengers", bags: "Overhead racks & boot", use: "Office staff transport, picnics and family functions", rate: "₹30/km" },
      { name: "Luxury tourist bus & washroom coach", type: "Volvo & restroom coach", seats: "35–52 passengers", bags: "Large luggage hold", use: "Onboard washroom for long pilgrimages and interstate tours", rate: "₹45/km" },
    ] as VehicleSpec[],
  },
  pilgrimage: {
    eyebrow: "Sacred pilgrimage packages",
    title: "Temple tours &",
    titleAccent: "devotional road trips.",
    intro: "Door-to-door pilgrimage packages by cab, tempo traveller or bus, with drivers who know the temple routes.",
    fleet: "Suggested vehicle",
    view: "See the itinerary",
    ask: "Ask for this package",
    message: (title: string) => `Hello Taxiyaa, I'd like a quote for the ${title} package.`,
    more: "All pilgrimage tours",
    items: [
      {
        tag: "Most popular · 2–3 days",
        title: "Ashtavinayak 8-Ganesh temple yatra",
        body: "All 8 Swayambhu Ganesh temples in Maharashtra: Morgaon, Siddhatek, Pali, Mahad, Theur, Lenyadri, Ozar and Ranjangaon.",
        fleet: "Ertiga, Innova Crysta or tempo traveller",
        href: "/routes/mumbai-to-ashtavinayak-tour",
      },
      {
        tag: "Expressway · 1–2 days",
        title: "Shirdi Sai Baba & Shani Shingnapur",
        body: "A smooth drive on the Samruddhi Mahamarg expressway, with an optional stop at the Shani Shingnapur temple.",
        fleet: "Dzire, Ertiga, Innova Crysta or mini bus",
        href: "/routes/mumbai-to-shirdi-taxi",
      },
      {
        tag: "Divine circuit · 3–4 days",
        title: "3 Jyotirlinga road trip",
        body: "Trimbakeshwar, Bhimashankar and Grishneshwar: three of Lord Shiva's Jyotirlingas in Maharashtra, in one trip.",
        fleet: "Innova Crysta, Force Urbania or tempo traveller",
        href: "/routes/mumbai-to-jyotirlinga-circuit",
      },
    ] as Package[],
  },
  routeCategory: { expressway: "Expressway", pilgrimage: "Pilgrimage", "hill-station": "Hill station", coastal: "Coastal" } as Record<string, string>,
  routeHighlights: "Highlights",
  allRoutes: "See all routes",
  cities: {
    eyebrow: "Intercity network",
    title: "Taxiyaa across",
    titleAccent: "major cities.",
    intro: "We pick you up anywhere in Mumbai, Thane and Navi Mumbai, and drive you to cities across Maharashtra, Gujarat, Goa, Madhya Pradesh and South India.",
    groups: [
      { region: "Maharashtra & Mumbai MMR", cities: ["Mumbai suburbs", "Goregaon & Andheri", "BKC & Bandra", "Thane & Kalyan", "Navi Mumbai & Vashi", "Pune & Pimpri", "Lonavala & Khandala", "Nashik & Trimbak", "Shirdi & Rahata", "Kolhapur & Satara"] },
      { region: "West India intercity", cities: ["Surat & Vapi", "Vadodara", "Ahmedabad", "Goa (North & South)", "Silvassa & Daman", "Indore", "Ujjain"] },
      { region: "South & interstate", cities: ["Bengaluru", "Hyderabad", "Chennai", "Belgaum", "Hubli", "Mangalore"] },
    ],
  },
  why: {
    eyebrow: "The Taxiyaa advantage",
    title: "Why choose Taxiyaa over",
    titleAccent: "cab apps.",
    intro: "Pre-booked travel, planned by people, for trips that cannot go wrong.",
    head: ["", "Taxiyaa", "Typical cab apps"],
    rows: [
      ["Fare", "Agreed when you book. No surge at peak hours or in the rain", "Can jump 2–3x at peak hours and in the rain"],
      ["Cancellations", "Your car and driver are booked in advance", "Last-minute driver cancellations"],
      ["The car", "Our own cars, cleaned and maintained by us", "Car condition varies trip to trip"],
      ["Airport", "Pickup and drop planned around your flight, T1 & T2", "Queues at the terminal pickup zone"],
      ["Outstation", "Drivers who know the highways", "Often city-only drivers"],
      ["Support", "Direct phone and WhatsApp, 24 hours", "In-app help tickets"],
    ],
    note: "Compared with app-based ride hailing in general, not any one company.",
  },
  about: {
    eyebrow: "About Taxiyaa Travels",
    title: "Reliable cab travel,",
    titleAccent: "from Goregaon West.",
    paragraphs: [
      "Taxiyaa is a travel company based in Goregaon West, Mumbai. We run car rentals, long-distance outstation taxis, 24/7 Mumbai airport (CSMIA) transfers and group travel in tempo travellers, minibuses and buses.",
      "Unlike ride-hailing apps, you book a car in advance at a fare agreed before the trip. Whether it is a meeting in BKC, an early flight from Terminal 2 or a family weekend in Pune, Lonavala or Goa, one team looks after your trip from the first message to the drop.",
    ],
    points: ["24/7 dispatch desk and phone line", "Our own sedans, Ertigas and Innova Crystas", "Per-km and hourly rates, told upfront", "Outstation trips across Maharashtra, Goa and beyond"],
    facts: [
      { value: "Goregaon W", label: "Headquarters, Mumbai" },
      { value: "24/7", label: "Dispatch desk" },
      { value: "₹0", label: "Surge charges" },
    ],
    more: "More about Taxiyaa",
  },
  guides: {
    eyebrow: "Travel guides",
    title: "Plan your",
    titleAccent: "journey.",
    intro: "Route pages and vehicle guides to help you plan before you book.",
    items: [
      { meta: "Pilgrimage guide", title: "Ashtavinayak yatra from Mumbai", body: "The 8 Ganesh temples, how many days to plan and which vehicle suits your family.", href: "/routes/mumbai-to-ashtavinayak-tour" },
      { meta: "Outstation travel", title: "Mumbai to Pune by cab", body: "Distance, driving time, tolls and fares from sedan to tempo traveller on the expressway.", href: "/routes/mumbai-to-pune-cab" },
      { meta: "Vehicle guide", title: "Tempo traveller or Force Urbania?", body: "Seats, comfort and rates of both vans, for weddings, tours and corporate groups.", href: "/mumbai/tempo-traveller" },
      { meta: "Airport guide", title: "Mumbai airport pickups, T1 & T2", body: "How pickups and drops work at both terminals, and what to share when you book.", href: "/mumbai/airport-taxi" },
    ],
  },
  areas: {
    eyebrow: "Service coverage",
    title: "Serving all of Mumbai.",
    intro: "Doorstep pickup 24/7 across Goregaon, Andheri, Malad, Kandivali, Borivali, Bandra, Juhu, BKC, Powai, Thane, Navi Mumbai and both airport terminals.",
    list: ["Goregaon West & East", "Andheri West & East", "Bandra & BKC", "Malad & Kandivali", "Borivali & Dahisar", "Powai & Kanjurmarg", "Mumbai airport T1 & T2", "Thane & Mulund", "Navi Mumbai & Vashi"],
    hours: "Open 24 hours a day, 365 days a year",
  },
};

export type HomeMoreCopy = typeof en;

const hi: HomeMoreCopy = {
  services: {
    eyebrow: "हमारी सेवाएँ",
    title: "कैब और ट्रैवल की हर सेवा,",
    titleAccent: "बस एक कॉल पर।",
    intro: "शहर में लोकल टैक्सी से लेकर आउटस्टेशन कैब, एयरपोर्ट ड्रॉप, लग्ज़री वैन, बसें और तीर्थ यात्रा तक।",
    all: "सभी सेवाएँ देखें",
    items: {
      "car-rental-local-outstation": { meta: "लोकल और आउटस्टेशन", title: "किराये पर कार, लोकल और आउटस्टेशन", body: "शहर में घंटे के हिसाब से, आउटस्टेशन ट्रिप, बिज़नेस ट्रिप और वन-वे ड्रॉप के लिए आरामदायक, साफ़ और भरोसेमंद कैब।" },
      "airport-rental-car-transfer": { meta: "एयरपोर्ट सर्विस", title: "एयरपोर्ट कैब ट्रांसफ़र", body: "मुंबई एयरपोर्ट (CSMIA) के टर्मिनल 1 और 2 पर आपकी फ़्लाइट के हिसाब से समय पर पिकअप और ड्रॉप।" },
      "bus-tempo-traveller-booking": { meta: "ग्रुप यात्रा", title: "बस / टेम्पो ट्रैवलर बुकिंग", body: "परिवार के कार्यक्रम, कॉर्पोरेट ट्रिप और तीर्थ यात्रा के लिए 12, 17 और 26 सीट वाले टेम्पो ट्रैवलर और मिनी कोच।" },
      "maharaja-tempo-traveller-force-urbania": { meta: "प्रीमियम वैन", title: "फ़ोर्स अर्बेनिया वैन", body: "फ़ोर्स अर्बेनिया, ड्राइवर के साथ: नई, शांत AC वैन जो कार जैसी चलती है, परिवार की ट्रिप, शादी और कॉर्पोरेट ग्रुप के लिए।" },
      "luxury-car-suv-rental": { meta: "अल्ट्रा लग्ज़री", title: "लग्ज़री कार और SUV", body: "Mercedes C/E/S-Class, BMW 3/5/7 Series, Audi Q7, Toyota Fortuner और Toyota Vellfire, ड्राइवर के साथ।" },
      "mini-bus-luxury-bus-hire": { meta: "बड़ी बसें", title: "मिनी बस और लग्ज़री टूरिस्ट बस", body: "इवेंट और टूर के लिए 20 से 52 सीट तक की लग्ज़री बसें, वोल्वो कोच और वॉशरूम वाली बसें।" },
      "pilgrimage-temple-tour-packages": { meta: "तीर्थ यात्रा", title: "तीर्थ और मंदिर यात्रा पैकेज", body: "अष्टविनायक (8 मंदिर), शिरडी साईं बाबा, त्र्यंबकेश्वर, भीमाशंकर और कोल्हापुर के लिए कैब और बस पैकेज।" },
      "flight-air-ticket-booking": { meta: "ट्रैवल सहायता", title: "फ़्लाइट / हवाई टिकट बुकिंग", body: "घरेलू और अंतरराष्ट्रीय हवाई टिकट बुक करने में मदद, साथ में एयरपोर्ट कैब।" },
      "corporate-travel-solutions": { meta: "बिज़नेस ट्रैवल", title: "कॉर्पोरेट ट्रैवल", body: "एग्ज़ीक्यूटिव सेडान, डेलिगेशन के लिए गाड़ियाँ और मासिक बिलिंग के साथ कंपनियों के लिए ट्रैवल।" },
      "employee-transportation": { meta: "रोज़ का आना-जाना", title: "कर्मचारी ट्रांसपोर्ट", body: "ऑफ़िस स्टाफ़ के लिए शिफ़्ट के हिसाब से रूट प्लान की हुई कैब और शटल।" },
      "wedding-event-transportation": { meta: "ख़ास मौके", title: "शादी / इवेंट ट्रांसपोर्ट", body: "दूल्हे की सजी हुई कार, मेहमानों के लिए शटल और पूरे इवेंट के लिए गाड़ियों की व्यवस्था।" },
      "other-customized-services": { meta: "कस्टम यात्रा", title: "दूसरी कस्टम सेवाएँ", body: "छुट्टियों की रोड ट्रिप, तीर्थ यात्रा, रेलवे स्टेशन ड्रॉप और आपके हिसाब से बने ट्रैवल पैकेज।" },
    },
  },
  vehicles: {
    title: "हर गाड़ी की पूरी जानकारी",
    seats: "सीट",
    bags: "सामान",
    from: "शुरुआत",
    book: "बुक करें",
    items: [
      { name: "Swift Dzire / Toyota Etios", type: "एग्ज़ीक्यूटिव सेडान", seats: "4 यात्री", bags: "2–3 बड़े बैग", use: "शहर में आना-जाना, एयरपोर्ट ड्रॉप और कम बजट की आउटस्टेशन ट्रिप", rate: "₹12/km" },
      { name: "Maruti Ertiga AC", type: "फ़ैमिली SUV", seats: "6 यात्री", bags: "3–4 बड़े बैग", use: "पुणे या लोनावला की फ़ैमिली ट्रिप और ग्रुप एयरपोर्ट ड्रॉप", rate: "₹15/km" },
      { name: "Toyota Innova Crysta", type: "प्रीमियम SUV", seats: "7 यात्री", bags: "4–5 बड़े बैग", use: "कॉर्पोरेट मेहमान, लंबी हाईवे यात्रा और शादी का काफ़िला", rate: "₹18/km" },
      { name: "Force Urbania", type: "लग्ज़री वैन", seats: "10–17 यात्री", bags: "पीछे बड़ी डिक्की", use: "कॉर्पोरेट ग्रुप और परिवारों के लिए आरामदायक, स्मूद सफ़र", rate: "₹28/km" },
      { name: "Mercedes-Benz / BMW / Fortuner", type: "लग्ज़री कार और SUV", seats: "4–7 यात्री", bags: "3–4 बैग", use: "दूल्हे की कार, VIP मेहमान और एग्ज़ीक्यूटिव डेलिगेशन", rate: "₹35/km" },
      { name: "मिनी बस", type: "20 / 25 / 35 सीट", seats: "20–35 यात्री", bags: "ऊपर रैक और डिक्की", use: "ऑफ़िस स्टाफ़, पिकनिक और पारिवारिक कार्यक्रम", rate: "₹30/km" },
      { name: "लग्ज़री टूरिस्ट बस और वॉशरूम कोच", type: "वोल्वो और वॉशरूम वाली बस", seats: "35–52 यात्री", bags: "बड़ा लगेज होल्ड", use: "लंबी तीर्थ यात्रा और दूसरे राज्यों के टूर के लिए बस में वॉशरूम", rate: "₹45/km" },
    ],
  },
  pilgrimage: {
    eyebrow: "तीर्थ यात्रा पैकेज",
    title: "मंदिर दर्शन और",
    titleAccent: "धार्मिक यात्राएँ।",
    intro: "कैब, टेम्पो ट्रैवलर या बस से घर से घर तक तीर्थ यात्रा पैकेज, मंदिरों के रास्ते जानने वाले ड्राइवरों के साथ।",
    fleet: "सुझाई गई गाड़ी",
    view: "यात्रा का पूरा प्लान",
    ask: "यह पैकेज पूछें",
    message: (title: string) => `नमस्ते Taxiyaa, मुझे ${title} पैकेज का कोटेशन चाहिए।`,
    more: "सभी तीर्थ यात्राएँ",
    items: [
      {
        tag: "सबसे लोकप्रिय · 2–3 दिन",
        title: "अष्टविनायक 8 गणेश मंदिर यात्रा",
        body: "महाराष्ट्र के सभी 8 स्वयंभू गणेश मंदिर: मोरगाँव, सिद्धटेक, पाली, महड, थेऊर, लेण्याद्री, ओझर और रांजणगाँव।",
        fleet: "अर्टिगा, इनोवा क्रिस्टा या टेम्पो ट्रैवलर",
        href: "/routes/mumbai-to-ashtavinayak-tour",
      },
      {
        tag: "एक्सप्रेसवे · 1–2 दिन",
        title: "शिरडी साईं बाबा और शनि शिंगणापुर",
        body: "समृद्धि महामार्ग एक्सप्रेसवे से आरामदायक सफ़र, चाहें तो शनि शिंगणापुर मंदिर भी।",
        fleet: "डिज़ायर, अर्टिगा, इनोवा क्रिस्टा या मिनी बस",
        href: "/routes/mumbai-to-shirdi-taxi",
      },
      {
        tag: "दिव्य सर्किट · 3–4 दिन",
        title: "3 ज्योतिर्लिंग रोड ट्रिप",
        body: "त्र्यंबकेश्वर, भीमाशंकर और घृष्णेश्वर: महाराष्ट्र के भगवान शिव के तीन ज्योतिर्लिंग, एक ही यात्रा में।",
        fleet: "इनोवा क्रिस्टा, फ़ोर्स अर्बेनिया या टेम्पो ट्रैवलर",
        href: "/routes/mumbai-to-jyotirlinga-circuit",
      },
    ],
  },
  routeCategory: { expressway: "एक्सप्रेसवे", pilgrimage: "तीर्थ यात्रा", "hill-station": "हिल स्टेशन", coastal: "समुद्र किनारा" },
  routeHighlights: "ख़ास जगहें",
  allRoutes: "सभी रूट देखें",
  cities: {
    eyebrow: "इंटरसिटी नेटवर्क",
    title: "Taxiyaa, देश के",
    titleAccent: "बड़े शहरों तक।",
    intro: "हम मुंबई, ठाणे और नवी मुंबई में कहीं से भी पिकअप करते हैं, और महाराष्ट्र, गुजरात, गोवा, मध्य प्रदेश और दक्षिण भारत के शहरों तक ले जाते हैं।",
    groups: [
      { region: "महाराष्ट्र और मुंबई MMR", cities: ["मुंबई उपनगर", "गोरेगाँव और अंधेरी", "BKC और बांद्रा", "ठाणे और कल्याण", "नवी मुंबई और वाशी", "पुणे और पिंपरी", "लोनावला और खंडाला", "नाशिक और त्र्यंबक", "शिरडी और राहाता", "कोल्हापुर और सातारा"] },
      { region: "पश्चिम भारत", cities: ["सूरत और वापी", "वडोदरा", "अहमदाबाद", "गोवा (उत्तर और दक्षिण)", "सिलवासा और दमन", "इंदौर", "उज्जैन"] },
      { region: "दक्षिण और दूसरे राज्य", cities: ["बेंगलुरु", "हैदराबाद", "चेन्नई", "बेलगाम", "हुबली", "मंगलौर"] },
    ],
  },
  why: {
    eyebrow: "Taxiyaa क्यों",
    title: "कैब ऐप की जगह",
    titleAccent: "Taxiyaa क्यों?",
    intro: "पहले से बुक की गई यात्रा, जिसे लोग प्लान करते हैं, उन सफ़रों के लिए जिनमें गड़बड़ नहीं चल सकती।",
    head: ["", "Taxiyaa", "आम कैब ऐप"],
    rows: [
      ["किराया", "बुकिंग के समय तय। भीड़ के समय या बारिश में सर्ज नहीं", "भीड़ के समय और बारिश में 2–3 गुना तक"],
      ["कैंसिलेशन", "आपकी गाड़ी और ड्राइवर पहले से बुक", "आख़िरी समय पर ड्राइवर का कैंसिल करना"],
      ["गाड़ी", "हमारी अपनी गाड़ियाँ, हम ही साफ़ और मेंटेन करते हैं", "हर बार गाड़ी की हालत अलग"],
      ["एयरपोर्ट", "आपकी फ़्लाइट के हिसाब से पिकअप-ड्रॉप, T1 और T2", "टर्मिनल पर पिकअप के लिए लाइन"],
      ["आउटस्टेशन", "हाईवे जानने वाले ड्राइवर", "अक्सर सिर्फ़ शहर में चलाने वाले ड्राइवर"],
      ["मदद", "सीधा फ़ोन और WhatsApp, 24 घंटे", "ऐप में हेल्प टिकट"],
    ],
    note: "यह तुलना आम तौर पर ऐप वाली टैक्सी सेवाओं से है, किसी एक कंपनी से नहीं।",
  },
  about: {
    eyebrow: "Taxiyaa Travels के बारे में",
    title: "भरोसेमंद कैब सफ़र,",
    titleAccent: "गोरेगाँव वेस्ट से।",
    paragraphs: [
      "Taxiyaa गोरेगाँव वेस्ट, मुंबई की एक ट्रैवल कंपनी है। हम किराये पर कार, लंबी दूरी की आउटस्टेशन टैक्सी, 24/7 मुंबई एयरपोर्ट (CSMIA) ट्रांसफ़र और टेम्पो ट्रैवलर, मिनी बस और बसों से ग्रुप यात्रा कराते हैं।",
      "राइड-हेलिंग ऐप से अलग, यहाँ आप गाड़ी पहले से बुक करते हैं और किराया यात्रा से पहले तय होता है। BKC में मीटिंग हो, टर्मिनल 2 से सुबह की फ़्लाइट हो या पुणे, लोनावला या गोवा में फ़ैमिली वीकेंड, पहले मैसेज से ड्रॉप तक एक ही टीम आपकी यात्रा संभालती है।",
    ],
    points: ["24/7 बुकिंग डेस्क और फ़ोन लाइन", "हमारी अपनी सेडान, अर्टिगा और इनोवा क्रिस्टा", "प्रति किमी और घंटे के रेट, पहले से बताए हुए", "महाराष्ट्र, गोवा और आगे तक आउटस्टेशन ट्रिप"],
    facts: [
      { value: "गोरेगाँव W", label: "मुख्य ऑफ़िस, मुंबई" },
      { value: "24/7", label: "बुकिंग डेस्क" },
      { value: "₹0", label: "सर्ज चार्ज" },
    ],
    more: "Taxiyaa के बारे में और (English)",
  },
  guides: {
    eyebrow: "ट्रैवल गाइड",
    title: "अपनी यात्रा",
    titleAccent: "प्लान करें।",
    intro: "बुकिंग से पहले प्लान करने में मदद के लिए रूट पेज और गाड़ियों की गाइड।",
    items: [
      { meta: "तीर्थ यात्रा गाइड", title: "मुंबई से अष्टविनायक यात्रा", body: "8 गणेश मंदिर, कितने दिन रखें और आपके परिवार के लिए कौन-सी गाड़ी सही है।", href: "/routes/mumbai-to-ashtavinayak-tour" },
      { meta: "आउटस्टेशन", title: "मुंबई से पुणे कैब", body: "एक्सप्रेसवे पर दूरी, समय, टोल और सेडान से टेम्पो ट्रैवलर तक के किराये।", href: "/routes/mumbai-to-pune-cab" },
      { meta: "गाड़ी गाइड", title: "टेम्पो ट्रैवलर या फ़ोर्स अर्बेनिया?", body: "शादी, टूर और कॉर्पोरेट ग्रुप के लिए दोनों वैन की सीटें, आराम और रेट।", href: "/mumbai/tempo-traveller" },
      { meta: "एयरपोर्ट गाइड", title: "मुंबई एयरपोर्ट पिकअप, T1 और T2", body: "दोनों टर्मिनल पर पिकअप और ड्रॉप कैसे होता है, और बुकिंग के समय क्या बताएँ।", href: "/mumbai/airport-taxi" },
    ],
  },
  areas: {
    eyebrow: "सर्विस एरिया",
    title: "पूरे मुंबई में सेवा।",
    intro: "गोरेगाँव, अंधेरी, मलाड, कांदिवली, बोरीवली, बांद्रा, जुहू, BKC, पवई, ठाणे, नवी मुंबई और एयरपोर्ट के दोनों टर्मिनल पर 24/7 घर से पिकअप।",
    list: ["गोरेगाँव वेस्ट और ईस्ट", "अंधेरी वेस्ट और ईस्ट", "बांद्रा और BKC", "मलाड और कांदिवली", "बोरीवली और दहिसर", "पवई और कांजुरमार्ग", "मुंबई एयरपोर्ट T1 और T2", "ठाणे और मुलुंड", "नवी मुंबई और वाशी"],
    hours: "साल के 365 दिन, 24 घंटे खुला",
  },
};

export const homeMoreCopy: Record<Locale, HomeMoreCopy> = { en, hi };
