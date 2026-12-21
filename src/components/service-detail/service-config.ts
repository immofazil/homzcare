export interface ServicePackage {
  name: string;
  tag?: string;
  popular?: boolean;
  price: string;
  period?: string;
  description: string;
  features: string[];
}

export interface ServiceVisualConfig {
  accent: string;
  cluster?: any;
  [key: string]: any;
}

export interface ServiceMezanConfig {
  slug: string;
  accent: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  heroImageAlt: string;
  aboutEyebrow: string;
  aboutTitle: string;
  aboutParagraph: string;
  aboutPhoto1: string;
  aboutPhoto2: string;
  stat1: { number: string; label: string };
  stat2: { number: string; label: string };
  features: { title: string; desc: string }[];
  idealEyebrow: string;
  idealTitle: string;
  idealDescription: string;
  scopeCards: {
    title: string;
    description: string;
    image: string;
    alt: string;
  }[];
  darkEyebrow: string;
  darkTitle: string;
  darkDescription: string;
  statsRow: { number: string; label: string }[];
  galleryPhotos: { url: string; alt: string; title: string }[];
  packagesTitle: string;
  packagesSubtitle: string;
  packages: ServicePackage[];
  faqPhoto: string;
  faqPhotoAlt: string;
  fastBookingPhoto: string;
}

