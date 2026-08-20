export type Service = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  iconKey: string;
  hero: string;
  intro: string;
  included: string[];
  process: { step: string; title: string; desc: string }[];
  why: string[];
  pricing: string;
  related: string[];
  faqs: { q: string; a: string }[];
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "cctv-surveillance",
    name: "CCTV & Surveillance Installation Dubai",
    shortName: "CCTV & Surveillance",
    tagline: "4K IP security cameras, continuous NVR recording, color night vision & mobile remote live view.",
    description:
      "Licensed CCTV installation in Dubai for villas, apartments, and offices. 4K IP cameras, NVR continuous storage, AI human detection, and mobile remote monitoring.",
    iconKey: "cctv",
    hero: "Licensed CCTV security systems, 4K IP cameras, NVR storage, and mobile remote viewing installed across Dubai.",
    intro:
      "Homzcare delivers licensed CCTV installation and 24/7 surveillance solutions for villas, apartments, commercial offices, and retail spaces across Dubai. We install high-definition 4K IP cameras, smart video doorbells, and network video recorders (NVRs) with secure local and cloud storage. Every installation includes encrypted live streaming and instant motion alerts configured directly on your smartphone and tablet.",
    included: [
      "Ultra HD 4K & 8MP IP security cameras with full color night vision",
      "Network Video Recorder (NVR/DVR) with 30–90 days continuous recording",
      "AI human detection, vehicle recognition, and customizable motion tripwires",
      "Concealed Cat6 PoE cabling and weatherproof outdoor conduit",
      "Smart video doorbells with 2-way audio communication",
      "Encrypted mobile app setup for iOS and Android with multi-user access",
      "Perimeter intrusion detection and automated lighting triggers",
      "Annual maintenance contracts (AMC) and CCTV system health audits",
    ],
    process: [
      { step: "01", title: "Security audit", desc: "We map your perimeter, entry points, and blind spots to determine optimal camera angles." },
      { step: "02", title: "System proposal", desc: "Itemized quote specifying camera resolution, storage capacity, and cable runs." },
      { step: "03", title: "Cabling & mount", desc: "Concealed installation with neat trunking and weatherproof conduit." },
      { step: "04", title: "Network & app sync", desc: "NVR configuration, mobile app pairing, and motion alert calibration." },
    ],
    why: [
      "Dubai SIRA-compliant standards and premium grade hardware",
      "Surveillance-grade hard drives sized for 30+ days uninterrupted recording",
      "Neat, concealed cabling with zero exposed wires",
      "One-year warranty on all equipment and installation workmanship",
    ],
    pricing: "4-camera wired CCTV packages for villas start from AED 1,400 with NVR, hard drive, cabling, and mobile app configuration included.",
    related: ["access-control", "home-automation", "smart-lighting"],
    faqs: [
      {
        q: "Can I view my Dubai CCTV cameras on my phone when traveling abroad?",
        a: "Yes. We configure secure, encrypted remote access on your smartphone and tablet so you can view live feeds, receive push alerts, and playback recordings from anywhere in the world.",
      },
      {
        q: "Are wired PoE cameras better than wireless battery cameras for Dubai villas?",
        a: "Yes. Wired PoE (Power over Ethernet) cameras are vastly superior for Dubai properties because they are immune to Wi-Fi interference and withstand extreme summer temperatures without battery degradation.",
      },
      {
        q: "How many days of video recordings are saved?",
        a: "Our standard packages include high-grade surveillance hard drives sized for 30 days of continuous 24/7 recording, with options to expand up to 90 days.",
      },
    ],
    keywords: [
      "CCTV installation Dubai",
      "CCTV camera Dubai",
      "Villa CCTV installation Dubai",
      "Security camera installation Dubai",
      "Surveillance systems Dubai",
      "Video doorbell installation Dubai",
    ],
  },
  {
    slug: "smart-lighting",
    name: "Smart Lighting & Automated Scenes Dubai",
    shortName: "Smart Lighting",
    tagline: "Intelligent lighting control, architectural dimming, automated schedules & voice scenes.",
    description:
      "Custom smart lighting installation in Dubai. Smart dimmers, wireless switches, automated schedules, mood scenes, and voice control for villas and apartments.",
    iconKey: "lighting",
    hero: "Architectural smart lighting, automated scenes, mood dimming, and voice control for Dubai homes.",
    intro:
      "Transform your living spaces with Homzcare's intelligent lighting solutions. From energy-efficient automated dimming schedules and circadian rhythm adjustments to dramatic mood scenes (Party, Cinema, Evening Glow, Away Mode), we create breathtaking lighting experiences. Our certified engineers install both wireless retrofit switches and centralized architectural lighting panels with zero damage to your interior decor.",
    included: [
      "Smart lighting switch and dimmer module installation (no neutral wire solutions available)",
      "Automated scene programming: Welcome Home, Cinema, Dinner, Night Light, Away Mode",
      "Architectural LED strip, cove, and magnetic track lighting automation",
      "Circadian rhythm and daylight-harvesting smart schedules",
      "Motion-activated hallway, closet, and outdoor pathway lighting",
      "Voice control integration (Apple Siri, Amazon Alexa, Google Assistant)",
      "Wireless smart scene keypads with customized engraved buttons",
      "Integration with motorized curtains, security sensors, and AC climate",
    ],
    process: [
      { step: "01", title: "Lighting consultation", desc: "We evaluate your floor plan, electrical layout, and desired scene aesthetics." },
      { step: "02", title: "Circuit design", desc: "Custom switch schedule, driver specifications, and transparent quote." },
      { step: "03", title: "Clean installation", desc: "Certified electricians replace switches and install concealed controllers." },
      { step: "04", title: "Scene tuning & app", desc: "We program custom scenes, mobile controls, and train your family." },
    ],
    why: [
      "Non-invasive retrofit solutions: no wall chasing or plaster damage required",
      "Works with Apple HomeKit, Google Home, Alexa, Tuya, and Matter",
      "Significant electricity savings through automated schedules and dimming",
      "Backed by Homzcare's quality guarantee and dedicated support",
    ],
    pricing: "Apartment smart lighting starter kits start from AED 950. Comprehensive villa architectural lighting automation packages range from AED 3,500 to AED 14,000.",
    related: ["home-automation", "audio-video-solutions", "ac-energy-management"],
    faqs: [
      {
        q: "Can smart lighting be installed without breaking walls in Dubai apartments?",
        a: "Yes! We specialize in no-neutral smart micro-modules and wireless Zigbee/Matter switches that fit neatly inside existing European standard wall boxes with zero wall damage.",
      },
      {
        q: "Will my wall switches still work if the Wi-Fi disconnects?",
        a: "Yes. All our smart switches retain full physical manual control at the wall switch even if the internet or Wi-Fi is temporarily offline.",
      },
      {
        q: "Can I control my lights with voice commands?",
        a: "Yes. We configure full voice integration with Apple Siri (HomePod/iPhone), Amazon Alexa (Echo), and Google Assistant devices.",
      },
    ],
    keywords: [
      "Smart lighting Dubai",
      "Lighting automation Dubai",
      "Smart switches Dubai",
      "Smart dimmer installation Dubai",
      "LED lighting automation Dubai",
      "HomeKit lighting Dubai",
    ],
  },
  {
    slug: "access-control",
    name: "Access Control & Smart Door Locks Dubai",
    shortName: "Access Control",
    tagline: "Keyless biometric fingerprint locks, smart video doorbells, RFID keypads & remote access.",
    description:
      "Smart door lock and access control installation in Dubai. Fingerprint locks, smart video doorbells, RFID cards, PIN codes, and mobile remote unlock for villas and offices.",
    iconKey: "access",
    hero: "Keyless smart locks, biometric fingerprint access, video doorbells, and remote door entry in Dubai.",
    intro:
      "Upgrade your property security and convenience with Homzcare access control solutions. Never worry about lost keys or locked-out family members again. We install cutting-edge biometric fingerprint locks, smart video doorbells, digital keypads, RFID card readers, and magnetic door locks for residential main doors, garden gates, and commercial premises across Dubai.",
    included: [
      "Biometric fingerprint, numeric PIN code, RFID card, and physical key backup",
      "Remote mobile unlock and temporary guest e-key generation (Airbnb / guests / cleaners)",
      "Smart video doorbells with 2K HDR camera, night vision, and two-way talk",
      "Garden gate and pedestrian door electric strike / magnetic lock integration",
      "Automatic door locking sensors and tamper intrusion alarms",
      "Multi-point mortise lock replacement for wooden, aluminum, and glass doors",
      "Time-attendance and commercial office access control systems",
      "Emergency battery jump-start terminals and low battery push warnings",
    ],
    process: [
      { step: "01", title: "Door evaluation", desc: "We inspect your door thickness, mortise type, and handle mechanism." },
      { step: "02", title: "Lock selection", desc: "Recommend the ideal smart lock matching your door style and security level." },
      { step: "03", title: "Precision fitting", desc: "Professional installation with perfect latch alignment and zero door rattle." },
      { step: "04", title: "App & fingerprint registration", desc: "Enroll all family fingerprints, setup passcodes, and connect to Wi-Fi." },
    ],
    why: [
      "Compatible with wooden, glass, security steel, and aluminum profile doors",
      "Bank-grade AES 128-bit encryption for maximum digital security",
      "Weather-resistant IP65 rating engineered for Dubai high temperatures",
      "Comprehensive one-year replacement warranty",
    ],
    pricing: "Smart door lock installations start from AED 650 including professional fitting and mobile setup. Premium multi-point villa smart locks range from AED 1,200 to AED 2,800.",
    related: ["cctv-surveillance", "home-automation", "maintenance-support"],
    faqs: [
      {
        q: "What happens if the smart lock battery dies?",
        a: "All smart locks provide advance low-battery warnings weeks ahead. In emergency situations, they feature physical emergency mechanical keys and an external USB-C power bank jump-start terminal.",
      },
      {
        q: "Can I unlock the door remotely for cleaners or deliveries while at work?",
        a: "Yes. Through the mobile app, you can unlock the door remotely from anywhere, or generate a one-time temporary PIN code that expires after use.",
      },
      {
        q: "Will the lock withstand Dubai's extreme outdoor summer heat?",
        a: "Yes. We strictly install locks certified for operating temperatures up to 65°C with anti-UV coatings and weatherproof IP65 gaskets.",
      },
    ],
    keywords: [
      "Smart door lock Dubai",
      "Access control Dubai",
      "Fingerprint door lock Dubai",
      "Digital lock installation Dubai",
      "Smart video doorbell Dubai",
      "Keyless entry Dubai",
    ],
  },
  {
    slug: "home-automation",
    name: "Home Automation & Smart Systems Dubai",
    shortName: "Home Automation",
    tagline: "Integrated smart home ecosystem connecting lighting, climate, curtains, security & voice control.",
    description:
      "Full smart home automation in Dubai. Unified control for lighting, AC thermostats, motorized curtains, AV, and security through Apple HomeKit, Alexa, and Google Home.",
    iconKey: "automation",
    hero: "Unified whole-home automation integrating lighting, climate, motorized curtains, and voice control.",
    intro:
      "Homzcare brings your home to life with seamless, integrated smart automation. Imagine stepping into your villa with lights illuminating to your favorite warmth, AC setting the ideal temperature, motorized curtains gliding open, and background music playing automatically. We unify disparate smart devices into a single intuitive app and voice interface, giving you effortless control over your entire property.",
    included: [
      "Centralized smart home hub deployment (Zigbee 3.0, Matter, Thread, Wi-Fi 6)",
      "Motorized curtain, drape, and roller blind automation",
      "Smart climate integration with multi-zone temperature balancing",
      "Comprehensive security sensor network (door/window, water leak, motion, smoke)",
      "Custom routine programming: Morning Wake-Up, Movie Mode, Goodnight, Vacation Simulation",
      "Voice assistant integration across every room (Apple HomePod, Amazon Echo, Google Nest)",
      "Dedicated wall-mounted smart touch control panels",
      "Remote management and real-time energy monitoring dashboards",
    ],
    process: [
      { step: "01", title: "Lifestyle assessment", desc: "We map how your family lives and design tailored automation routines." },
      { step: "02", title: "Unified blueprint", desc: "Device architecture, network requirements, and clear written estimate." },
      { step: "03", title: "Hardware installation", desc: "Concealed installation of hubs, sensors, switches, and controllers." },
      { step: "04", title: "Commissioning & tutorial", desc: "Full routine testing, smartphone app pairing, and family training." },
    ],
    why: [
      "Single unified interface: control everything from one app or wall keypad",
      "Local hub processing keeps automations working even during internet outages",
      "Retrofit solutions that preserve your property decor and rental flexibility",
      "Dedicated after-sales support with fast on-site assistance in Dubai",
    ],
    pricing: "Starter automation packages for 1-2 bedroom apartments begin at AED 2,200. Complete luxury villa automation systems range from AED 9,500 to AED 35,000.",
    related: ["smart-lighting", "ac-energy-management", "cctv-surveillance", "audio-video-solutions"],
    faqs: [
      {
        q: "What ecosystems do you integrate with?",
        a: "We support Apple HomeKit, Amazon Alexa, Google Home, SmartThings, Tuya, and the modern universal Matter and Thread standards.",
      },
      {
        q: "Can I automate existing curtains without replacing fabrics?",
        a: "Yes. We install motorized track motors that attach directly to your existing curtain tracks or replace the rail with ultra-silent motorized tracks.",
      },
      {
        q: "Is smart home automation complicated to use for children and guests?",
        a: "Not at all. We design systems so traditional physical wall switches and simple voice commands ('Hey Siri, Movie Time') work intuitively for everyone.",
      },
    ],
    keywords: [
      "Smart home automation Dubai",
      "Home automation company Dubai",
      "Smart home installation Dubai",
      "Motorized curtains Dubai",
      "Apple HomeKit Dubai",
      "Smart home system Dubai Hills",
    ],
  },
  {
    slug: "ac-energy-management",
    name: "AC & Energy Management Solutions Dubai",
    shortName: "AC & Energy Management",
    tagline: "Smart thermostat automation, AC repair, coil chemical wash & intelligent energy optimization.",
    description:
      "Smart AC repair, servicing, and energy management in Dubai. Smart thermostats, deep coil sanitization, gas top-ups, duct cleaning, and automated temperature schedules.",
    iconKey: "ac",
    hero: "Smart thermostat integration, AC deep sanitization, breakdown repair, and energy reduction across Dubai.",
    intro:
      "Air conditioning accounts for over 70% of electricity bills in Dubai villas and apartments. Homzcare combines skilled HVAC technical servicing with intelligent climate automation. We repair AC breakdowns, perform deep coil pressure sanitization, refill refrigerant gas, and install smart thermostats (Ecobee, Nest, Tuya) that automatically modulate cooling based on room occupancy, slashing your DEWA bills while maintaining peak indoor comfort.",
    included: [
      "Smart thermostat installation, wiring, and multi-zone automation (Nest, Ecobee, Honeywell)",
      "24/7 Emergency AC breakdown troubleshooting and mechanical repair",
      "Deep coil pressure washing, chemical sanitization, and antibacterial treatment",
      "Refrigerant gas top-up (R410A, R22, R32) and electronic leak detection",
      "Compressor, capacitor, contactor, and fan motor replacement",
      "Condensate drain line clearing, sanitization, and indoor leak prevention",
      "Duct cleaning, filter disinfection, and indoor air quality improvements",
      "Automated AC shut-off when doors/windows are opened",
    ],
    process: [
      { step: "01", title: "Diagnostic check", desc: "We test cooling airflow, refrigerant pressures, and thermostat accuracy." },
      { step: "02", title: "Transparent quote", desc: "Clear fixed price for repairs, servicing, or smart thermostat upgrades." },
      { step: "03", title: "Precision service", desc: "Deep pressure cleaning, mechanical repairs, and smart controller installation." },
      { step: "04", title: "Temperature proof", desc: "Air temperature verification and mobile app climate schedule setup." },
    ],
    why: [
      "Save up to 30% on DEWA electricity bills with automated climate scheduling",
      "24/7 Emergency response teams across all Dubai communities",
      "Certified HVAC engineers experienced with all major AC brands (Daikin, Carrier, LG, O General)",
      "Guaranteed cooling efficiency improvement after every service",
    ],
    pricing: "AC deep servicing starts from AED 199 per unit. Smart thermostat installations start from AED 399. Comprehensive multi-unit packages available.",
    related: ["home-automation", "maintenance-support", "smart-lighting"],
    faqs: [
      {
        q: "Can smart thermostats really lower my DEWA bill in Dubai?",
        a: "Yes. Smart thermostats prevent continuous over-cooling when you are away or sleeping, dynamically adjusting setpoints to save 20–30% on monthly cooling costs.",
      },
      {
        q: "Why is my AC leaking water inside the ceiling or wall?",
        a: "Indoor water leaks are caused by clogged condensate drain lines or frozen evaporator coils. Our technicians clear the blockage, flush the drain, and sanitize the pan immediately.",
      },
      {
        q: "Do you service central AC, ducted, and split units?",
        a: "Yes. We service all AC systems including split units, ducted split, VRV/VRF systems, and central packaged chiller systems across Dubai.",
      },
    ],
    keywords: [
      "AC repair Dubai",
      "AC service Dubai",
      "Smart thermostat Dubai",
      "AC energy management Dubai",
      "Emergency AC repair Dubai",
      "AC coil cleaning Dubai",
      "Save DEWA bill Dubai",
    ],
  },
  {
    slug: "audio-video-solutions",
    name: "Audio & Video Solutions & Home Theater Dubai",
    shortName: "Audio & Video Solutions",
    tagline: "Multi-room audio distribution, architectural ceiling speakers, home cinema & 4K video switching.",
    description:
      "Professional audio and video installation in Dubai. Multi-room music systems, ceiling speakers, home theater acoustic setup, OLED TV wall mounting, and commercial AV.",
    iconKey: "audio-video",
    hero: "Multi-room audio, home theater installations, architectural ceiling speakers, and 4K AV distribution.",
    intro:
      "Experience concert-grade sound and cinematic visuals in the comfort of your Dubai home. Homzcare designs and installs bespoke multi-room audio systems, dedicated private home cinemas, concealed architectural ceiling speakers, and outdoor garden soundscapes. With intuitive mobile and voice control, stream your favorite Spotify or Apple Music playlists seamlessly across every room and outdoor patio.",
    included: [
      "Multi-room wireless and wired audio streaming systems (Sonos, Bluesound, Denon HEOS)",
      "Frameless architectural in-ceiling and in-wall speaker installation",
      "Custom private home theater design: 4K Laser projectors, acoustic screens, and Dolby Atmos 7.1/9.1 surround sound",
      "All-weather outdoor garden, pergola, and poolside landscape speaker systems",
      "OLED & 8K TV precision wall mounting with hidden cable conduits and recessed boxes",
      "Centralized 4K HDMI matrix switching and AV equipment rack consolidation",
      "Smart voice and app-controlled volume, playlist, and zone selection",
      "Acoustic calibration and sound optimization tailored to room geometry",
    ],
    process: [
      { step: "01", title: "Acoustic assessment", desc: "We evaluate room dimensions, ambient noise, and desired audio zones." },
      { step: "02", title: "AV blueprint", desc: "Speaker placement diagrams, amplifier sizing, and itemized hardware quote." },
      { step: "03", title: "Concealed install", desc: "Neat in-ceiling speaker cutting, cable pulling, and clean mounting." },
      { step: "04", title: "Audio calibration", desc: "EQ soundstage tuning, streaming service linking, and app handover." },
    ],
    why: [
      "Crystal-clear hi-res audio with zero visible cable clutter",
      "Weather-hardened outdoor speakers engineered for Dubai heat and humidity",
      "Seamless multi-room grouping: play party music everywhere or different tracks in each room",
      "Premium brand partnerships: Sonos, Bowers & Wilkins, KEF, Monitor Audio, Denon",
    ],
    pricing: "Single-zone in-ceiling speaker installations start from AED 850. Whole-villa multi-room audio and home cinema packages quoted after a free acoustic consultation.",
    related: ["home-automation", "smart-lighting", "cctv-surveillance"],
    faqs: [
      {
        q: "Can you install in-ceiling speakers in false gypsum ceilings in Dubai?",
        a: "Yes. In-ceiling speakers fit flush into gypsum false ceilings with paintable magnetic grilles that blend invisibly with your ceiling paint.",
      },
      {
        q: "Can I play different music in different rooms simultaneously?",
        a: "Yes. Multi-room systems allow each family member to play different songs in their respective rooms, or synchronize all zones for parties.",
      },
      {
        q: "Do you provide weather-resistant outdoor speakers for Dubai villa gardens?",
        a: "Yes. We install IP66-rated weatherproof landscape speakers and subwoofers designed to withstand direct Dubai sunlight, dust, and rain.",
      },
    ],
    keywords: [
      "Audio video solutions Dubai",
      "Home theater installation Dubai",
      "Ceiling speakers Dubai",
      "Multi-room audio Dubai",
      "Sonos installation Dubai",
      "Outdoor speakers Dubai",
      "TV wall mounting Dubai",
    ],
  },
  {
    slug: "maintenance-support",
    name: "Maintenance & Support & 24/7 Technical Services Dubai",
    shortName: "Maintenance & Support",
    tagline: "Annual Maintenance Contracts (AMC), 24/7 priority callouts, electrical, plumbing & handyman care.",
    description:
      "Comprehensive home maintenance and 24/7 technical support in Dubai. Customized AMC packages, electrical repairs, plumbing leaks, AC servicing, and handyman punch lists.",
    iconKey: "maintenance",
    hero: "Annual Maintenance Contracts (AMCs), 24/7 emergency support, electrical, plumbing, and property care across Dubai.",
    intro:
      "Protect your property value and eliminate maintenance headaches with Homzcare's comprehensive support solutions. Whether you need routine preventative care through a customized Annual Maintenance Contract (AMC) or emergency repairs for a midnight water leak, our certified technicians are on standby 24/7 across Dubai. We cover electrical, plumbing, HVAC, smart systems, and handyman punch lists with guaranteed quality workmanship.",
    included: [
      "Customized Annual Maintenance Contracts (AMCs) for villas, townhouses, and apartments",
      "Quarterly preventive AC deep servicing, coil cleaning, and gas pressure audits",
      "Electrical safety audits, distribution board (DB box) servicing, and breaker checks",
      "Plumbing audits, water heater inspections, booster pump repairs, and leak prevention",
      "Handyman punch-list hours included: TV mounting, shelf hanging, lock repairs",
      "Priority 24/7 emergency dispatch across all major Dubai communities",
      "Smart home, CCTV, and Wi-Fi technical maintenance and firmware updates",
      "Detailed digital maintenance reports with before-and-after photo documentation",
    ],
    process: [
      { step: "01", title: "Property audit", desc: "We inspect your AC units, plumbing manifolds, electrical boards, and smart systems." },
      { step: "02", title: "Customized plan", desc: "Tailored AMC package or on-demand service scope matching your home size." },
      { step: "03", title: "Preventative visits", desc: "Scheduled maintenance executed on your preferred dates." },
      { step: "04", title: "24/7 Peace of mind", desc: "Direct priority hotline for instant emergency callouts whenever you need help." },
    ],
    why: [
      "One accountable technical partner covering all trades under one roof",
      "Rapid 30-minute response time for emergency maintenance calls",
      "Licensed and background-verified technicians with photo ID",
      "Transparent pricing with zero hidden surcharges",
    ],
    pricing: "On-demand service calls start from AED 149. Annual AMC packages are customized based on property size, starting from AED 1,800/year.",
    related: ["ac-energy-management", "home-automation", "cctv-surveillance"],
    faqs: [
      {
        q: "What is included in a Homzcare Annual Maintenance Contract (AMC)?",
        a: "Our AMC packages include 3–4 scheduled AC deep services per year, routine plumbing and electrical check-ups, unlimited or discounted emergency callouts, and dedicated handyman punch-list hours.",
      },
      {
        q: "Do you offer emergency technical support on weekends and public holidays?",
        a: "Yes. Our emergency support team operates 24/7, 365 days a year across all Dubai residential and commercial districts.",
      },
      {
        q: "How fast can a technician arrive for an emergency plumbing or AC issue?",
        a: "Our mobile technical units are strategically stationed across Dubai with an average emergency arrival time of 30 to 45 minutes.",
      },
    ],
    keywords: [
      "Home maintenance Dubai",
      "AMC package Dubai",
      "Annual maintenance contract Dubai",
      "Emergency maintenance Dubai",
      "Electrician Dubai",
      "Plumber Dubai",
      "Villa maintenance Dubai",
      "Handyman Dubai",
    ],
  },
];

