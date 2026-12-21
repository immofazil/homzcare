export interface RadialProvisionItem {
  iconKey: string;
  title: string;
  desc: string;
}

export interface ServiceProvisionConfig {
  slug: string;
  accentColor: string;
  centerImage: string;
  centerLabel: string;
  items: [
    RadialProvisionItem,
    RadialProvisionItem,
    RadialProvisionItem,
    RadialProvisionItem,
    RadialProvisionItem,
    RadialProvisionItem,
    RadialProvisionItem,
    RadialProvisionItem
  ];
}

export const SERVICE_PROVISIONS_CONFIGS: Record<string, ServiceProvisionConfig> = {
  "cctv-surveillance": {
    slug: "cctv-surveillance",
    accentColor: "#0D9488", // HomzCare CCTV Teal
    centerImage: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&auto=format&fit=crop&q=80",
    centerLabel: "Included in every CCTV installation",
    items: [
      {
        iconKey: "camera",
        title: "4K IP cameras",
        desc: "Ultra HD sensors with full color night vision and low-distortion wide lenses.",
      },
      {
        iconKey: "server",
        title: "NVR or DVR recording",
        desc: "Surveillance hard drives with 30 to 90 days continuous storage.",
      },
      {
        iconKey: "moon",
        title: "Night visibility tuning",
        desc: "Smart dual-illumination infrared and warm white perimeter floodlights.",
      },
      {
        iconKey: "chip",
        title: "Motion and zone setup",
        desc: "AI human and vehicle classification with custom motion tripwire triggers.",
      },
      {
        iconKey: "bolt",
        title: "Concealed Cat6 PoE cabling",
        desc: "Solid copper cabling routed through concealed conduits and trunking.",
      },
      {
        iconKey: "sun",
        title: "Weatherproof outdoor conduit",
        desc: "UV-resistant IP66/IP67 junction boxes withstand Dubai 50°C summer heat.",
      },
      {
        iconKey: "mobile",
        title: "Mobile app setup & user access",
        desc: "Encrypted remote live view, multi-user accounts, and instant push notifications.",
      },
      {
        iconKey: "checklist",
        title: "Testing & handover checklist",
        desc: "SIRA-aligned angle calibration, video retention verification, and user training.",
      },
    ],
  },

  "smart-lighting": {
    slug: "smart-lighting",
    accentColor: "#D97706", // Amber / Warm Glow
    centerImage: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop&q=80",
    centerLabel: "Included in every Smart Lighting installation",
    items: [
      {
        iconKey: "bulb",
        title: "Smart switch & dimmer modules",
        desc: "Concealed micro-modules fitted behind existing plates with zero wall damage.",
      },
      {
        iconKey: "swatch",
        title: "Automated scene programming",
        desc: "One-touch scenes: Welcome Home, Cinema, Dinner, and Night Light.",
      },
      {
        iconKey: "sparkles",
        title: "Architectural LED & cove control",
        desc: "Smooth 0 to 100% flicker-free dimming for ceiling coves and magnetic tracks.",
      },
      {
        iconKey: "clock",
        title: "Circadian schedule automation",
        desc: "Dynamic color warmth and brightness shifting aligned with natural daylight.",
      },
      {
        iconKey: "chip",
        title: "Motion sensor illumination",
        desc: "Hands-free pathway, bathroom, and dressing room lighting triggers.",
      },
      {
        iconKey: "mic",
        title: "Voice assistant integration",
        desc: "Seamless voice commands with Apple Siri, Amazon Alexa, and Google Home.",
      },
      {
        iconKey: "grid",
        title: "Wireless scene keypads",
        desc: "Custom engraved multi-button battery or magnetic wall remotes.",
      },
      {
        iconKey: "checklist",
        title: "Testing, app setup & tutorial",
        desc: "Full scene tuning, smartphone app pairing, and family walkthrough.",
      },
    ],
  },

  "access-control": {
    slug: "access-control",
    accentColor: "#2563EB", // Security Blue
    centerImage: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop&q=80",
    centerLabel: "Included in every Access Control installation",
    items: [
      {
        iconKey: "fingerprint",
        title: "Biometric fingerprint reader",
        desc: "Sub-second optical sensor with encrypted template storage for all users.",
      },
      {
        iconKey: "key",
        title: "Numeric PIN & RFID cards",
        desc: "Anti-peep touch keypad with RFID cards and mechanical emergency keys.",
      },
      {
        iconKey: "camera",
        title: "Smart video doorbell setup",
        desc: "2K HDR camera with two-way crystal audio and real-time visitor alerts.",
      },
      {
        iconKey: "mobile",
        title: "Mobile app & remote unlock",
        desc: "Encrypted remote unlocking and temporary guest e-key generation.",
      },
      {
        iconKey: "lock",
        title: "Gate & strike lock integration",
        desc: "Heavy-duty electric strike or magnetic lock wiring for pedestrian gates.",
      },
      {
        iconKey: "shield",
        title: "Auto-lock & tamper sensors",
        desc: "Instant magnetic door position sensing with audible anti-tamper alarms.",
      },
      {
        iconKey: "tools",
        title: "Precision mortise door fitting",
        desc: "Accurate latch alignment for wooden, aluminum, and glass doors.",
      },
      {
        iconKey: "checklist",
        title: "Testing & jump-start handover",
        desc: "External USB emergency jump-start testing and complete admin training.",
      },
    ],
  },

  "home-automation": {
    slug: "home-automation",
    accentColor: "#6366F1", // Indigo Tech
    centerImage: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&auto=format&fit=crop&q=80",
    centerLabel: "Included in every Home Automation installation",
    items: [
      {
        iconKey: "hub",
        title: "Central smart home hub",
        desc: "Multi-protocol bridge supporting Matter, Thread, Zigbee 3.0, and local processing.",
      },
      {
        iconKey: "curtain",
        title: "Motorized curtain & blind motors",
        desc: "Whisper-quiet electric track motors synced with sunrise and sunset schedules.",
      },
      {
        iconKey: "sliders",
        title: "Smart climate & AC sync",
        desc: "Multi-room temperature balancing and occupancy-based cooling setbacks.",
      },
      {
        iconKey: "shield",
        title: "Unified safety sensor mesh",
        desc: "Connected water leak detectors, door contacts, and smoke alert integration.",
      },
      {
        iconKey: "sparkles",
        title: "Custom automated routines",
        desc: "Preset automations: Morning Wake-Up, Movie Mode, and Vacation Simulation.",
      },
      {
        iconKey: "speaker",
        title: "Whole-home voice control",
        desc: "Siri HomePod, Alexa Echo, and Google Nest voice control across all rooms.",
      },
      {
        iconKey: "home",
        title: "Wall-mounted touch screen",
        desc: "Dedicated high-resolution touch controller for master suite or foyer.",
      },
      {
        iconKey: "checklist",
        title: "System calibration & training",
        desc: "Ecosystem stress-testing, remote backup creation, and in-person walkthrough.",
      },
    ],
  },

  "ac-energy-management": {
    slug: "ac-energy-management",
    accentColor: "#0284C7", // Cooling Cyan
    centerImage: "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=600&auto=format&fit=crop&q=80",
    centerLabel: "Included in every AC & Energy installation",
    items: [
      {
        iconKey: "sliders",
        title: "Smart thermostat installation",
        desc: "Nest, Ecobee, or Honeywell smart thermostats configured with multi-stage cooling.",
      },
      {
        iconKey: "sparkles",
        title: "Deep coil pressure wash",
        desc: "High-pressure antibacterial coil sanitization and dust removal for max airflow.",
      },
      {
        iconKey: "bolt",
        title: "Refrigerant pressure tuning",
        desc: "R410A / R22 / R32 pressure diagnostics, gas top-up, and electronic leak checks.",
      },
      {
        iconKey: "wrench",
        title: "Condensate drain line clearing",
        desc: "Drain line pressure flush and anti-fungal treatment preventing ceiling water leaks.",
      },
      {
        iconKey: "chip",
        title: "Compressor & motor checkup",
        desc: "Capacitor rating tests, contactor inspection, and fan motor bearing checks.",
      },
      {
        iconKey: "shield",
        title: "Air filter & duct sanitization",
        desc: "High-grade filter disinfection and indoor air quality airflow balancing.",
      },
      {
        iconKey: "arrows",
        title: "Automated door-window setbacks",
        desc: "Sensors automatically throttle AC cooling when balcony doors are opened.",
      },
      {
        iconKey: "checklist",
        title: "Performance test & report",
        desc: "Delta-T temperature verification and DEWA energy efficiency audit report.",
      },
    ],
  },

  "audio-video-solutions": {
    slug: "audio-video-solutions",
    accentColor: "#8B5CF6", // Acoustic Violet
    centerImage: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80",
    centerLabel: "Included in every Audio & Video installation",
    items: [
      {
        iconKey: "speaker",
        title: "Multi-room audio streaming",
        desc: "High-resolution wireless audio synchronization across indoor and outdoor zones.",
      },
      {
        iconKey: "music",
        title: "Frameless in-ceiling speakers",
        desc: "Flush-mount architectural speakers with paintable grilles blending into ceilings.",
      },
      {
        iconKey: "tv",
        title: "4K laser projector & screen",
        desc: "True 4K HDR projection with ambient-light-rejecting (ALR) motorized screens.",
      },
      {
        iconKey: "sparkles",
        title: "Dolby Atmos surround receiver",
        desc: "Multi-channel immersive audio decoding with dedicated active subwoofers.",
      },
      {
        iconKey: "sun",
        title: "All-weather garden soundscapes",
        desc: "IP66 waterproof landscape speakers and underground subwoofer installations.",
      },
      {
        iconKey: "server",
        title: "Concealed HDMI matrix & rack",
        desc: "Centralized 4K/8K matrix switching with clean concealed in-wall cable conduit.",
      },
      {
        iconKey: "tools",
        title: "TV wall mounting & trunking",
        desc: "Heavy-duty tilt or swivel bracket mounting with zero exposed wires.",
      },
      {
        iconKey: "checklist",
        title: "Room acoustic tuning & handover",
        desc: "DSP microphone room calibration, streaming apps linking, and remote config.",
      },
    ],
  },

  "maintenance-support": {
    slug: "maintenance-support",
    accentColor: "#EA580C", // Technical Safety Amber
    centerImage: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600&auto=format&fit=crop&q=80",
    centerLabel: "Included in every Maintenance package",
    items: [
      {
        iconKey: "document",
        title: "Comprehensive AMC contract",
        desc: "Customized preventative maintenance plans covering villas, flats, and offices.",
      },
      {
        iconKey: "wrench",
        title: "Quarterly preventative AC service",
        desc: "Routine coil cleaning, filter change, refrigerant pressure checks, and flush.",
      },
      {
        iconKey: "bolt",
        title: "Electrical DB box inspection",
        desc: "Circuit breaker thermal check, safety ELCB testing, and load balancing.",
      },
      {
        iconKey: "sparkles",
        title: "Plumbing & water heater audit",
        desc: "Booster pump pressure calibration, valve tests, and proactive leak repairs.",
      },
      {
        iconKey: "tools",
        title: "Handyman punch-list hours",
        desc: "Dedicated technician hours for hanging fixtures, fixing hinges, and sealants.",
      },
      {
        iconKey: "clock",
        title: "Priority 24/7 emergency dispatch",
        desc: "Guaranteed rapid-response mobile technical teams across all Dubai communities.",
      },
      {
        iconKey: "signal",
        title: "Smart systems & Wi-Fi support",
        desc: "Regular router, CCTV camera, NVR storage, and firmware health updates.",
      },
      {
        iconKey: "badge",
        title: "Digital photo reports & handover",
        desc: "Detailed before-and-after maintenance logs with transparent service records.",
      },
    ],
  },
};

export function getServiceProvisionsConfig(slug: string): ServiceProvisionConfig {
  return SERVICE_PROVISIONS_CONFIGS[slug] || SERVICE_PROVISIONS_CONFIGS["cctv-surveillance"];
}
