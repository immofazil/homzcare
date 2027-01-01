export type Service = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  included: string[];
  related: string[];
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
    included: [
      "Ultra HD 4K & 8MP IP security cameras with full color night vision",
      "Network Video Recorder (NVR/DVR) with 30 to 90 days continuous recording",
      "AI human detection, vehicle recognition, and customizable motion tripwires",
      "Concealed Cat6 PoE cabling and weatherproof outdoor conduit",
      "Smart video doorbells with 2-way audio communication",
      "Encrypted mobile app setup for iOS and Android with multi-user access",
      "Perimeter intrusion detection and automated lighting triggers",
      "Annual maintenance contracts (AMC) and CCTV system health audits",
    ],
    related: ["access-control", "home-automation", "smart-lighting"],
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
    related: ["home-automation", "audio-video-solutions", "ac-energy-management"],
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
    related: ["cctv-surveillance", "home-automation", "maintenance-support"],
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
    related: ["smart-lighting", "ac-energy-management", "cctv-surveillance", "audio-video-solutions"],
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
    tagline: "AC maintenance, coil deep cleaning, duct sanitization, emergency repair, and smart thermostat tuning.",
    description:
      "Licensed AC maintenance, AC repair, and AC duct cleaning in Dubai including Palm Jumeirah and Dubai Springs. Smart thermostats, deep coil sanitization, refrigerant balancing, and DEWA energy optimization.",
    included: [
      "Scheduled AC maintenance, airflow diagnostics, and filter sanitization",
      "Smart thermostat installation, wiring, and multi-zone automation (Nest, Ecobee, Honeywell)",
      "24/7 Emergency AC breakdown troubleshooting and mechanical repair",
      "Deep coil pressure washing, chemical sanitization, and antibacterial treatment",
      "Refrigerant gas top-up (R410A, R22, R32) and electronic leak detection",
      "Compressor, capacitor, contactor, and fan motor replacement",
      "Condensate drain line clearing, sanitization, and indoor leak prevention",
      "Full AC duct cleaning, vent disinfection, and indoor air quality improvements",
    ],
    related: ["home-automation", "maintenance-support", "smart-lighting"],
    keywords: [
      "AC maintenance Dubai",
      "AC repair Dubai",
      "AC service Dubai",
      "AC duct cleaning Dubai",
      "AC maintenance Palm Jumeirah",
      "AC maintenance Dubai Springs",
      "Smart thermostat Dubai",
      "AC coil cleaning Dubai",
    ],
  },
  {
    slug: "audio-video-solutions",
    name: "Audio & Video Solutions & Home Theater Dubai",
    shortName: "Audio & Video Solutions",
    tagline: "Multi-room audio distribution, architectural ceiling speakers, home cinema & 4K video switching.",
    description:
      "Professional audio and video installation in Dubai. Multi-room music systems, ceiling speakers, home theater acoustic setup, OLED TV wall mounting, and commercial AV.",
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
    related: ["home-automation", "smart-lighting", "cctv-surveillance"],
    keywords: [
      "Home theatre Dubai",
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
    name: "Maintenance, Cleaning & 24/7 Technical Support Dubai",
    shortName: "Maintenance & Support",
    tagline: "Annual Maintenance Contracts (AMC), residential deep cleaning, electrical, plumbing & 24/7 handyman care.",
    description:
      "Comprehensive home maintenance, residential deep cleaning, and 24/7 technical support in Dubai including Palm Jumeirah and Dubai Springs. Customized AMC packages, water tank cleaning, electrical repairs, plumbing, and AC servicing.",
    included: [
      "Customized Annual Maintenance Contracts (AMCs) for villas, townhouses, and apartments",
      "Residential deep cleaning, move-in and post-renovation cleaning, and kitchen sanitization",
      "Quarterly preventive AC maintenance, coil cleaning, and gas pressure audits",
      "Water tank cleaning and food-grade domestic water disinfection",
      "Electrical safety audits, distribution board (DB box) servicing, and breaker checks",
      "Plumbing audits, water heater inspections, booster pump repairs, and leak prevention",
      "Handyman punch-list hours included: TV mounting, shelf hanging, lock repairs",
      "Priority 24/7 emergency dispatch across Palm Jumeirah, Dubai Springs, and all Dubai areas",
    ],
    related: ["ac-energy-management", "home-automation", "cctv-surveillance"],
    keywords: [
      "Home maintenance Dubai",
      "Cleaning services Dubai",
      "Residential deep cleaning Dubai",
      "Property care Dubai",
      "AMC package Dubai",
      "Annual maintenance contract Dubai",
      "Villa maintenance Palm Jumeirah",
      "Villa maintenance Dubai Springs",
      "Electrician Dubai",
      "Plumber Dubai",
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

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
    slug: "dubai-springs",
    name: "Dubai Springs",
    description: "Private family villas in Dubai Springs. Dedicated AC maintenance, villa deep cleaning, water tank sanitization, and smart home upgrades.",
    propertyTypes: ["Family villas", "Lakefront villas"],
    nearby: ["The Meadows", "Jumeirah Golf Estates", "Al Barsha"],
    landmark: "Springs Souk",
  },
  {
    slug: "jumeirah-golf-estates",
    name: "Jumeirah Golf Estates",
    description: "Independent and estate villas across Jumeirah Golf Estates. Full-villa AC servicing, perimeter CCTV security, deep cleaning, and Annual Maintenance Contracts.",
    propertyTypes: ["Golf course villas", "Estate villas"],
    nearby: ["Dubai Springs", "Dubai Hills Estate", "Palm Jumeirah"],
    landmark: "Jumeirah Golf Estates Clubhouse",
  },
  {
    slug: "jbr",
    name: "Jumeirah Beach Residence (JBR)",
    description: "Dedicated villa care in Jumeirah Beach Residence (JBR) addressing coastal humidity with anti-corrosion AC servicing, deep cleaning, and weatherproof smart security.",
    propertyTypes: ["Coastal villas", "Beachfront villas"],
    nearby: ["Palm Jumeirah", "Dubai Springs", "Al Barsha"],
    landmark: "The Walk at JBR",
  },
  {
    slug: "dubai-hills",
    name: "Dubai Hills Estate",
    description: "Modern family villas and golf course estates in Dubai Hills Estate. Full-villa CCTV, smart home automation, AC maintenance, and AMCs.",
    propertyTypes: ["Family villas", "Golf course villas"],
    nearby: ["Al Barsha", "Dubai Springs", "Jumeirah Golf Estates"],
    landmark: "Dubai Hills Mall & Golf Club",
  },
  {
    slug: "al-barsha",
    name: "Al Barsha",
    description: "Independent villas only across Al Barsha. Multi-zone AC duct cleaning, water tank sanitization, outdoor security lighting, and 24/7 MEP care.",
    propertyTypes: ["Independent villas", "Compound villas"],
    nearby: ["Dubai Hills Estate", "Dubai Springs", "Palm Jumeirah"],
    landmark: "Mall of the Emirates",
  },
  {
    slug: "palm-jumeirah",
    name: "Palm Jumeirah",
    description: "Signature and frond beachfront villas on Palm Jumeirah. Specialized AC maintenance, villa deep cleaning, smart home automation, and 24/7 technical support.",
    propertyTypes: ["Beachfront villas", "Signature frond villas"],
    nearby: ["Jumeirah Beach Residence (JBR)", "Dubai Springs", "Jumeirah Golf Estates"],
    landmark: "Atlantis The Palm",
  },
];