const slugAliases: Record<string, string> = {
  "smart-home": "home-automation",
  "cctv-security": "cctv-surveillance",
  "ac-services": "ac-energy-management",
  "home-maintenance": "maintenance-support",
  "wifi-networking": "home-automation",
  "electrical": "maintenance-support",
  "plumbing": "maintenance-support",
  "handyman": "maintenance-support",
  "painting": "maintenance-support",
  "water-tank-cleaning": "maintenance-support",
  "home-improvements": "maintenance-support",
};

export const serviceBySlug = (slug: string) => {
  const direct = services.find((s) => s.slug === slug);
  if (direct) return direct;
  const targetSlug = slugAliases[slug];
  if (targetSlug) return services.find((s) => s.slug === targetSlug);
  return undefined;
};

export type Area = {
  slug: string;
  name: string;
  description: string;
  propertyTypes: string[];
  nearby: string[];
  landmark: string;
};

export const areas: Area[] = [
  {
    slug: "dubai-marina",
    name: "Dubai Marina",
    description: "Apartments, penthouses, and a small number of townhouses. High foot traffic means CCTV and access control are popular.",
    propertyTypes: ["High-rise apartments", "Penthouses", "Marina townhouses"],
    nearby: ["JBR", "JLT", "Media City"],
    landmark: "Dubai Marina Mall",
  },
  {
    slug: "downtown-dubai",
    name: "Downtown Dubai",
    description: "Premium apartments and serviced residences near Burj Khalifa. Smart home and concierge maintenance are in high demand.",
    propertyTypes: ["Premium apartments", "Serviced residences", "Hotel apartments"],
    nearby: ["Business Bay", "DIFC", "Old Town"],
    landmark: "Burj Khalifa",
  },
  {
    slug: "business-bay",
    name: "Business Bay",
    description: "Offices, apartments, and mixed-use towers. Network cabling, CCTV, and access control are common requests.",
    propertyTypes: ["Offices", "Apartments", "Mixed-use towers"],
    nearby: ["Downtown Dubai", "DIFC"],
    landmark: "Tamani Arts, Business Bay",
  },
  {
    slug: "jbr",
    name: "Jumeirah Beach Residence (JBR)",
    description: "Beachfront apartments with high humidity exposure. AC servicing, Wi-Fi mesh, and balcony fixes are common.",
    propertyTypes: ["Beachfront apartments", "Short-term rentals"],
    nearby: ["Dubai Marina", "JLT"],
    landmark: "The Walk at JBR",
  },
  {
    slug: "jlt",
    name: "Jumeirah Lake Towers (JLT)",
    description: "Cluster-based apartments and offices. Network cabling, smart locks, and handyman punch lists are popular.",
    propertyTypes: ["Cluster apartments", "Offices", "Retail"],
    nearby: ["Dubai Marina", "JBR"],
    landmark: "JLT Park",
  },
  {
    slug: "deira",
    name: "Deira",
    description: "Older buildings, shops, and warehouses. Plumbing, electrical rewires, and CCTV refresh are common requests.",
    propertyTypes: ["Older apartments", "Shops", "Warehouses"],
    nearby: ["Bur Dubai", "Al Ras"],
    landmark: "Gold Souk",
  },
  {
    slug: "bur-dubai",
    name: "Bur Dubai",
    description: "Mixed residential and commercial. Electrical upgrades, plumbing fixes, and access control are common.",
    propertyTypes: ["Apartments", "Commercial units", "Older villas"],
    nearby: ["Deira", "Karama"],
    landmark: "Dubai Creek",
  },
  {
    slug: "al-barsha",
    name: "Al Barsha",
    description: "Villas, townhouses, and apartments near Mall of the Emirates. Wi-Fi mesh, CCTV, and AC servicing are popular.",
    propertyTypes: ["Villas", "Townhouses", "Apartments"],
    nearby: ["Dubai Hills", "Jumeirah"],
    landmark: "Mall of the Emirates",
  },
  {
    slug: "dubai-hills",
    name: "Dubai Hills",
    description: "Family villas and townhouses. Full villa CCTV, smart home, and AMCs are our most requested services here.",
    propertyTypes: ["Family villas", "Townhouses", "Apartments"],
    nearby: ["Al Barsha", "Arabian Ranches"],
    landmark: "Dubai Hills Mall",
  },
  {
    slug: "palm-jumeirah",
    name: "Palm Jumeirah",
    description: "Luxury beachfront villas and apartments. Smart home automation, AC servicing, and 24/7 maintenance support.",
    propertyTypes: ["Luxury villas", "Beachfront apartments", "Penthouses"],
    nearby: ["Dubai Marina", "JBR"],
    landmark: "Atlantis The Palm",
  },
];

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug);

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishDate: string;
  author: string;
  relatedService?: string;
  content: { h2: string; paragraphs: string[] }[];
  faqs?: { q: string; a: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-cctv-system-dubai-villa",
    title: "How to Choose a CCTV System for Your Dubai Villa",
    excerpt: "A practical buyer's guide for villa owners in Dubai. Camera count, recording time, night vision, and the mistakes to avoid.",
    category: "CCTV",
    readTime: "9 min read",
    publishDate: "2025-01-12",
    author: "Homzcare Team",
    relatedService: "cctv-security",
    content: [
      {
        h2: "What most Dubai villa owners get wrong",
        paragraphs: [
          "The most common mistake is buying a 4-camera kit from an online marketplace and expecting it to cover a 5-bedroom villa. The cameras are fine, but 4 cameras cannot watch a perimeter gate, a back garden, a side service door, a garage, and a front entrance at the same time. You end up with gaps and an app full of useless angles.",
          "The second common mistake is under-sizing the hard drive. A 1TB drive sounds big, but at 4MP continuous recording, it stores around 7 days. By the time something happens, the footage is gone.",
        ],
      },
      {
        h2: "How many cameras do you actually need",
        paragraphs: [
          "For a typical 4-5 bedroom Dubai villa, plan for 8 to 12 cameras. That covers the front gate, garage, side gate, back garden, ground floor entry, and first-floor balcony areas. For larger villas, add a camera for every 8 to 10 meters of perimeter wall.",
          "If budget is tight, prioritize the perimeter first. A villa with cameras only on doors and gates is still safer than one with cameras only inside.",
        ],
      },
      {
        h2: "Wired or wireless",
        paragraphs: [
          "For villas, go wired. PoE (Power over Ethernet) cameras are more reliable, give a cleaner image at night, and don't depend on your Wi-Fi. Wireless cameras are fine for small apartments where running cables is hard.",
          "If you do go wireless, check the Wi-Fi signal at every camera location before installation. We use a Wi-Fi heatmap for this.",
        ],
      },
      {
        h2: "How long should footage be stored",
        paragraphs: [
          "Plan for at least 30 days of continuous recording. That is enough to go back to last month if you need footage of an incident you only noticed later. We size hard drives to your camera count and resolution.",
        ],
      },
      {
        h2: "What to ask your installer",
        paragraphs: [
          "Ask for a written quote that lists every camera, every cable run, and the size of the hard drive. Ask who configures the app. Ask if the cables will be trunked or left on the surface. If the quote does not list these, the final price is usually higher.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does CCTV cost for a Dubai villa?",
        a: "A complete 8-camera wired CCTV system for a typical 4-bedroom Dubai villa, with NVR, 30 days of storage, and mobile app setup, typically ranges from AED 2,800 to AED 4,500 installed.",
      },
      {
        q: "Can I view my villa cameras from outside the UAE?",
        a: "Yes. Your CCTV system can be configured for remote viewing on iOS and Android apps. We test remote access from a different network before handover.",
      },
    ],
  },
  {
    slug: "annual-home-maintenance-checklist-uae",
    title: "Annual Home Maintenance Checklist for UAE Residents",
    excerpt: "The 12-month plan we walk our AMC clients through. Save it, print it, share it with your building manager.",
    category: "Home Maintenance",
    readTime: "8 min read",
    publishDate: "2025-02-04",
    author: "Homzcare Team",
    relatedService: "home-maintenance",
    content: [
      {
        h2: "Why an annual plan matters in the UAE",
        paragraphs: [
          "Air, sand, heat, and humidity are constant in the UAE. AC units run 8-9 months a year. Water heaters work harder. Insects and dust find their way into every filter. A single home visit per quarter covers the predictable problems before they become expensive ones.",
        ],
      },
      {
        h2: "Q1 - January to March",
        paragraphs: [
          "Start the year with a full AC deep service before the heat rises. Check smoke alarms and CO sensors. Test all GFCI sockets. Inspect silicone seals in bathrooms and balconies.",
        ],
      },
      {
        h2: "Q2 - April to June",
        paragraphs: [
          "Pre-summer AC check. Clean filters, check gas pressure, clear drain lines. This is the busiest AC window of the year, so book early. Inspect window and door seals before the AC runs flat-out.",
        ],
      },
      {
        h2: "Q3 - July to September",
        paragraphs: [
          "Mid-summer inspection. AC strain is highest. Check electrical loads, especially if you added a smart home system. Inspect external lights and outdoor cameras for heat damage.",
        ],
      },
      {
        h2: "Q4 - October to December",
        paragraphs: [
          "Cooler months. This is the best window for outdoor work, painting, water tank cleaning, and balcony resealing. Schedule the annual plumbing check and a water heater descale.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does an annual maintenance contract cost in Dubai?",
        a: "A standard villa AMC with 4 scheduled visits per year starts around AED 2,400 per year. Apartment AMCs are usually lower, depending on included services.",
      },
      {
        q: "Can I build my own maintenance plan?",
        a: "Yes. We can do a one-time inspection and hand you a written checklist. You then book individual services as needed.",
      },
    ],
  },
  {
    slug: "smart-home-upgrades-that-add-value",
    title: "Smart Home Upgrades That Add Value to Your Property",
    excerpt: "Which smart home upgrades actually move the needle on resale and rental value in Dubai, and which are overkill.",
    category: "Smart Home",
    readTime: "7 min read",
    publishDate: "2025-02-22",
    author: "Homzcare Team",
    relatedService: "smart-home",
    content: [
      {
        h2: "What buyers and tenants in Dubai actually want",
        paragraphs: [
          "Most buyers and tenants don't care about a flashy smart speaker. They care about a few specific things: reliable Wi-Fi in every room, a smart lock they don't have to think about, and AC they can switch off from the office. Get those three right and the rest is decoration.",
        ],
      },
      {
        h2: "The three upgrades that pay back",
        paragraphs: [
          "Mesh Wi-Fi, a smart lock on the main door, and a smart AC controller. Together they cost between AED 2,500 and AED 4,500 installed, and they are the first things a tech-savvy tenant or buyer will ask about.",
        ],
      },
      {
        h2: "Upgrades that are nice but not essential",
        paragraphs: [
          "Smart lighting scenes, motorized curtains, and voice control. These add quality-of-life, but they don't move rental or resale value much in Dubai's current market.",
        ],
      },
      {
        h2: "What to avoid",
        paragraphs: [
          "Cheap no-name devices from marketplaces. They look fine on day one, drop off the network at month three, and there is no app support. Stick to mainstream brands with multi-year firmware support.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does it cost to make a Dubai apartment smart?",
        a: "A practical 2-bedroom smart home package (mesh Wi-Fi, smart lock, AC controller, smart switches in the living room) typically ranges from AED 2,500 to AED 4,500 including installation.",
      },
    ],
  },
  {
    slug: "why-wifi-slow-and-how-to-fix-it",
    title: "Why Your Wi-Fi Is Slow (and How to Fix It)",
    excerpt: "The four most common reasons Dubai homes have slow Wi-Fi, and the actual fixes that work.",
    category: "Wi-Fi & Networking",
    readTime: "6 min read",
    publishDate: "2025-03-08",
    author: "Homzcare Team",
    relatedService: "wifi-networking",
    content: [
      {
        h2: "It's almost never your internet speed",
        paragraphs: [
          "Most Dubai homes with 'slow Wi-Fi' have a 500Mbps or 1Gbps plan. The plan is fine. The router sitting next to the DEWA meter room in the living room cannot cover a 4-bedroom villa. That is the problem.",
        ],
      },
      {
        h2: "The four usual suspects",
        paragraphs: [
          "The router is in the wrong place (corner of the house, inside a cupboard, or behind the TV). The walls are thick concrete block. The 5GHz band is dropping in distant rooms. There are too many devices on one network.",
        ],
      },
      {
        h2: "The fix",
        paragraphs: [
          "Move the router to a central location, or add a mesh system. In villas, plan for one mesh node per floor. For 4K streaming, gaming, or home office work, run a Cat6 cable to a desktop access point in the most-used room.",
        ],
      },
      {
        h2: "When to call a pro",
        paragraphs: [
          "If you have already tried moving the router and adding a Wi-Fi extender, and the upstairs bedrooms still buffer, it's time for a Wi-Fi heatmap and a proper network design. We do this as a paid survey, then you decide if you want to install the recommended system.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a Wi-Fi mesh system cost in Dubai?",
        a: "A 3-pack mesh system with installation starts at AED 950. Full villa systems with 3-4 ceiling-mounted access points and cabling range from AED 2,500 to AED 5,500.",
      },
    ],
  },
  {
    slug: "ac-maintenance-before-summer-dubai",
    title: "AC Maintenance Before Summer: A Dubai Homeowner's Guide",
    excerpt: "Do this in March and you will not be the person calling at 11pm in July.",
    category: "AC Services",
    readTime: "7 min read",
    publishDate: "2025-03-18",
    author: "Homzcare Team",
    relatedService: "ac-services",
    content: [
      {
        h2: "Why March matters",
        paragraphs: [
          "By April, every AC company in Dubai is fully booked. By June, the emergency callout fee doubles. Booking your AC service in March means a same-day slot, no rush fees, and a quiet summer.",
        ],
      },
      {
        h2: "What a proper pre-summer AC service covers",
        paragraphs: [
          "Filter cleaning or replacement, indoor coil cleaning, outdoor coil cleaning, condensate drain flush, gas pressure check, electrical connection check, and a thermostat calibration. Anything less is not a real service.",
        ],
      },
      {
        h2: "The sign your AC needs more than a service",
        paragraphs: [
          "Weak cooling after a clean, water dripping inside the unit, or a burning smell. These are repair signs, not service signs. Get them checked before the heat hits.",
        ],
      },
      {
        h2: "Annual contracts beat panic calls",
        paragraphs: [
          "If you have more than 3 AC units, an annual AC contract is cheaper than three panic calls. The contract includes 4 scheduled services and priority summer response.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does AC servicing cost in Dubai?",
        a: "A standard deep clean for a split unit starts at AED 199. Gas refilling starts at AED 350. Full annual contracts for 3-4 units typically start at AED 1,200 per year.",
      },
    ],
  },
  {
    slug: "what-to-look-for-hiring-handyman-dubai",
    title: "What to Look for When Hiring a Handyman in Dubai",
    excerpt: "Six things to check before letting a handyman into your home. Plus the questions that filter out the cowboys.",
    category: "Handyman",
    readTime: "6 min read",
    publishDate: "2025-04-02",
    author: "Homzcare Team",
    relatedService: "handyman",
    content: [
      {
        h2: "License and insurance first",
        paragraphs: [
          "If the handyman cannot show a trade license or insurance, walk away. Handyman work touches electrical, plumbing, and structural items. If something goes wrong and they are unlicensed, your home insurance will not cover it.",
        ],
      },
      {
        h2: "A real, fixed quote",
        paragraphs: [
          "Cowboys quote by the hour and run the timer. A real handyman gives you a fixed price for the list of jobs you sent. If they cannot give a fixed price, they have not read the list.",
        ],
      },
      {
        h2: "Tools and fixings on board",
        paragraphs: [
          "A handyman who arrives with a small toolbox and asks to use your drill is going to take twice as long. A professional shows up in a van with the tools, anchors, screws, and silicone they need.",
        ],
      },
      {
        h2: "Cleanup",
        paragraphs: [
          "Floor dust, drywall shavings, and cardboard. If cleanup is not part of the job, write it into the quote. We always include a cleanup pass and a vacuum before we leave.",
        ],
      },
      {
        h2: "Reviews and references",
        paragraphs: [
          "Look for Google reviews with names and photos. A handyman with 30+ genuine reviews in Dubai is real. A handyman with 5 reviews all from the same week is suspicious.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a handyman cost in Dubai?",
        a: "A standard visit starts at AED 199 for the first hour. A punch list of 5-7 small jobs is usually a fixed-price package of AED 350 to AED 600.",
      },
    ],
  },
];

export const blogBySlug = (slug: string) => blogPosts.find((b) => b.slug === slug);
