export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  priceLabel?: string;
  badge?: string;
  featured?: boolean;
  highlight?: boolean;
  icon:
    | "flame"
    | "wrench"
    | "shield-check"
    | "sparkles"
    | "thermometer"
    | "siren";
  image: string;
  imageAlt: string;
  fullDescription: string;
  includes: string[];
  warrantyNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  area: string;
  category: "Boiler Installs" | "Repairs" | "Servicing" | "Radiators";
  image: string;
  imageAlt: string;
  aspect: "tall" | "wide" | "square";
  summary: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  area: string;
  rating: number;
  date: string;
  service: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteData = {
  // =========================================================================
  // BUSINESS & CONTACT DETAILS (Update these with your real company details)
  // =========================================================================
  business: {
    name: "ASA Heating",
    legalName: "ASA Heating Ltd", // REPLACE WITH YOUR REGISTERED COMPANY NAME
    tagline: "Stockport's Trusted Boiler & Heating Engineers",
    establishedYear: 2012, // REPLACE WITH YOUR FOUNDING YEAR
    founderName: "Andrew Ashworth", // REPLACE WITH OWNER NAME
    founderRole: "Founder & Lead Gas Safe Engineer",
    gasSafeNumber: "648291", // REPLACE WITH YOUR GAS SAFE REGISTRATION NUMBER
    companyNumber: "14829104", // REPLACE WITH YOUR COMPANIES HOUSE NUMBER
    phoneDisplay: "+44 7784 680468", // REPLACE WITH YOUR REAL PHONE NUMBER
    phoneHref: "tel:+447784680468", // REPLACE WITH YOUR REAL TEL LINK
    whatsappNumber: "447784680468", // REPLACE WITH YOUR WHATSAPP NUMBER (no + or spaces)
    email: "hello@asaheating.co.uk", // REPLACE WITH YOUR REAL EMAIL
    address: "148 Buxton Road, Stockport, SK2 6EY", // REPLACE WITH YOUR REAL ADDRESS
    openingHoursDisplay: "Mon–Sat: 7:30am – 8:00pm · 24/7 Emergency Call-Outs",
    googleRating: "5.0",
    googleReviewCount: 184, // REPLACE WITH REAL GOOGLE REVIEW COUNT
    googleReviewsUrl: "https://www.google.com/maps/search/ASA+Heating+Stockport",
    siteUrl: "https://www.asaheating.co.uk",
    serviceAreaTitle: "Stockport & Greater Manchester",
  },

  // =========================================================================
  // NAVIGATION
  // =========================================================================
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#reviews" },
    { label: "Our Work", href: "#our-work" },
    { label: "Areas", href: "#areas" },
    { label: "Contact", href: "#quote-form" },
  ],

  // =========================================================================
  // HERO SECTION
  // =========================================================================
  hero: {
    reviewBadge: "5.0 on Google · 184+ local reviews",
    h1: "Stockport's Trusted Boiler & Heating Engineers",
    subheading:
      "Boiler servicing, repairs and landlord gas safety certificates, handled by Gas Safe registered engineers. Same-day call-outs, fixed upfront prices, no hidden fees.",
    primaryCta: "Book a Service",
    secondaryCtaPrefix: "Call",
    image: "/images/hero-engineer.jpg",
    imageAlt:
      "ASA Heating Gas Safe registered engineer servicing a modern white combi boiler in a Stockport home",
    emergencyCardText:
      "Boiler not working? Same-day emergency call-outs across Stockport",
    counterValue: 2400,
    counterSuffix: "+",
    counterLabel: "boilers serviced across Stockport",
    trustBadges: [
      { label: "Gas Safe Registered", sublabel: "Reg. 648291" },
      { label: "Which? Trusted Trader", sublabel: "Endorsed local pro" },
      { label: "Fully Insured", sublabel: "£5m public liability" },
      { label: "12-Month Guarantee", sublabel: "On all repairs" },
    ],
  },

  // =========================================================================
  // QUICK QUOTE FORM
  // =========================================================================
  quoteForm: {
    heading: "Get your free quote in 60 seconds",
    reassurance:
      "No spam. We reply within 1 hour during working hours.",
    serviceOptions: [
      "Boiler Service",
      "Boiler Repair",
      "Landlord Gas Safety Certificate (CP12)",
      "Boiler Installation",
      "Central Heating",
      "Gas Leak / Emergency",
      "Other",
    ],
  },

  // =========================================================================
  // TRUST STRIP STATS & MANUFACTURER LOGOS
  // =========================================================================
  stats: [
    { value: 14, suffix: "+", label: "Years Experience", isStaticText: false },
    { value: 2400, suffix: "+", label: "Happy Customers", isStaticText: false },
    { value: 5.0, decimals: 1, suffix: "★", label: "Google Rating", isStaticText: false },
    { value: 0, suffix: "", label: "Same-Day Call-Outs", staticText: "Same-Day", isStaticText: true },
  ],
  accreditations: [
    { name: "Gas Safe Register", tag: "Certified" },
    { name: "Worcester Bosch", tag: "Accredited" },
    { name: "Vaillant", tag: "Advance Installer" },
    { name: "Ideal Heating", tag: "Approved" },
    { name: "Baxi", tag: "Works Partner" },
    { name: "Viessmann", tag: "Trained" },
  ],

  // =========================================================================
  // SERVICES (2 large featured + 4 smaller cards)
  // =========================================================================
  services: [
    {
      slug: "boiler-servicing",
      title: "Boiler Servicing",
      shortTitle: "Boiler Servicing",
      description:
        "Annual service to keep your boiler safe, efficient and your manufacturer warranty valid.",
      priceLabel: "From £75", // REPLACE WITH YOUR SERVICE PRICE
      badge: "Most Popular",
      featured: true,
      icon: "flame",
      image: "/images/work-service.jpg",
      imageAlt: "Annual gas boiler servicing with flue gas analyser in Stockport",
      fullDescription:
        "Our thorough 28-point annual boiler service inspects combustion efficiency, safety devices, seals, flue integrity, and magnetic filters to keep your heating running smoothly and protect your warranty.",
      includes: [
        "Full flue gas combustion analysis and safety check",
        "Magnetic system filter clean and pressure top-up",
        "Burner, heat exchanger and condensate trap inspection",
        "Digital service record & benchmark logbook update",
      ],
      warrantyNote: "Manufacturer warranty compliant · Fixed £75 upfront price",
    },
    {
      slug: "boiler-repairs",
      title: "Boiler Repairs",
      shortTitle: "Boiler Repairs",
      description:
        "Fast fault-finding and repairs on all major brands, often fixed on our very first visit.",
      priceLabel: "Fixed call-out",
      badge: "Same-Day Available",
      featured: true,
      icon: "wrench",
      image: "/images/work-repair.jpg",
      imageAlt: "Gas Safe engineer diagnosing and repairing a boiler fault in Stockport",
      fullDescription:
        "Woken up to an error code, leaking pipe or cold radiators? Our vans carry common Worcester, Vaillant, Ideal and Baxi parts so we can diagnose and fix most breakdowns on the spot.",
      includes: [
        "Accurate diagnostic fault-finding with upfront repair quote",
        "Genuine manufacturer replacement parts",
        "No fix, no hidden surprise charges",
        "12-month guarantee on all parts and labour",
      ],
      warrantyNote: "Backed by our 12-month parts & labour repair guarantee",
    },
    {
      slug: "landlord-gas-safety-cp12",
      title: "Landlord Gas Safety Certificates (CP12)",
      shortTitle: "Landlord CP12",
      description:
        "Legally required annual gas safety checks for Stockport landlords and letting agents.",
      priceLabel: "From £65",
      featured: false,
      icon: "shield-check",
      image: "/images/about-customer.jpg",
      imageAlt: "Landlord CP12 gas safety inspection in a Stockport rental property",
      fullDescription:
        "Stay compliant with UK gas safety regulations without the hassle. We coordinate directly with tenants, carry out thorough appliance checks, and email your digital CP12 certificate the same day.",
      includes: [
        "Inspection of boiler, gas hob, pipework and flue",
        "Same-day PDF CP12 certificate emailed directly",
        "Optional annual boiler service bundle discount",
        "Automatic annual renewal reminders",
      ],
      warrantyNote: "Multi-property rates available for local landlords",
    },
    {
      slug: "boiler-installation",
      title: "Boiler Installation",
      shortTitle: "Boiler Installation",
      description:
        "Energy-efficient new boilers fitted neatly with up to 12-year manufacturer warranty.",
      priceLabel: "Up to 12-yr warranty",
      featured: false,
      icon: "sparkles",
      image: "/images/work-combi-install.jpg",
      imageAlt: "New high-efficiency combi boiler installation in Stockport",
      fullDescription:
        "Upgrade an ageing, inefficient boiler to an A-rated Worcester Bosch, Vaillant or Ideal system. We include chemical flush, magnetic filter, smart thermostat options and Gas Safe registration.",
      includes: [
        "Free home survey and fixed written quotation",
        "System flush, magnetic filter & scale reducer included",
        "Smart thermostat setup (Hive, Nest, Tado)",
        "Old boiler removed and recycled responsibly",
      ],
      warrantyNote: "Up to 12-year manufacturer parts & labour warranty",
    },
    {
      slug: "central-heating-radiators",
      title: "Central Heating & Radiators",
      shortTitle: "Heating & Radiators",
      description:
        "Power flushing, new radiator installations, TRVs, and stubborn cold spots fixed.",
      featured: false,
      icon: "thermometer",
      image: "/images/work-radiator.jpg",
      imageAlt: "Modern anthracite designer radiator installed in Stockport living room",
      fullDescription:
        "From noisy pipes and cold bottom radiators to full designer radiator upgrades and system balancing, we restore even, quiet warmth throughout every room.",
      includes: [
        "Full system power flushing to clear black sludge",
        "Designer, column & standard radiator installations",
        "Thermostatic radiator valves (TRVs) & balancing",
        "Motorised zone valves, pumps and smart controls",
      ],
      warrantyNote: "Clean dust-sheet protection on carpets and flooring",
    },
    {
      slug: "emergency-call-outs",
      title: "Emergency Call-Outs",
      shortTitle: "Emergency Call-Outs",
      description:
        "No heat, no hot water, or suspected gas leak? We'll get to you fast across Stockport.",
      badge: "Priority Response",
      featured: false,
      highlight: true,
      icon: "siren",
      image: "/images/about-van.jpg",
      imageAlt: "ASA Heating emergency response van in Stockport",
      fullDescription:
        "Heating emergencies never wait for a convenient moment. Call us directly to speak with a qualified Stockport engineer — not an out-of-area call centre.",
      includes: [
        "Direct line to a local Stockport Gas Safe engineer",
        "Rapid response across SK1–SK8 & South Manchester",
        "Safe isolation and make-safe checks for gas leaks",
        "Transparent emergency call-out pricing agreed upfront",
      ],
      warrantyNote: "Engineers available today for urgent Stockport call-outs",
    },
  ] satisfies ServiceItem[],

  // =========================================================================
  // ABOUT US
  // =========================================================================
  about: {
    eyebrow: "ABOUT ASA HEATING",
    heading: "Local engineers who treat your home like their own",
    paragraphs: [
      "Founded in Stockport in 2012, ASA Heating is a family-run team built on a simple promise: turn up when we say we will, give honest advice without pushy upselling, and leave your home spotless.",
      "Whether it's a routine boiler service in Bramhall or an urgent winter breakdown in Heaton Moor, you deal directly with friendly, Gas Safe registered engineers your neighbours already trust.",
    ],
    checklist: [
      "Gas Safe registered engineers",
      "Fully insured & DBS checked",
      "Fixed prices quoted upfront",
      "We clean up after every job",
    ],
    badgeText: "Est. 2012 · Family-run",
    images: [
      {
        src: "/images/about-van.jpg",
        alt: "ASA Heating service van parked on a leafy Stockport street",
      },
      {
        src: "/images/about-customer.jpg",
        alt: "ASA Heating engineer explaining smart heating controls to a Stockport homeowner",
      },
      {
        src: "/images/about-tools.jpg",
        alt: "Precision copper pipework and Gas Safe diagnostic tools on a clean dust sheet",
      },
    ],
    founderAvatar: "/images/founder-avatar.jpg",
    ctaLabel: "Meet the team",
  },

  // =========================================================================
  // WHY CHOOSE US (Dark Navy 3x2 grid)
  // =========================================================================
  whyChooseUs: {
    heading: "Why Stockport homeowners choose ASA",
    subheading:
      "No call centres, no inflated quotes, and no muddy footprints. Just dependable local heating care.",
    items: [
      {
        title: "Same-day appointments",
        description:
          "Local Stockport vans mean we can reach most SK postcodes quickly when your heating lets you down.",
        icon: "clock",
      },
      {
        title: "Upfront, fixed pricing: no surprises",
        description:
          "We agree the full cost before lifting a spanner — zero hidden extras or sneaky hourly padding.",
        icon: "receipt",
      },
      {
        title: "Gas Safe registered & fully insured",
        description:
          "Every engineer carries an official Gas Safe ID card and £5m public liability cover for total peace of mind.",
        icon: "shield",
      },
      {
        title: "12-month guarantee on all repairs",
        description:
          "We stand behind every part and repair we carry out with a clear, written 12-month workmanship guarantee.",
        icon: "award",
      },
      {
        title: "All major boiler brands covered",
        description:
          "Experienced across Worcester Bosch, Vaillant, Ideal, Baxi, Viessmann, Glow-worm and Potterton.",
        icon: "wrench",
      },
      {
        title: "5-star rated on Google",
        description:
          "Recommended by over 180 local households and landlords across Stockport & Greater Manchester.",
        icon: "star",
      },
    ],
  },

  // =========================================================================
  // HOW IT WORKS (3-step process)
  // =========================================================================
  howItWorks: {
    eyebrow: "SIMPLE PROCESS",
    heading: "Booking takes less than a minute",
    steps: [
      {
        step: "01",
        title: "Call or request a quote online",
        description:
          "Fill in our 60-second form or tap to call us directly. Tell us your postcode and what's going on.",
      },
      {
        step: "02",
        title: "We confirm a time that suits you",
        description:
          "We reply within 1 hour with a clear fixed price and an arrival slot — plus a courtesy call on our way.",
      },
      {
        step: "03",
        title: "Engineer arrives, fixes it, you're warm again",
        description:
          "Our Gas Safe engineer completes the work cleanly, tests safety, and leaves everything tidy.",
      },
    ],
  },

  // =========================================================================
  // OUR WORK / GALLERY + BEFORE/AFTER SLIDER
  // =========================================================================
  gallery: {
    eyebrow: "RECENT JOBS",
    heading: "Work we're proud of",
    beforeAfter: {
      title: "Full Combi Conversion & Copper Repipe · Cheadle Hulme",
      subtitle:
        "Drag the handle to compare the dated 1990s open-vent boiler with the clean Worcester Bosch Greenstar installation.",
      beforeImage: "/images/before-boiler.jpg",
      beforeAlt: "Old dated boiler with messy pipework before replacement in Cheadle Hulme",
      afterImage: "/images/after-boiler.jpg",
      afterAlt: "Brand new sleek white combi boiler with neat copper pipes installed in Cheadle Hulme",
    },
    projects: [
      {
        id: "proj-1",
        title: "Worcester Bosch Greenstar 4000 install",
        area: "Bramhall",
        category: "Boiler Installs",
        image: "/images/work-combi-install.jpg",
        imageAlt: "Worcester Bosch combi boiler installation in Bramhall, Stockport",
        aspect: "tall",
        summary: "Replaced an 18-year-old boiler with neat copper pipework, magnetic filter, and Hive smart thermostat.",
      },
      {
        id: "proj-2",
        title: "Same-day diverter valve & pressure fix",
        area: "Heaton Moor",
        category: "Repairs",
        image: "/images/work-repair.jpg",
        imageAlt: "Boiler diagnostic and diverter valve repair in Heaton Moor, Stockport",
        aspect: "wide",
        summary: "Restored hot water within two hours of the customer's morning call-out with genuine OEM parts.",
      },
      {
        id: "proj-3",
        title: "Annual service & flue gas analysis",
        area: "Hazel Grove",
        category: "Servicing",
        image: "/images/work-service.jpg",
        imageAlt: "Annual boiler service and flue gas check in Hazel Grove, Stockport",
        aspect: "square",
        summary: "Full 28-point safety inspection, magnetic filter flush, and digital benchmark update.",
      },
      {
        id: "proj-4",
        title: "Anthracite vertical column radiators",
        area: "Didsbury",
        category: "Radiators",
        image: "/images/work-radiator.jpg",
        imageAlt: "Modern anthracite vertical radiator fitted in Didsbury",
        aspect: "tall",
        summary: "Fitted three architectural column radiators and balanced the whole downstairs heating loop.",
      },
      {
        id: "proj-5",
        title: "Vaillant ecoTEC Plus utility upgrade",
        area: "Cheadle Hulme",
        category: "Boiler Installs",
        image: "/images/after-boiler.jpg",
        imageAlt: "Vaillant combi boiler installation in a Cheadle Hulme utility cupboard",
        aspect: "wide",
        summary: "Clean cupboard relocation with precision soldered copper runs and 10-year manufacturer warranty.",
      },
      {
        id: "proj-6",
        title: "Smart thermostat & homeowner handover",
        area: "Marple",
        category: "Servicing",
        image: "/images/about-customer.jpg",
        imageAlt: "Engineer demonstrating smart heating controls to a customer in Marple",
        aspect: "square",
        summary: "Paired annual service with programmable smart controls to trim heating bills by 18%.",
      },
      {
        id: "proj-7",
        title: "Precision copper manifold & valves",
        area: "Poynton",
        category: "Repairs",
        image: "/images/about-tools.jpg",
        imageAlt: "Clean copper heating pipework and brass valves in Poynton",
        aspect: "wide",
        summary: "Rebuilt leaking isolation valves and fitted new brass drain cocks with zero carpet disruption.",
      },
      {
        id: "proj-8",
        title: "Power flush & hallway designer rads",
        area: "Romiley",
        category: "Radiators",
        image: "/images/work-powerflush.jpg",
        imageAlt: "Newly flushed central heating and modern hallway radiator in Romiley",
        aspect: "square",
        summary: "Cleared black magnetite sludge across 11 radiators and fitted matching chrome TRVs.",
      },
    ] satisfies ProjectItem[],
  },

  // =========================================================================
  // TESTIMONIALS
  // REPLACE WITH REAL GOOGLE REVIEWS
  // =========================================================================
  testimonials: {
    heading: "Don't just take our word for it",
    // REPLACE WITH REAL GOOGLE REVIEWS
    reviews: [
      {
        id: "rev-1",
        name: "Sarah",
        area: "Cheadle Hulme",
        rating: 5,
        date: "2 weeks ago",
        service: "Emergency Boiler Repair",
        quote:
          "Woke up to a freezing house and an error code on our Vaillant. Andrew arrived by 11am, diagnosed a failed sensor straight away and had the part in the van. Honest price, spotless work.",
      },
      {
        id: "rev-2",
        name: "David",
        area: "Bramhall",
        rating: 5,
        date: "1 month ago",
        service: "New Boiler Installation",
        quote:
          "ASA fitted a new Worcester Bosch combi for us. Dust sheets everywhere, copper pipework looks like a work of art, and they talked us through the smart thermostat before leaving.",
      },
      {
        id: "rev-3",
        name: "Claire",
        area: "Heaton Moor",
        rating: 5,
        date: "1 month ago",
        service: "Annual Boiler Service",
        quote:
          "Been using ASA Heating for four years now. Always polite, punctual and never try to upsell things you don't need. Wouldn't trust anyone else with our heating.",
      },
      {
        id: "rev-4",
        name: "Mark",
        area: "Hazel Grove",
        rating: 5,
        date: "2 months ago",
        service: "Landlord CP12 Certificates",
        quote:
          "We use ASA for three rental properties around Stockport. They liaise directly with tenants, turn up on time and email the CP12 certificates the same afternoon.",
      },
      {
        id: "rev-5",
        name: "Priya",
        area: "Didsbury",
        rating: 5,
        date: "3 months ago",
        service: "Power Flush & Radiators",
        quote:
          "Half our downstairs radiators were stone cold at the bottom. After a thorough power flush and two new valves, every single room heats up in ten minutes.",
      },
      {
        id: "rev-6",
        name: "Tom",
        area: "Marple",
        rating: 5,
        date: "3 months ago",
        service: "Boiler Breakdown",
        quote:
          "Fixed our leaking Ideal boiler on the first visit when another company told us we needed a whole new boiler. Refreshingly honest local engineers.",
      },
    ] satisfies ReviewItem[],
  },

  // =========================================================================
  // AREAS WE COVER
  // =========================================================================
  areas: {
    heading: "Covering Stockport & surrounding areas",
    subheading:
      "Based in Stockport, our vans are out every day across SK1–SK8 and South Manchester — keeping response times fast and call-out fees fair.",
    locations: [
      "Stockport",
      "Bramhall",
      "Cheadle",
      "Cheadle Hulme",
      "Hazel Grove",
      "Marple",
      "Romiley",
      "Bredbury",
      "Heaton Moor",
      "Heaton Chapel",
      "Edgeley",
      "Offerton",
      "Poynton",
      "Didsbury",
      "Denton",
      "Hyde",
    ],
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=-2.2650%2C53.3500%2C-2.0600%2C53.4500&layer=mapnik&marker=53.4083%2C-2.1494",
    googleMapEmbedUrl:
      "https://maps.google.com/maps?q=Stockport%2C%20Greater%20Manchester%2C%20UK&t=&z=12&ie=UTF8&iwloc=&output=embed",
  },

  // =========================================================================
  // FAQ
  // =========================================================================
  faqs: [
    {
      question: "How often should my boiler be serviced?",
      answer:
        "Gas Safe Register and all major boiler manufacturers recommend servicing your boiler once every 12 months. An annual service keeps your boiler running safely and efficiently, reduces energy bills, spots worn seals early, and is required to keep most manufacturer warranties valid.",
    },
    {
      question: "How much does a boiler service cost?",
      answer:
        "A standard annual gas boiler service with ASA Heating starts from £75 (fixed price, no hidden extras). This includes a 28-point safety check, flue gas analysis, magnetic filter clean, and an official digital service record. If you combine a service with a Landlord CP12 certificate, we offer a discounted bundle rate.",
    },
    {
      question: "What is a landlord gas safety certificate (CP12)?",
      answer:
        "A CP12 (Landlord Gas Safety Record) is a legal requirement under the Gas Safety (Installation and Use) Regulations 1998. Landlords must arrange an annual inspection of all gas appliances, flues, and pipework in rental properties by a Gas Safe registered engineer. We provide same-day digital PDF certificates for landlords and letting agents across Stockport.",
    },
    {
      question: "Do you offer same-day boiler repairs?",
      answer:
        "Yes. Because our engineers are based right here in Stockport, we keep slots free every day for urgent no-heating or no-hot-water breakdowns. We carry common replacement components for Worcester Bosch, Vaillant, Ideal, and Baxi boilers so most faults are resolved on the first visit.",
    },
    {
      question: "Which boiler brands do you work on?",
      answer:
        "We service and repair all major UK domestic boiler brands, including Worcester Bosch, Vaillant, Ideal, Baxi, Viessmann, Glow-worm, Potterton, Alpha, and Main. For new installations, we're accredited installers offering extended manufacturer warranties of up to 12 years.",
    },
    {
      question: "Are your engineers Gas Safe registered?",
      answer:
        "Yes — every engineer at ASA Heating is Gas Safe registered (Reg. 648291), fully insured with £5m public liability cover, and DBS checked. We're always happy to show our Gas Safe ID card on your doorstep before starting any work.",
    },
    {
      question: "What areas do you cover?",
      answer:
        "We cover all of Stockport and surrounding Greater Manchester and Cheshire neighbourhoods, including Bramhall, Cheadle, Cheadle Hulme, Hazel Grove, Marple, Romiley, Bredbury, Heaton Moor, Heaton Chapel, Edgeley, Offerton, Poynton, Didsbury, Denton, and Hyde.",
    },
  ] satisfies FaqItem[],
};