export const SERVICE_MEZAN_CONFIGS: Record<string, ServiceMezanConfig> = {
  "cctv-surveillance": {
    slug: "cctv-surveillance",
    accent: "#0D9488",
    heroHeadline: "Licensed 4K CCTV Security Systems Across Dubai.",
    heroSubheadline: "SIRA-aligned installation, 24/7 continuous NVR storage, zero exposed cabling, and crystal-clear mobile live streaming for Dubai villas and businesses.",
    heroImage: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1200&q=80&auto=format&fit=crop",
    heroImageAlt: "Certified security technician testing high-definition CCTV camera optics",
    aboutEyebrow: "24/7 SIRA ALIGNED DISPATCH",
    aboutTitle: "Home & Business CCTV Installation Services",
    aboutParagraph: "Homzcare delivers certified residential and commercial surveillance solutions across Dubai. From perimeter boundary protection to server room access, our licensed engineers ensure zero blind spots with ultra-durable solid copper Cat6 cabling.",
    aboutPhoto1: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80&auto=format&fit=crop",
    aboutPhoto2: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&q=80&auto=format&fit=crop",
    stat1: { number: "560+", label: "CCTV Systems Installed" },
    stat2: { number: "100%", label: "SIRA Standards Compliant" },
    features: [
      {
        title: "Earliest Consultation",
        desc: "Same-day on-site security assessments and villa perimeter blind-spot mapping across Dubai communities.",
      },
      {
        title: "Customized Hardware",
        desc: "Ultra HD 4K optics, full-color night vision, and weatherproof IP67 enclosures built for 50°C summer heat.",
      },
      {
        title: "Affordable Pricing",
        desc: "Transparent itemized hardware quotations with no hidden cabling fees or monthly monitoring surcharges.",
      },
      {
        title: "All-In-One Service",
        desc: "Full hardware supply, concealed UPVC conduit installation, mobile app syncing, and 12-month direct warranty.",
      },
    ],
    idealEyebrow: "OUR SCOPE",
    idealTitle: "Ideal Surveillance Solutions for Every Property",
    idealDescription: "Whether you need unobtrusive high-rise entrance coverage or multi-acre luxury villa perimeter security, our technical setups are engineered for continuous reliability.",
    scopeCards: [
      {
        title: "Symmetrical Wall-Mounted Cameras",
        description: "Multi-point precision aligned camera arrays with concealed UPVC conduits and tamper-proof mounting on architectural masonry.",
        image: "/services/cctv-surveillance/use-case-1.jpg",
        alt: "Array of CCTV security cameras mounted in symmetrical grid on textured wall",
      },
      {
        title: "4K Night Vision Infrared Optics",
        description: "Long-range IR bullet cameras with high-aperture low-light sensors ensuring clear perimeter surveillance in zero-lux environments.",
        image: "/services/cctv-surveillance/use-case-2.jpg",
        alt: "Outdoor 4K night vision surveillance camera with glowing infrared ring overlooking Dubai",
      },
      {
        title: "Centralized Monitoring Command",
        description: "Multi-screen operations console delivering unified live views, PTZ joystick controls, and synchronized playback across property zones.",
        image: "/services/cctv-surveillance/use-case-3.jpg",
        alt: "Security operations control room with wall-mounted surveillance monitors displaying feeds",
      },
      {
        title: "Rack-Mounted NVR & Cat6 Cabling",
        description: "Enterprise 19-inch rack enclosure with gigabit PoE switches, structured patch panels, and continuous RAID storage drives.",
        image: "/services/cctv-surveillance/use-case-4.jpg",
        alt: "Professional NVR server rack with neatly organized Cat6 ethernet cables and patch panel",
      },
    ],
    darkEyebrow: "DUBAI SIRA COMPLIANT",
    darkTitle: "Safe, Certified Security Engineering",
    darkDescription: "All recording equipment is provisioned with 30-day continuous retention hard drives, surge-isolated power supplies, and encrypted remote access credentials.",
    statsRow: [
      { number: "980+", label: "Security Projects Done" },
      { number: "900+", label: "Happy Dubai Clients" },
      { number: "180+", label: "Certified Engineers" },
      { number: "24/7", label: "Emergency Support" },
    ],
    galleryPhotos: [
      { url: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&q=80&auto=format&fit=crop", alt: "4K Dome Security Camera", title: "4K Dome Camera" },
      { url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80&auto=format&fit=crop", alt: "Server Rack Network Cabling", title: "NVR Cable Routing" },
      { url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80&auto=format&fit=crop", alt: "Technician Installing Camera", title: "Conduit Mounting" },
      { url: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=600&q=80&auto=format&fit=crop", alt: "Outdoor Weatherproof Box", title: "Weatherproof IP67" },
      { url: "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&q=80&auto=format&fit=crop", alt: "Mobile CCTV Live Preview", title: "Mobile Live Feed" },
      { url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80&auto=format&fit=crop", alt: "Security System Hardware", title: "Certified Hardware" },
    ],
    packagesTitle: "Transparent CCTV Packages",
    packagesSubtitle: "Fixed-price installations with complete hardware, cabling, mobile configuration, and 12-month on-site warranty included.",
    packages: [
      {
        name: "Apartment 2-Cam Kit",
        price: "AED 850",
        period: "one-time",
        description: "Perfect for high-rise residences & entrance vestibule coverage.",
        features: [
          "2x 4K Ultra HD Indoor/Outdoor Cameras",
          "1TB Surveillance Hard Drive (15 Days)",
          "Concealed Cat6 Cabling Included",
          "Mobile App Setup (iOS & Android)",
          "1-Year Equipment & Workmanship Warranty",
        ],
      },
      {
        name: "Villa 4-Cam 4K PoE Complete",
        tag: "MOST POPULAR",
        popular: true,
        price: "AED 1,650",
        period: "one-time",
        description: "Standard perimeter security package for 3 to 5-bedroom villas.",
        features: [
          "4x 4K Color Night Vision IP Cameras",
          "4-Channel PoE NVR + 2TB Hard Drive (30 Days)",
          "Concealed Weatherproof UPVC Conduits",
          "AI Human & Vehicle Motion Detection",
          "Smart Phone & Tablet Live Multi-User Access",
          "SIRA-Aligned Installation Certificate",
        ],
      },
      {
        name: "Estate 8-Cam High-Security",
        price: "AED 3,200",
        period: "one-time",
        description: "Comprehensive perimeter & access security for luxury compounds.",
        features: [
          "8x 4K Ultra HD Optical Zoom Cameras",
          "8-Channel PoE NVR + 4TB Surveillance Storage",
          "Full Villa Perimeter Blind-Spot Elimination",
          "License Plate Recognition at Driveway Gate",
          "Dedicated 24/7 Priority AMC Support Included",
          "Digital Handover Certificate & Network Audit",
        ],
      },
    ],
    faqPhoto: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80&auto=format&fit=crop",
    faqPhotoAlt: "Certified security technician testing surveillance cameras on site",
    fastBookingPhoto: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },

  "smart-lighting": {
    slug: "smart-lighting",
    accent: "#F59E0B",
    heroHeadline: "Architectural Smart Lighting & Automated Scenes.",
    heroSubheadline: "Intelligent dimmers, wireless keypad switches, scheduled circadian rhythm lighting, and voice-activated mood scenes for modern Dubai properties.",
    heroImage: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1200&q=80&auto=format&fit=crop",
    heroImageAlt: "Modern architectural luxury villa interior with warm ambient smart lighting",
    aboutEyebrow: "DEWA CERTIFIED INSTALLATION",
    aboutTitle: "Home & Business Smart Lighting Solutions",
    aboutParagraph: "Upgrade your living spaces with intelligent lighting control that installs neatly behind existing switch plates with zero wall damage. Enjoy automated dimming schedules, cinema scenes, and instant voice control through Siri, Alexa, and Google.",
    aboutPhoto1: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80&auto=format&fit=crop",
    aboutPhoto2: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80&auto=format&fit=crop",
    stat1: { number: "450+", label: "Homes Automated" },
    stat2: { number: "30%", label: "Average Energy Saved" },
    features: [
      {
        title: "Earliest Consultation",
        desc: "In-home lighting circuit audits and floor plan scene design tailored to your lifestyle.",
      },
      {
        title: "No Wall Chasing",
        desc: "Advanced micro-dimmers and wireless Zigbee switches fit right inside existing European backboxes.",
      },
      {
        title: "Affordable Pricing",
        desc: "Scalable per-room starter packages with upfront transparent costs and zero hidden fees.",
      },
      {
        title: "All-In-One Service",
        desc: "Certified electrical fitting, scene programming, family app training, and 12-month warranty.",
      },
    ],
    idealEyebrow: "OUR SCOPE",
    idealTitle: "Tailored Smart Lighting for Every Atmosphere",
    idealDescription: "From dramatic cove illumination to automated nightlight pathways, experience lighting that adapts dynamically to your daily routine.",
    scopeCards: [
      {
        title: "Architectural Touch Switch Panels",
        description: "Minimalist matte black dimmers and scene keypads with subtle warm backlit indicators fitted flush into standard backboxes.",
        image: "/services/smart-lighting/use-case-1.jpg",
        alt: "Smart touch wall switch and dimmer keypad with subtle warm backlit status lines",
      },
      {
        title: "Coffered & Recessed Track Lighting",
        description: "Directional 3000K spotlights and magnetic architectural ceiling channels engineered for balanced, glare-free ambient illumination.",
        image: "/services/smart-lighting/use-case-2.jpg",
        alt: "Modern architectural dark coffered ceiling with recessed magnetic track spotlights",
      },
      {
        title: "Concealed Linear LED Profiles",
        description: "High-CRI architectural linear LED extrusions recessed into wall reveals and shadow gaps delivering seamless indirect warmth.",
        image: "/services/smart-lighting/use-case-3.jpg",
        alt: "Linear warm LED profile lighting recessed into dark fluted wood wall paneling",
      },
      {
        title: "DIN-Rail Lighting Automation Panel",
        description: "Centralized multi-channel dimmer modules, load relays, and labeled wire looms with surge suppression inside utility enclosures.",
        image: "/services/smart-lighting/use-case-4.jpg",
        alt: "Smart lighting automation DIN-rail electrical panel with labeled modular dimmer controllers",
      },
    ],
    darkEyebrow: "DEWA COMPLIANT PRACTICES",
    darkTitle: "Certified Electrical Craftsmanship",
    darkDescription: "Every switch and driver is installed by licensed technicians with phase-load balancing and thermal isolation to prevent flickering and breaker trips.",
    statsRow: [
      { number: "750+", label: "Circuits Converted" },
      { number: "100%", label: "Manual Switch Fallback" },
      { number: "40+", label: "Communities Covered" },
      { number: "12 Mo", label: "Full Warranty" },
    ],
    galleryPhotos: [
      { url: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80&auto=format&fit=crop", alt: "Living room ambient cove lighting", title: "Ambient Cove" },
      { url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80&auto=format&fit=crop", alt: "Smart keypad switch on wall", title: "Smart Wall Keypad" },
      { url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80&auto=format&fit=crop", alt: "Dining room chandelier dimming", title: "Chandelier Dimming" },
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80&auto=format&fit=crop", alt: "Outdoor garden smart pathway", title: "Garden Pathway" },
      { url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80&auto=format&fit=crop", alt: "Master bedroom reading scene", title: "Reading Scene" },
      { url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80&auto=format&fit=crop", alt: "Commercial track lighting grid", title: "Track Lighting" },
    ],
    packagesTitle: "Transparent Lighting Packages",
    packagesSubtitle: "Complete smart lighting switch packages including hardware, certified electrician installation, custom scene programming, and app sync.",
    packages: [
      {
        name: "Starter 4-Circuit Kit",
        price: "AED 950",
        period: "one-time",
        description: "Ideal for living room & master bedroom scene control.",
        features: [
          "4x No-Neutral Smart Dimmer / Switch Modules",
          "Centralized Zigbee 3.0 Automation Hub",
          "Welcome, Cinema & Dinner Scene Programming",
          "Apple HomeKit, Alexa & Google Home Sync",
          "Full Physical Wall Toggle Fallback",
        ],
      },
      {
        name: "Full Apartment Suite (10 Circuits)",
        tag: "MOST POPULAR",
        popular: true,
        price: "AED 2,400",
        period: "one-time",
        description: "Complete smart lighting transformation for 2 to 3-bedroom flats.",
        features: [
          "10x Smart Switch / Dimmer Modules",
          "2x Wireless Smart Scene Master Keypads",
          "Hallway Motion-Activated Nightlight Rules",
          "Vacation Away-Mode Random Lighting Simulation",
          "Zero Wall Damage Guarantee",
          "1-Year Comprehensive Warranty",
        ],
      },
      {
        name: "Villa Architectural Lighting (25 Circuits)",
        price: "AED 5,800",
        period: "one-time",
        description: "Whole-villa interior & landscape exterior coordinated lighting.",
        features: [
          "25x Multi-Circuit Controllers & Dimmers",
          "Centralized Panel Automation + Wireless Keypads",
          "Garden Pathway, Pool & Facade Timed Schedules",
          "Circadian Rhythm Automated Daylight Harvesting",
          "Dedicated 24/7 Priority Technical Assistance",
          "Personalized Family App Walkthrough",
        ],
      },
    ],
    faqPhoto: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&q=80&auto=format&fit=crop",
    faqPhotoAlt: "Electrician wiring smart lighting controls",
    fastBookingPhoto: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },

  "access-control": {
    slug: "access-control",
    accent: "#F59E0B",
    heroHeadline: "Keyless Biometric Smart Door Locks Across Dubai.",
    heroSubheadline: "Fast biometric fingerprint recognition, encrypted PIN passcodes, smart video doorbells, and remote mobile door release engineered for Dubai extreme heat.",
    heroImage: "https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&q=80&auto=format&fit=crop",
    heroImageAlt: "Smart biometric keyless door lock on modern villa entrance door",
    aboutEyebrow: "KEYLESS CONVENIENCE & SECURITY",
    aboutTitle: "Home & Commercial Access Control Solutions",
    aboutParagraph: "Eliminate lost keys and locked-out emergencies forever. We supply and fit heavy-duty biometric smart locks, digital keypads, RFID card systems, and smart video doorbells for main entry doors, garden gates, and corporate offices.",
    aboutPhoto1: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80&auto=format&fit=crop",
    aboutPhoto2: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80&auto=format&fit=crop",
    stat1: { number: "380+", label: "Smart Locks Fitted" },
    stat2: { number: "0.3s", label: "Instant Recognition" },
    features: [
      {
        title: "Earliest Consultation",
        desc: "We inspect your door thickness, mortise type, and latch depth to guarantee a perfect rattle-free fit.",
      },
      {
        title: "Heat Tested to 65°C",
        desc: "Weatherproof IP65 exterior assemblies certified to withstand intense Dubai summer sun without lockouts.",
      },
      {
        title: "Affordable Pricing",
        desc: "Fixed packages covering hardware, precision door chiseling, mobile setup, and mechanical key backups.",
      },
      {
        title: "All-In-One Service",
        desc: "Same-day installation, family fingerprint enrollment, temporary PIN generation, and 12-month warranty.",
      },
    ],
    idealEyebrow: "OUR SCOPE",
    idealTitle: "Secure Keyless Access for Every Entrance",
    idealDescription: "From residential villa front portals to commercial RFID staff gates, our locks combine bank-grade digital encryption with mechanical emergency fallbacks.",
    scopeCards: [
      {
        title: "Biometric Smart Mortise Locks",
        description: "Multi-point deadbolt locks with 0.3-second fingerprint recognition, encrypted touch keypads, and mechanical emergency egress.",
        image: "/services/access-control/use-case-1.jpg",
        alt: "Heavy-duty biometric electronic smart door lock on dark architectural villa entrance door",
      },
      {
        title: "Optical Biometric Entry Terminals",
        description: "Wall-mounted biometric access readers with illuminated verification halos, IP65 weatherproofing, and encrypted credential storage.",
        image: "/services/access-control/use-case-2.jpg",
        alt: "Commercial biometric fingerprint and facial recognition scanner terminal on granite pillar",
      },
      {
        title: "Commercial Proximity & PIN Keypads",
        description: "Backlit stainless steel RFID card terminals configured with tamper sensors and multi-tier access permissions for glass doors.",
        image: "/services/access-control/use-case-3.jpg",
        alt: "Sleek RFID proximity card reader and digital touch keypad on glass office door frame",
      },
      {
        title: "Electromagnetic Maglock Assemblies",
        description: "Fail-safe 600-lb electromagnetic locks and armature plates mounted with concealed low-voltage conduit for commercial portals.",
        image: "/services/access-control/use-case-4.jpg",
        alt: "Industrial electromagnetic door lock and armature plate on commercial double glass entrance",
      },
    ],
    darkEyebrow: "SIRA & EGRESS SAFETY",
    darkTitle: "Fail-Safe Mechanical Egress",
    darkDescription: "Interior handles always provide immediate mechanical release meeting Dubai Civil Defense fire safety codes, ensuring effortless exit in emergencies.",
    statsRow: [
      { number: "99.9%", label: "Uptime Reliability" },
      { number: "100%", label: "Physical Key Fallback" },
      { number: "1,200+", label: "Keys Eliminated" },
      { number: "30 Min", label: "Arrival Window" },
    ],
    galleryPhotos: [
      { url: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&q=80&auto=format&fit=crop", alt: "Biometric Smart Door Lock", title: "Fingerprint Lock" },
      { url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80&auto=format&fit=crop", alt: "Apartment Digital Keypad", title: "Digital Keypad" },
      { url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=600&q=80&auto=format&fit=crop", alt: "Villa Entry Portal Lock", title: "Multi-Point Lock" },
      { url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80&auto=format&fit=crop", alt: "Office RFID Card Reader", title: "RFID Badge Reader" },
      { url: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80&auto=format&fit=crop", alt: "Electromagnetic Door Lock", title: "Magnetic Lock" },
      { url: "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&q=80&auto=format&fit=crop", alt: "Mobile Remote Unlock App", title: "Remote Mobile Access" },
    ],
    packagesTitle: "Transparent Lock Packages",
    packagesSubtitle: "Complete packages including smart lock hardware, precision door carpenter fitting, mobile gateway setup, and emergency mechanical keys.",
    packages: [
      {
        name: "Apartment Smart Handle Lock",
        price: "AED 650",
        period: "one-time",
        description: "Direct retrofit for wooden apartment doors with zero drilling.",
        features: [
          "Biometric Fingerprint + PIN + Physical Key",
          "Bluetooth & Wi-Fi Gateway Pairing",
          "Temporary PIN Codes for Cleaners & Guests",
          "Emergency USB-C External Jump-Start Port",
          "1-Year Comprehensive Replacement Warranty",
        ],
      },
      {
        name: "Villa Multi-Point Smart Lock + Video Doorbell",
        tag: "MOST POPULAR",
        popular: true,
        price: "AED 1,450",
        period: "one-time",
        description: "Heavy-duty villa entrance lock with integrated 2K video doorbell.",
        features: [
          "Multi-Point Mortise High-Security Lock Body",
          "Fingerprint + PIN + RFID Cards + Remote Unlock",
          "2K HDR Video Doorbell with 2-Way Audio",
          "Weatherproof IP65 Exterior Tested to 65°C",
          "Live Motion Alerts & Door Bell Push to Mobile",
          "Complete Precision Carpentry Fitting Included",
        ],
      },
      {
        name: "Commercial Office Access System",
        price: "AED 2,800",
        period: "one-time",
        description: "Multi-user RFID card badge & time-attendance glass door system.",
        features: [
          "Electromagnetic Lock (600 lbs Holding Force)",
          "RFID Proximity Card & Keypad Entry Terminal",
          "Interior Push-To-Exit Button & Break-Glass Egress",
          "Time-Attendance Logging Software Setup",
          "Fire Alarm System Interlock Integration",
          "20x Pre-Programmed RFID Staff Badges",
        ],
      },
    ],
    faqPhoto: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80&auto=format&fit=crop",
    faqPhotoAlt: "Locksmith technician precision fitting smart door lock",
    fastBookingPhoto: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },

  "home-automation": {
    slug: "home-automation",
    accent: "#F59E0B",
    heroHeadline: "Whole-Home Automation & Smart Control Dubai.",
    heroSubheadline: "Seamless unified control linking lighting, AC thermostats, motorized curtains, AV, and security sensors into a single intuitive app and voice interface.",
    heroImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80&auto=format&fit=crop",
    heroImageAlt: "Modern luxury smart villa interior with automated curtains and lighting",
    aboutEyebrow: "UNIFIED ECOSYSTEMS",
    aboutTitle: "Home & Business Automation Solutions",
    aboutParagraph: "Homzcare unifies disparate smart gadgets into an effortless, single-touch environment. Walk in to automated cooling, gliding curtains, and warm lighting programmed to your family's exact habits. Backed by local edge processing that works offline.",
    aboutPhoto1: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80&auto=format&fit=crop",
    aboutPhoto2: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80&auto=format&fit=crop",
    stat1: { number: "320+", label: "Villas Automated" },
    stat2: { number: "1 App", label: "Unified Interface" },
    features: [
      {
        title: "Earliest Consultation",
        desc: "We analyze your floor plan and design unified automations across lighting, curtains, and AC.",
      },
      {
        title: "Local Edge Processing",
        desc: "Automations run on local smart hubs, ensuring routines work reliably even if internet disconnects.",
      },
      {
        title: "Affordable Pricing",
        desc: "Modular expansion: begin with 1 room or automate the entire villa with fixed transparent pricing.",
      },
      {
        title: "All-In-One Service",
        desc: "Hardware supply, motorized track fitting, app pairing on all family devices, and 1-year guarantee.",
      },
    ],
    idealEyebrow: "OUR SCOPE",
    idealTitle: "Effortless Automation for Modern Properties",
    idealDescription: "Experience smart living with Apple HomeKit, Google Home, Alexa, or Matter open standards tailored to Dubai properties.",
    scopeCards: [
      {
        title: "Flush-Mount Touch Control Panels",
        description: "Dedicated 10-inch in-wall touch screens displaying floor-plan automation, climate setpoints, and one-touch security modes.",
        image: "/services/home-automation/use-case-1.jpg",
        alt: "Flush wall-mounted smart home automation touchscreen controller on dark slate wall",
      },
      {
        title: "Smart Edge Hubs & Voice Controllers",
        description: "Local edge processing hubs and integrated smart voice bridges configured for instantaneous offline scene execution.",
        image: "/services/home-automation/use-case-2.jpg",
        alt: "Smart home automation hub and speaker on dark floating shelf with Dubai skyline view",
      },
      {
        title: "Centralized Tablet Dashboards",
        description: "Docked digital tablets with real-time energy telemetry, lighting sliders, and multi-zone HVAC modulation controls.",
        image: "/services/home-automation/use-case-3.jpg",
        alt: "Tablet on dark marble island counter displaying smart home climate and lighting dashboard",
      },
      {
        title: "Integrated Living Space Scenes",
        description: "Unified automation synchronizing motorized blackout drapery, circadian lighting, and climate upon room occupancy.",
        image: "/services/home-automation/use-case-4.jpg",
        alt: "Integrated luxury living room with automated motorized drapery and architectural cove lighting",
      },
    ],
    darkEyebrow: "MATTER & THREAD READY",
    darkTitle: "Future-Proof Edge Architecture",
    darkDescription: "No vendor lock-in. Our open-standard deployments integrate seamlessly across Apple, Android, and voice assistants with local network redundancy.",
    statsRow: [
      { number: "18+", label: "Active Local Rules" },
      { number: "0ms", label: "Cloud Lag Delay" },
      { number: "100%", label: "Family Friendly" },
      { number: "24/7", label: "Technical Support" },
    ],
    galleryPhotos: [
      { url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80&auto=format&fit=crop", alt: "Living Room Automation", title: "Villa Living Room" },
      { url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80&auto=format&fit=crop", alt: "Motorized Curtains", title: "Silent Drapery" },
      { url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80&auto=format&fit=crop", alt: "Smart Wall Touch Panel", title: "Touch Controller" },
      { url: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=600&q=80&auto=format&fit=crop", alt: "Boardroom Automation", title: "Meeting Mode" },
      { url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80&auto=format&fit=crop", alt: "Ambient Lighting Scene", title: "Evening Scene" },
      { url: "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&q=80&auto=format&fit=crop", alt: "Mobile Unified App", title: "Unified App" },
    ],
    packagesTitle: "Transparent Automation Packages",
    packagesSubtitle: "Complete packages with smart hubs, motorized curtain tracks, climate thermostats, sensor networks, and customized app commissioning.",
    packages: [
      {
        name: "Apartment Starter Automation",
        price: "AED 1,800",
        period: "one-time",
        description: "Living room & bedroom automated climate, lighting, and curtain control.",
        features: [
          "Centralized Zigbee 3.0 / Matter Smart Hub",
          "1x Ultra-Silent Motorized Curtain Track (up to 4m)",
          "4x Smart Lighting Switch Modules",
          "Apple HomeKit, Google & Alexa Voice Control",
          "Goodnight & Welcome Scene Automation Rules",
        ],
      },
      {
        name: "Whole-Home Comfort Suite",
        tag: "MOST POPULAR",
        popular: true,
        price: "AED 4,800",
        period: "one-time",
        description: "Complete apartment or townhouse automation linking all major rooms.",
        features: [
          "3x Motorized Curtain Tracks with Touch-Motion",
          "8x Smart Lighting Switches & Dimmer Circuits",
          "2x Smart Thermostat Integrations (Nest/Ecobee)",
          "Door/Window Security & Water Leak Sensors",
          "1x In-Wall Smart Touch Control Screen",
          "1-Year Comprehensive On-Site Support",
        ],
      },
      {
        name: "Luxury Villa Master Orchestration",
        price: "AED 12,500",
        period: "one-time",
        description: "Bespoke whole-villa system covering interior, exterior, and security.",
        features: [
          "Multi-Hub High-Density Matter/Thread Network",
          "8x Motorized Curtain & Blackout Roller Blinds",
          "Whole-Villa Architectural Lighting (20+ Circuits)",
          "Multi-Zone Climate Modulation & Energy Schedules",
          "Perimeter Security & Irrigation Automation Sync",
          "Dedicated 24/7 Priority Emergency AMC",
        ],
      },
    ],
    faqPhoto: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&q=80&auto=format&fit=crop",
    faqPhotoAlt: "Smart home engineer testing automated panel",
    fastBookingPhoto: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },

  "ac-energy-management": {
    slug: "ac-energy-management",
    accent: "#F59E0B",
    heroHeadline: "Smart AC Repair & Energy Optimization Dubai.",
    heroSubheadline: "Save up to 30% on DEWA electricity bills with intelligent thermostat scheduling, deep coil pressure sanitization, refrigerant top-ups, and 24/7 emergency breakdown care.",
    heroImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=80&auto=format&fit=crop",
    heroImageAlt: "HVAC technician testing AC airflow and digital thermostat",
    aboutEyebrow: "DEWA SAVINGS & AIR QUALITY",
    aboutTitle: "Home & Business AC Servicing & Energy Care",
    aboutParagraph: "Air conditioning drives over 70% of Dubai utility bills. We combine certified HVAC diagnostics and deep AC duct cleaning with smart thermostats (Nest, Ecobee, Honeywell) across Palm Jumeirah, Dubai Springs, and surrounding communities to deliver reliable cooling, cleaner indoor air, and substantial monthly savings.",
    aboutPhoto1: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80&auto=format&fit=crop",
    aboutPhoto2: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80&auto=format&fit=crop",
    stat1: { number: "1,200+", label: "AC Units Serviced" },
    stat2: { number: "30 Min", label: "Emergency Arrival" },
    features: [
      {
        title: "Earliest Consultation",
        desc: "Rapid response teams stationed across Dubai with 30 to 45 minute average arrival for emergency leaks and cooling loss.",
      },
      {
        title: "Deep Coil Pressure Wash",
        desc: "High-pressure chemical wash and antibacterial biocide flush removing years of dust, algae, and odor buildup.",
      },
      {
        title: "Affordable Pricing",
        desc: "Fixed per-unit rates with zero callout surcharges and upfront quotes before any parts replacement.",
      },
      {
        title: "All-In-One Service",
        desc: "Compressor repair, capacitor replacement, gas charging, drain clearing, and smart thermostat installation.",
      },
    ],
    idealEyebrow: "OUR SCOPE",
    idealTitle: "Complete Climate Care for Every Property",
    idealDescription: "From high-rise apartment ceiling leak emergencies to luxury villa multi-zone chiller upkeep, our certified HVAC technicians ensure peak cooling performance.",
    scopeCards: [
      {
        title: "Inverter Condenser Installations",
        description: "High-efficiency outdoor compressor units mounted on anti-vibration isolation pads with UV-rated insulated copper lines.",
        image: "/services/ac-energy-management/use-case-1.jpg",
        alt: "Modern inverter AC outdoor condenser unit on anti-vibration pads in Dubai utility enclosure",
      },
      {
        title: "Smart Digital Climate Thermostats",
        description: "Precision wall thermostats featuring automated setback algorithms that reduce peak DEWA tariff consumption by up to 30%.",
        image: "/services/ac-energy-management/use-case-2.jpg",
        alt: "Sleek round smart digital thermostat on wall displaying temperature and cooling mode",
      },
      {
        title: "Dedicated AC Distribution Panels",
        description: "Separate electrical sub-panels with individual breaker isolators, digital energy sub-meters, and surge protectors.",
        image: "/services/ac-energy-management/use-case-3.jpg",
        alt: "Organized electrical distribution board with AC circuit breakers and digital energy sub-meter",
      },
      {
        title: "Galvanized Ductwork & Slot Diffusers",
        description: "Sealed spiral galvanized ducting and architectural linear slot diffusers providing uniform, silent airflow distribution.",
        image: "/services/ac-energy-management/use-case-4.jpg",
        alt: "Industrial spiral galvanized HVAC ceiling ductwork and linear slot air diffusers",
      },
    ],
    darkEyebrow: "DEWA EFFICIENCY GUARANTEE",
    darkTitle: "Lower Bills, Cleaner Air",
    darkDescription: "Our HVAC engineers calibrate digital manifold gauges, verify compressor amperage, and charge genuine R410A / R32 refrigerants with zero atmospheric leakage.",
    statsRow: [
      { number: "25-30%", label: "DEWA Bill Cut" },
      { number: "100%", label: "Genuine Parts" },
      { number: "24/7", label: "Breakdown Hotline" },
      { number: "90 Days", label: "Service Warranty" },
    ],
    galleryPhotos: [
      { url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80&auto=format&fit=crop", alt: "AC Airflow Diagnostics", title: "Airflow Diagnostics" },
      { url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80&auto=format&fit=crop", alt: "Thermostat Wall Mount", title: "Smart Thermostat" },
      { url: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80&auto=format&fit=crop", alt: "Linear Diffuser Clean", title: "Diffuser Cleaning" },
      { url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80&auto=format&fit=crop", alt: "Server Cooling Ducts", title: "Server Cooling" },
      { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80&auto=format&fit=crop", alt: "Ventilation Sanitization", title: "Duct Sanitization" },
      { url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80&auto=format&fit=crop", alt: "Coil Chemical Pressure Wash", title: "Coil Wash" },
    ],
    packagesTitle: "Transparent AC Packages",
    packagesSubtitle: "From single-unit deep chemical servicing to whole-villa energy reduction packages with smart thermostat upgrades.",
    packages: [
      {
        name: "Single Unit Deep Chemical Servicing",
        price: "AED 199",
        period: "per unit",
        description: "Comprehensive pressure wash, coil sanitization & diagnostic check.",
        features: [
          "High-Pressure Chemical Coil Wash",
          "Condensate Drain Line Flushing & Biocide Pan Tablet",
          "Refrigerant Gas Pressure & Leak Audit",
          "Air Filter Disinfection & Dust Removal",
          "Thermostat Calibration & Temperature Proof",
        ],
      },
      {
        name: "Villa 4-Unit Servicing + Smart Thermostat",
        tag: "MOST POPULAR",
        popular: true,
        price: "AED 850",
        period: "package",
        description: "Whole-home cooling revival + smart thermostat installation.",
        features: [
          "Deep Chemical Servicing for up to 4 AC Units",
          "1x Smart Thermostat Installation & Setup (Nest/Ecobee)",
          "Automated DEWA Peak-Hour Setback Rules",
          "Emergency Condensate Float Switch Safety Check",
          "Full Before & After Cooling Efficiency Report",
          "90-Day Guarantee on All Workmanship",
        ],
      },
      {
        name: "Annual Villa AC Maintenance (AMC)",
        price: "AED 1,600",
        period: "per year",
        description: "Year-round cooling peace of mind with 3 scheduled visits & 24/7 callouts.",
        features: [
          "3x Scheduled Deep Chemical Servicing Visits per Year",
          "Unlimited Emergency Breakdown Callouts Included",
          "Priority 30-Minute Dispatch Window",
          "Free Refrigerant Gas Top-Up (R410A / R32)",
          "15% Discount on Any Replacement Mechanical Parts",
          "Dedicated Senior HVAC Engineer Assigned to Property",
        ],
      },
    ],
    faqPhoto: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80&auto=format&fit=crop",
    faqPhotoAlt: "HVAC technician testing AC refrigerant pressures",
    fastBookingPhoto: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },

  "audio-video-solutions": {
    slug: "audio-video-solutions",
    accent: "#F59E0B",
    heroHeadline: "Architectural Multi-Room Audio & Home Cinemas.",
    heroSubheadline: "Concealed frameless in-ceiling speakers, private 4K laser Dolby Atmos cinema rooms, and weatherproof outdoor garden soundscapes across Dubai.",
    heroImage: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1200&q=80&auto=format&fit=crop",
    heroImageAlt: "Luxury home cinema surround audio soundbar and entertainment space",
    aboutEyebrow: "ACOUSTIC EXCELLENCE",
    aboutTitle: "Home & Commercial Audio/Video Solutions",
    aboutParagraph: "Experience concert-grade sound and cinematic visuals in your Dubai villa or apartment. We design and install multi-room wireless audio (Sonos, Bluesound), dedicated Dolby Atmos theaters, concealed media walls, and poolside outdoor speaker systems with zero visible cables.",
    aboutPhoto1: "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?w=800&q=80&auto=format&fit=crop",
    aboutPhoto2: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80&auto=format&fit=crop",
    stat1: { number: "250+", label: "AV Projects Done" },
    stat2: { number: "Dolby", label: "Atmos Certified" },
    features: [
      {
        title: "Earliest Consultation",
        desc: "Free on-site acoustic assessment, room geometry profiling, and speaker placement mapping.",
      },
      {
        title: "Clean Concealment",
        desc: "Magnetic frameless in-ceiling speakers painted flush with gypsum drywall and hidden in-wall conduits.",
      },
      {
        title: "Affordable Pricing",
        desc: "Transparent tier pricing for single-room media setups up to full-villa high-fidelity audio.",
      },
      {
        title: "All-In-One Service",
        desc: "Hardware supply, precision drywall cutting, DSP acoustic calibration, and multi-user app handover.",
      },
    ],
    idealEyebrow: "OUR SCOPE",
    idealTitle: "Precision Soundscapes for Every Setting",
    idealDescription: "From subtle background music throughout your living areas to pulse-pounding private cinema rooms and all-weather poolside speakers.",
    scopeCards: [
      {
        title: "Flush In-Ceiling Architectural Speakers",
        description: "Frameless magnetic speakers with directional acoustic tweeters painted flush with gypsum ceilings for zero visual clutter.",
        image: "/services/audio-video-solutions/use-case-1.jpg",
        alt: "Frameless architectural round in-ceiling speaker with Kevlar driver mounted in ceiling",
      },
      {
        title: "Organized AV Equipment Racks",
        description: "Centralized rack cabinets housing multi-channel amplifiers, network matrix switchers, and neatly bundled audio cabling.",
        image: "/services/audio-video-solutions/use-case-2.jpg",
        alt: "Professional AV equipment rack with clean cable management and rack-mounted hardware",
      },
      {
        title: "Private 4K Home Cinema Theaters",
        description: "Ceiling-mounted 4K laser projectors paired with ambient-light-rejecting (ALR) screens and Dolby Atmos surround calibration.",
        image: "/services/audio-video-solutions/use-case-3.jpg",
        alt: "Dedicated private cinema theater with acoustic wall treatments and 4K projection setup",
      },
      {
        title: "Concealed Conduit Media Walls",
        description: "Ultra-slim OLED television wall mounts with recessed cable containment boxes, hidden HDMI runs, and zero trailing cords.",
        image: "/services/audio-video-solutions/use-case-4.jpg",
        alt: "Minimalist flush-mounted television wall with concealed in-wall cabling and acoustic soundscape",
      },
    ],
    darkEyebrow: "CLEAN POWER & AUDIO SHIELDING",
    darkTitle: "Low-Interference Sound Architecture",
    darkDescription: "We isolate audio cabling from high-voltage electrical conduits, eliminating 50Hz hum and ground loops for pure lossless listening.",
    statsRow: [
      { number: "96 kHz", label: "Hi-Res Lossless" },
      { number: "0", label: "Visible Wires" },
      { number: "100%", label: "App Stream Sync" },
      { number: "12 Mo", label: "Workmanship Warranty" },
    ],
    galleryPhotos: [
      { url: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&q=80&auto=format&fit=crop", alt: "Home Cinema Soundbar", title: "Soundbar Audio" },
      { url: "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?w=600&q=80&auto=format&fit=crop", alt: "Acoustic Cinema Room", title: "Cinema Room" },
      { url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600&q=80&auto=format&fit=crop", alt: "Concealed Media Wall", title: "Media Wall" },
      { url: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=600&q=80&auto=format&fit=crop", alt: "Video Conference Screen", title: "Conference AV" },
      { url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80&auto=format&fit=crop", alt: "Dining Room Soundscape", title: "Dining Soundscape" },
      { url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80&auto=format&fit=crop", alt: "Centralized AV Equipment Rack", title: "Equipment Rack" },
    ],
    packagesTitle: "Transparent Audio/Video Packages",
    packagesSubtitle: "Complete packages including premium hardware, clean false ceiling cutting, concealed cabling, acoustic calibration, and app setup.",
    packages: [
      {
        name: "Dual In-Ceiling Audio Zone",
        price: "AED 1,250",
        period: "one-time",
        description: "Living room or master suite flush in-ceiling stereo music setup.",
        features: [
          "2x Frameless Magnetic In-Ceiling Hi-Fi Speakers",
          "Compact Smart Streaming Amplifier (AirPlay 2 & Spotify)",
          "Concealed Speaker Cabling & Gypsum Cutting",
          "Flush Painted Grilles Matching Ceiling Color",
          "1-Year Hardware & Workmanship Warranty",
        ],
      },
      {
        name: "Multi-Room Villa Sound (3 Zones)",
        tag: "MOST POPULAR",
        popular: true,
        price: "AED 3,800",
        period: "one-time",
        description: "Synchronized audio across Living, Dining & Garden Patio.",
        features: [
          "6x In-Ceiling & Weatherproof Garden Speakers",
          "Multi-Zone Wireless Streaming Amplifiers (Sonos / Bluesound)",
          "Synchronized Party Mode or Independent Room Playlists",
          "Voice Assistant Control (Siri, Alexa, Google)",
          "Concealed In-Wall Speaker Cabling & Wall Plates",
          "Acoustic Room Tuning & Handover Session",
        ],
      },
      {
        name: "Custom Private Cinema Theater",
        price: "AED 14,500",
        period: "one-time",
        description: "Bespoke 4K laser projector & Dolby Atmos 7.2 surround sanctuary.",
        features: [
          "4K Ultra HD Laser Projector + 120\" Fixed Screen",
          "Dolby Atmos 7.2 Surround Sound Architecture",
          "Centralized AV Receiver with 4K HDR Matrix Switching",
          "Acoustic Wall Paneling & Ambient Dark Scene Lighting",
          "Universal Smart Remote & Smartphone Automation",
          "Dedicated 24/7 Priority AMC Support Included",
        ],
      },
    ],
    faqPhoto: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80&auto=format&fit=crop",
    faqPhotoAlt: "AV technician calibrating in-ceiling audio speakers",
    fastBookingPhoto: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },

  "maintenance-support": {
    slug: "maintenance-support",
    accent: "#F59E0B",
    heroHeadline: "Licensed Handyman, Cleaning & Home Maintenance Dubai.",
    heroSubheadline: "Annual Maintenance Contracts (AMC), residential deep cleaning, 24/7 priority emergency dispatch, certified electrical diagnostics, plumbing leak repairs, and expert handyman care.",
    heroImage: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=1200&q=80&auto=format&fit=crop",
    heroImageAlt: "Precision electrical multimeter and technical maintenance tools",
    aboutEyebrow: "ONE ACCOUNTABLE PARTNER",
    aboutTitle: "Home & Business Maintenance and Cleaning Services",
    aboutParagraph: "Protect your property value and eliminate maintenance headaches across Palm Jumeirah, Dubai Springs, and wider Dubai. Whether you need residential deep cleaning, water tank sanitization, a 30-minute response for a midnight water leak, or scheduled quarterly AC and electrical servicing, our background-verified technicians handle every trade with transparent pricing.",
    aboutPhoto1: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&auto=format&fit=crop",
    aboutPhoto2: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80&auto=format&fit=crop",
    stat1: { number: "2,400+", label: "Service Calls Fixed" },
    stat2: { number: "4.9 out of 5", label: "Customer Rating" },
    features: [
      {
        title: "Earliest Consultation",
        desc: "Rapid emergency response units stationed across Dubai with 30 to 45 minute average arrival windows.",
      },
      {
        title: "Multi-Trade Master",
        desc: "Certified technicians covering electrical, plumbing, HVAC, smart systems, and general handyman punch lists.",
      },
      {
        title: "Affordable Pricing",
        desc: "Clear upfront quotes with zero hidden travel charges or unexpected parts markups.",
      },
      {
        title: "All-In-One Service",
        desc: "Preventative AMC visits, digital job sign-off sheets with before/after photos, and 12-month quality guarantee.",
      },
    ],
    idealEyebrow: "OUR SCOPE",
    idealTitle: "Complete Maintenance Coverage Across Dubai",
    idealDescription: "From luxury villa preventive care to quick apartment repairs, our mobile engineering units are on call 24 hours a day, 365 days a year.",
    scopeCards: [
      {
        title: "Calibrated Diagnostic Equipment",
        description: "Professional digital multimeters, insulation testers, and insulated VDE hand tools for certified electrical and HVAC checks.",
        image: "/services/maintenance-support/use-case-1.jpg",
        alt: "Precision electrical multimeter and insulated diagnostic tools laid out for inspection",
      },
      {
        title: "Equipped Mobile Service Fleet",
        description: "Dedicated engineering vans stocked with common OEM replacement parts, emergency pumps, and diagnostic equipment.",
        image: "/services/maintenance-support/use-case-2.jpg",
        alt: "Certified maintenance service fleet vehicle and engineering dispatch on site in Dubai",
      },
      {
        title: "Hands-On Mechanical Servicing",
        description: "Experienced technicians using digital manifold gauges and specialized equipment for refrigerant and pressure testing.",
        image: "/services/maintenance-support/use-case-3.jpg",
        alt: "Technician hands utilizing professional diagnostic tools on utility equipment",
      },
      {
        title: "Ceiling & Technical Access Upkeep",
        description: "Systematic inspections of concealed ceiling valves, fan coil units, water heaters, and electrical junction boxes.",
        image: "/services/maintenance-support/use-case-4.jpg",
        alt: "Technician conducting ceiling access panel inspection and mechanical maintenance",
      },
    ],
    darkEyebrow: "LICENSED CRAFTSMANSHIP",
    darkTitle: "Safe And Secure Technical Maintenance",
    darkDescription: "Every Homzcare technician is background-verified, licensed, and equipped with calibrated diagnostic tools and genuine OEM replacement parts.",
    statsRow: [
      { number: "980+", label: "Projects Completed" },
      { number: "900+", label: "Happy Clients" },
      { number: "450+", label: "Active AMCs" },
      { number: "220+", label: "Verified Reviews" },
    ],
    galleryPhotos: [
      { url: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600&q=80&auto=format&fit=crop", alt: "Multimeter electrical check", title: "Electrical DB Audit" },
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80&auto=format&fit=crop", alt: "Villa water pump servicing", title: "Water Pump Check" },
      { url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80&auto=format&fit=crop", alt: "Bathroom silicone and plumbing", title: "Plumbing Leak Fix" },
      { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80&auto=format&fit=crop", alt: "Office lighting fixture repair", title: "Office Lighting" },
      { url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80&auto=format&fit=crop", alt: "Retail door closer alignment", title: "Door Mechanism" },
      { url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80&auto=format&fit=crop", alt: "Technician with tools on site", title: "Certified Labor" },
    ],
    packagesTitle: "Transparent Maintenance Packages",
    packagesSubtitle: "From single on-demand service calls to comprehensive annual villa maintenance contracts (AMCs) with 24/7 callouts.",
    packages: [
      {
        name: "On-Demand Single Callout",
        price: "AED 149",
        period: "per callout",
        description: "First hour of skilled diagnostic and handyman repair labor.",
        features: [
          "Licensed Electrician, Plumber, or Handyman",
          "First 60 Minutes of Diagnostic / Labor Included",
          "Confirmed Arrival Window within 30-45 Minutes",
          "Transparent Quote Before Any Additional Work",
          "30-Day Workmanship Guarantee on All Repairs",
        ],
      },
      {
        name: "Standard Villa Annual AMC",
        tag: "MOST POPULAR",
        popular: true,
        price: "AED 2,200",
        period: "per year",
        description: "Year-round preventive care for 3 to 5-bedroom villas.",
        features: [
          "3x Scheduled AC Deep Chemical Servicing Visits",
          "2x Complete Electrical & DB Breaker Inspections",
          "2x Plumbing Audits, Water Heater & Pump Checks",
          "Unlimited Emergency Breakdown Callouts Included",
          "4 Hours of Dedicated Handyman Punch-List Time",
          "Dedicated 24/7 Priority Emergency Hotline",
        ],
      },
      {
        name: "Premium Luxury Estate Care",
        price: "AED 4,500",
        period: "per year",
        description: "Complete hands-off peace of mind for high-end luxury villas.",
        features: [
          "4x Quarterly Comprehensive AC Deep Sanitizations",
          "Free Refrigerant Gas Top-Ups & Filter Replacements",
          "Bi-Monthly Water Tank, Heater & Pressure Pump Audits",
          "Unlimited 24/7 Priority Emergency Callouts (30-Min SLA)",
          "12 Hours of General Handyman Carpentry & Mounting",
          "Assigned Senior Technical Account Manager",
        ],
      },
    ],
    faqPhoto: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80&auto=format&fit=crop",
    faqPhotoAlt: "Senior maintenance engineer inspecting property utilities",
    fastBookingPhoto: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
  },
};

export function getServiceMezanConfig(slug: string): ServiceMezanConfig {
  return SERVICE_MEZAN_CONFIGS[slug] || SERVICE_MEZAN_CONFIGS["cctv-surveillance"];
}
