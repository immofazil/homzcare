import type { StaticImageData } from "next/image";
import type { ServiceFaqItem } from "./ServiceFaqAccordion";

export interface ServiceZoneSpec {
  label: string;
  value: string;
}

export interface ServiceZone {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  detail: string;
  image: string | StaticImageData;
  imageAlt: string;
  specs: ServiceZoneSpec[];
}

import cctvHeroImg from "@/assets/images/cctv_villa_hero_1798035530702.jpg";
import cctvGateImg from "@/assets/images/cctv_perimeter_gate_1798035535015.jpg";
import cctvNightImg from "@/assets/images/cctv_night_optics_1798035533388.jpg";
import cctvNvrImg from "@/assets/images/cctv_nvr_rack_1798035531631.jpg";

export interface ServiceHeroSpec {
  label: string;
  value: string;
}

export interface ServiceExecutionStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceStandardBlock {
  title: string;
  description: string;
}

export interface ServicePackageRow {
  name: string;
  property: string;
  col2: string;
  col3: string;
  col4Primary: string;
  col4Secondary: string;
  price: string;
  whatsappText: string;
}

export interface ServicePageData {
  slug: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  ogDescription: string;
  schemaName: string;
  schemaDescription: string;

  // Section 1: Hero
  heroImage: string | StaticImageData;
  heroImageAlt: string;
  heroTitle: string;
  heroSummary: string;
  heroWhatsappText: string;
  heroSpecs: ServiceHeroSpec[];

  // Section 2: Intro Split (matching /services + /about)
  introHeading: string;
  introParagraph: string;
  introHighlights: Array<{ lead: string; strong: string }>;
  introImage: string | StaticImageData;
  introImageAlt: string;

  // Section 3: What We Cover (2x2 Chamfered Photo Cards matching /areas-we-serve)
  explorerHeading: string;
  explorerHighlight: string;
  explorerIntro: string;
  explorerAriaLabel: string;
  zones: ServiceZone[];

  // Section 5: Overlapping Navy Strip Pillars (matching /about IdentityVisionValues)
  stripPillars: [string, string, string];

  // Section 3: Engineering Execution & Standards
  executionHeading: string;
  executionParagraph1: string;
  executionParagraph2: string;
  executionSteps: ServiceExecutionStep[];
  standards: [ServiceStandardBlock, ServiceStandardBlock];
  brandsLabel: string;
  supportedBrands: string[];

  // Section 4: Transparent Starting Packages
  packagesHeading: string;
  packagesIntro: string;
  packagesNote: string;
  tableColumns: [string, string, string, string, string];
  packages: ServicePackageRow[];

  // Section 5: FAQs
  faqs: ServiceFaqItem[];

  // Section 6: Quote & Direct Dispatch
  quoteHeading: string;
  quoteIntro: string;
  formTitle: string;
  formSubtitle: string;
  emailSubject: string;
}

const VILLA_COMMUNITIES_SENTENCE =
  "All work is carried out by our in-house licensed team across Dubai Springs, Jumeirah Golf Estates, Jumeirah Beach Residence, Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah.";

export const SERVICE_PAGES_DATA: Record<string, ServicePageData> = {
  "cctv-surveillance": {
    slug: "cctv-surveillance",
    shortName: "CCTV & Surveillance",
    metaTitle: "CCTV & Surveillance Installation in Dubai | 4K PoE Villa Security",
    metaDescription:
      "Hardwired 4K PoE CCTV installation for private Dubai villas. Concealed Cat6 cabling, IP67 heat-rated cameras, private local NVR storage, and encrypted mobile viewing.",
    ogDescription:
      "Hardwired 4K PoE CCTV systems installed for private Dubai villas with concealed cabling, local NVR storage, and SIRA-aligned placement.",
    schemaName: "CCTV & Surveillance Installation Dubai",
    schemaDescription:
      "Hardwired 4K PoE CCTV installation, concealed Cat6 cabling, local NVR storage, and encrypted mobile access for private Dubai villas.",

    heroImage: "/generated/hero-blog.jpg",
    heroImageAlt:
      "Modern Dubai limestone villa at dusk with discreet exterior surveillance lighting",
    heroTitle: "CCTV & Surveillance for Dubai Villas",
    heroSummary:
      "Hardwired 4K PoE camera systems installed with concealed Cat6 cabling, heat-rated IP67 optics, and private local NVR storage so you keep full ownership of your footage with zero monthly subscriptions.",
    heroWhatsappText:
      "Hello Homzcare, I would like to request a free CCTV & surveillance quotation for my villa in Dubai.",
    heroSpecs: [
      { label: "Optical Resolution", value: "4K Ultra HD (8MP)" },
      { label: "Cabling Architecture", value: "Hardwired Cat6 PoE" },
      { label: "Outdoor Rating", value: "IP67 Heat & Dust Sealed" },
      { label: "Local Retention", value: "30 to 90 Days Continuous" },
      { label: "Compliance", value: "Dubai SIRA Aligned" },
    ],

    introHeading: "Wired 4K villa security built for Dubai summers.",
    introParagraph:
      "Consumer Wi-Fi cameras drop signal behind reinforced concrete villa walls and lose battery life in 50°C heat. Homzcare installs hardwired pure-copper Cat6 PoE cameras with concealed conduit and a private local NVR inside your home across Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah.",
    introHighlights: [
      { lead: "Hardwired 4K PoE optics with", strong: "concealed Cat6 conduit and zero loose wires" },
      { lead: "Private local NVR storage with", strong: "30 to 90 days continuous recording and AED 0 cloud fees" },
      { lead: "Heat-sealed IP67 metal housings rated for", strong: "Dubai summer heat, dust, and coastal humidity" },
      { lead: "Encrypted iOS & Android live viewing plus", strong: "hands-on playback and app handover" },
    ],
    introImage: "/generated/svc-cctv.jpg",
    introImageAlt: "Matte-white IP67 dome CCTV camera mounted cleanly on a Dubai villa driveway gate",

    explorerHeading: "Coverage planned around",
    explorerHighlight: "real villa blind spots",
    explorerIntro:
      "Every exterior camera position is selected for glare balance, weather protection, and clean architectural mounting.",
    explorerAriaLabel: "Dubai villa surveillance coverage zones",
    stripPillars: [
      "SIRA-Aligned Placement",
      "AED 0 Monthly Fees",
      "Concealed Cat6 Cabling",
    ],
    zones: [
      {
        id: "driveway-gate",
        tabLabel: "Driveway & Gate",
        title: "Gate Approach and Vehicle Entry",
        summary:
          "Wide dynamic range optics handle harsh midday Dubai sun and bright car headlights at night without washing out faces or number plates.",
        detail:
          "We mount low-profile matte-white turret cameras along the gate fascia or soffit line so cables stay hidden inside conduit, keeping the villa elevation clean.",
        image: cctvGateImg,
        imageAlt:
          "Matte-white IP67 turret CCTV camera mounted cleanly on a modern Dubai villa driveway gate fascia",
        specs: [
          { label: "Camera Style", value: "4K Metal Turret (8MP)" },
          { label: "Field of View", value: "2.8mm Wide-Angle / Varifocal" },
          { label: "Glare Handling", value: "120dB True WDR" },
          { label: "Weather Seal", value: "IP67 Dust & Heat Rated" },
          { label: "Cable Path", value: "Concealed Cat6 PoE Conduit" },
        ],
      },
      {
        id: "perimeter-eaves",
        tabLabel: "Perimeter & Eaves",
        title: "Full Roofline and Side-Passage Coverage",
        summary:
          "Overlapping sightlines along perimeter boundary walls eliminate blind spots around side walkways, maid entrances, and service gates.",
        detail:
          "Every exterior dome is tucked under roof eaves or timber soffits and sealed against sandstorms and 50°C ambient heat, drawing power and video over one shielded cable.",
        image: cctvHeroImg,
        imageAlt:
          "Discreet architectural dome CCTV camera integrated into warm recessed soffit lighting on a dusk Dubai villa",
        specs: [
          { label: "Camera Style", value: "4K Vandal-Resistant Dome (IK10)" },
          { label: "Smart Alerts", value: "Human & Vehicle Classification" },
          { label: "Mounting Height", value: "2.8m to 3.4m Under Eaves" },
          { label: "Weather Seal", value: "IP67 Sealed Aluminum Housing" },
          { label: "Cable Path", value: "Internal Roof Void & Soffit" },
        ],
      },
      {
        id: "garden-pool",
        tabLabel: "Garden & Pool",
        title: "Low-Light Courtyard and Rear Access",
        summary:
          "Large-aperture low-light sensors maintain crisp color detail across landscaped gardens, travertine patios, and poolside boundaries after dusk.",
        detail:
          "Instead of harsh floodlights that disturb outdoor dining areas, calibrated starlight optics use existing pathway lighting to deliver clear night footage with fewer false alerts.",
        image: cctvNightImg,
        imageAlt:
          "Twilight Dubai villa courtyard, olive trees, and pool area monitored with full-color low-light surveillance optics",
        specs: [
          { label: "Night Optics", value: "Full-Color Low-Light + 30m IR" },
          { label: "Aperture", value: "F1.0 Large-Sensor Lens" },
          { label: "False Alert Filter", value: "Ignores Trees, Pets & Shadows" },
          { label: "Weather Seal", value: "IP67 Corrosion-Resistant Finish" },
          { label: "Privacy Masking", value: "Neighboring Plot Zones Blocked" },
        ],
      },
      {
        id: "nvr-rack",
        tabLabel: "NVR & Rack Room",
        title: "Structured Patching and Private Local Storage",
        summary:
          "All camera feeds terminate inside a neatly dressed wall cabinet housing a dedicated 4K NVR with surveillance-grade hard drives.",
        detail:
          "Every Cat6 run is labeled by zone, tested for line integrity, and paired with encrypted mobile viewing so your recordings stay private inside your villa with zero monthly cloud fees.",
        image: cctvNvrImg,
        imageAlt:
          "Structured residential wall-mounted network rack with neatly combed blue Cat6 PoE cabling and 4K NVR chassis",
        specs: [
          { label: "Recorder", value: "4K H.265+ PoE NVR (4 to 16 Ch)" },
          { label: "Storage Drives", value: "4TB to 16TB Surveillance HDD" },
          { label: "Retention Window", value: "30 to 90 Days Continuous" },
          { label: "Remote Access", value: "Encrypted iOS, Android & Desktop" },
          { label: "Cloud Fees", value: "AED 0 Forever (Local Ownership)" },
        ],
      },
    ],

    executionHeading: "Built for Dubai concrete and 50°C summers.",
    executionParagraph1:
      "Consumer Wi-Fi cameras struggle behind reinforced concrete villa walls and lose battery capacity in summer heat. We install commercial-grade wired PoE systems with pure-copper cabling and sealed aluminum housings that run continuously year after year.",
    executionParagraph2: VILLA_COMMUNITIES_SENTENCE,
    executionSteps: [
      {
        step: "01",
        title: "Perimeter & Blind-Spot Audit",
        description:
          "We walk the villa boundary, driveway approach, service gates, and garden access points to map exact camera angles, focal lengths, and privacy masking before quoting.",
      },
      {
        step: "02",
        title: "Concealed Cat6 PoE Routing",
        description:
          "Pure-copper Cat6 cabling is pulled through existing roof voids, false ceilings, and color-matched exterior conduit so no loose wiring mars your limestone or stucco facade.",
      },
      {
        step: "03",
        title: "IP67 Mounting & Optical Alignment",
        description:
          "Heat-rated metal turrets and domes are mounted securely under eaves and soffits, then calibrated for midday glare balance and full-color low-light clarity.",
      },
      {
        step: "04",
        title: "Private NVR & Encrypted App Handover",
        description:
          "We commission your local NVR with surveillance-grade drives, configure encrypted mobile viewing on your phones, and walk you through playback and clip export.",
      },
    ],
    standards: [
      {
        title: "Dubai SIRA Technical Alignment",
        description:
          "Camera mounting height, framing angles, retention sizing, and privacy masking over neighboring plots follow Dubai technical security guidelines from day one.",
      },
      {
        title: "Private Local Storage, Zero Monthly Fees",
        description:
          "Your footage stays encrypted on your own dedicated NVR inside the villa rather than third-party cloud servers, giving you full privacy and AED 0 recurring fees.",
      },
    ],
    brandsLabel: "Hardware Platforms We Supply & Maintain",
    supportedBrands: ["Hikvision", "Dahua", "Ubiquiti UniFi", "Honeywell"],

    packagesHeading: "Transparent starting packages",
    packagesIntro:
      "Every package includes 4K weather-rated cameras, local NVR with surveillance hard drive, concealed Cat6 cabling, and mobile app setup.",
    packagesNote: "Final pricing confirmed in writing after site review.",
    tableColumns: [
      "System Tier",
      "Cameras",
      "NVR & Storage",
      "Retention",
      "Starting Price",
    ],
    packages: [
      {
        name: "4-Camera Townhouse",
        property: "Townhouses & compact villas",
        col2: "4x 4K IP67 PoE Cameras",
        col3: "4-Ch NVR + 4TB Surveillance HDD",
        col4Primary: "30 days continuous",
        col4Secondary: "Hardware & labor included",
        price: "From AED 1,400",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the 4-Camera Townhouse CCTV package in Dubai.",
      },
      {
        name: "8-Camera Standalone Villa",
        property: "4 to 5-bedroom detached villas",
        col2: "8x 4K IP67 PoE Cameras",
        col3: "8-Ch NVR + 6TB Surveillance HDD",
        col4Primary: "45 days continuous",
        col4Secondary: "Hardware & labor included",
        price: "From AED 2,850",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the 8-Camera Standalone Villa CCTV package in Dubai.",
      },
      {
        name: "12-Camera Full Estate",
        property: "Large corner plots & estates",
        col2: "12x 4K IP67 PoE Cameras",
        col3: "16-Ch NVR + 8TB Surveillance HDD",
        col4Primary: "60 days continuous",
        col4Secondary: "Hardware & labor included",
        price: "From AED 4,200",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the 12-Camera Full Estate CCTV package in Dubai.",
      },
    ],

    faqs: [
      {
        q: "Why do you recommend wired Cat6 PoE cameras over wireless cameras for Dubai villas?",
        a: "Thick reinforced concrete walls weaken Wi-Fi signals and Dubai summer temperatures degrade camera batteries quickly. Hardwired pure-copper Cat6 PoE carries both power and uncompressed 4K video on a single concealed cable, giving you continuous recording with zero drop-outs or recharging.",
      },
      {
        q: "Can I view live feeds and recordings on my phone when travelling abroad?",
        a: "Yes. We configure encrypted remote viewing on iOS, Android, and desktop apps directly linked to your private home NVR. You can check live cameras, review motion events, and download clips from anywhere without paying monthly cloud subscriptions.",
      },
      {
        q: "How many days of video footage does the local NVR keep?",
        a: "Standard villa setups record continuously for 30 to 60 days using H.265+ compression on surveillance-grade hard drives. If you require 90 days or longer retention for extended travel, we size the NVR drive bays accordingly during the site quote.",
      },
      {
        q: "Will the installation leave exposed cables or damage finished villa walls?",
        a: "No. Our technicians route cables through ceiling voids, loft spaces, and existing electrical conduits wherever possible. Where external transition points are unavoidable, we use sealed UV-stabilized conduit matched closely to your exterior finish.",
      },
    ],

    quoteHeading: "Request Your Free CCTV Quotation",
    quoteIntro:
      "Reach out directly on WhatsApp, phone, or email, or send your villa details using the form. Every quotation is free with no obligation.",
    formTitle: "Send Your Villa Details",
    formSubtitle:
      "Share your community, approximate camera count, or whether you need a new installation or upgrade.",
    emailSubject: "Free CCTV Quotation Request - Homzcare Dubai",
  },

  "smart-lighting": {
    slug: "smart-lighting",
    shortName: "Smart Lighting",
    metaTitle: "Smart Lighting Installation in Dubai | Villa Dimming & Scenes",
    metaDescription:
      "DEWA-aligned smart lighting installation for private Dubai villas. Flush scene keypads, flicker-free LED dimming, circadian schedules, and Apple HomeKit, Alexa, or Google voice control.",
    ogDescription:
      "Custom smart lighting, concealed dimmer modules, scene keypads, and automated outdoor schedules for Dubai villas with zero wall chasing.",
    schemaName: "Smart Lighting & Automated Scenes Dubai",
    schemaDescription:
      "DEWA-aligned smart lighting switches, flush dimmers, architectural LED strip automation, and scene programming for Dubai villas.",

    heroImage: "/generated/svc-smart-lighting.jpg",
    heroImageAlt:
      "Modern Dubai villa living room with warm recessed cove lighting and matte-black dimmer keypad",
    heroTitle: "Smart Lighting & Scenes for Dubai Villas",
    heroSummary:
      "Flicker-free dimming, engraved scene keypads, and automated sunrise-to-dusk schedules fitted cleanly inside existing wall boxes without chasing plaster or damaging interior finishes.",
    heroWhatsappText:
      "Hello Homzcare, I would like to request a free smart lighting quotation for my villa in Dubai.",
    heroSpecs: [
      { label: "Retrofit Method", value: "Existing Backbox Fit" },
      { label: "Dimming Range", value: "0% to 100% Flicker-Free" },
      { label: "Wall Fallback", value: "Full Physical Switch Control" },
      { label: "Ecosystems", value: "HomeKit, Matter, Alexa, Google" },
      { label: "Electrical Standard", value: "DEWA Load-Balanced" },
    ],

    introHeading: "Architectural dimming with zero wall chasing.",
    introParagraph:
      "Smart lighting should feel natural for every family member and guest, never dependent on a phone app or fragile Wi-Fi. Our DEWA-aligned electricians audit your fixture loads first, install flicker-free dimmers and scene keypads inside existing wall boxes, and keep full physical wall switching across every room.",
    introHighlights: [
      { lead: "Clean retrofit modules fitted inside", strong: "existing UK and EU backboxes with zero plaster damage" },
      { lead: "Matched LED drivers and dimmers for", strong: "smooth 0 to 100% flicker-free illumination" },
      { lead: "Local Zigbee and Matter mesh keeping", strong: "full manual wall switch fallback if Wi-Fi drops" },
      { lead: "Automated sunset garden timers plus", strong: "Apple HomeKit, Alexa, and Google voice control" },
    ],
    introImage: "/generated/svc-smart-lighting.jpg",
    introImageAlt: "Smart dimmer keypad and warm architectural lighting installed in a Dubai villa",

    explorerHeading: "Lighting control matched to",
    explorerHighlight: "every architectural layer",
    explorerIntro:
      "From tactile bedside keypads and coffered ceilings to sunset garden pathways and balanced utility panels.",
    explorerAriaLabel: "Dubai villa smart lighting control zones",
    stripPillars: [
      "Zero Wall Damage",
      "Full Manual Fallback",
      "DEWA Load-Balanced",
    ],
    zones: [
      {
        id: "scene-keypads",
        tabLabel: "Scene Keypads",
        title: "Tactile Wall Switches and Multi-Scene Keypads",
        summary:
          "Replace cluttered banks of six or eight rocker switches with clean, labeled scene plates that guests and family members understand immediately.",
        detail:
          "Our electricians install no-neutral or neutral-wired Zigbee and Matter dimmers inside standard UK and EU backboxes, keeping full manual wall control even if your router restarts.",
        image: "/generated/svc-smart-lighting.jpg",
        imageAlt:
          "Matte black smart touch wall switch and dimmer keypad with warm backlit indicators",
        specs: [
          { label: "Box Compatibility", value: "UK 86mm & EU Backboxes" },
          { label: "Wiring Options", value: "Neutral & No-Neutral Modules" },
          { label: "Manual Override", value: "100% Local Wall Control" },
          { label: "Scene Presets", value: "Welcome, Dinner, Cinema, Night" },
          { label: "Protocol", value: "Zigbee 3.0 / Matter over Thread" },
        ],
      },
      {
        id: "recessed-tracks",
        tabLabel: "Ceiling & Tracks",
        title: "Coffered Ceilings and Magnetic Track Spotlights",
        summary:
          "Group downlights, pendant fixtures, and directional magnetic tracks into independent dimming zones so dining rooms and living spaces shift smoothly from daytime clarity to evening warmth.",
        detail:
          "We verify LED driver compatibility and load wattage per circuit before fitting dimmers, eliminating buzzing transformers and low-level flicker.",
        image: "/generated/svc-smart-lighting.jpg",
        imageAlt:
          "Modern architectural coffered ceiling with recessed magnetic track spotlights",
        specs: [
          { label: "Dimming Types", value: "Trailing-Edge TRIAC & DALI" },
          { label: "Color Temp", value: "2700K Warm to 4000K Neutral" },
          { label: "Flicker Check", value: "Matched Constant-Current Drivers" },
          { label: "Zone Grouping", value: "Independent Room Sub-Circuits" },
          { label: "Voice Sync", value: "Siri, Alexa & Google Assistant" },
        ],
      },
      {
        id: "linear-coves",
        tabLabel: "Coves & Pathways",
        title: "Architectural LED Coves and Motion Nightlights",
        summary:
          "Recessed linear profiles along wall reveals, stair treads, and dressing corridors respond automatically to sunset timers or low-glare night motion sensors.",
        detail:
          "Hallway and bathroom circuits dim to 15% warm light after midnight so family members move safely without waking the house with full overhead glare.",
        image: "/generated/svc-smart-lighting.jpg",
        imageAlt:
          "Linear warm LED profile lighting recessed into dark fluted wood wall paneling",
        specs: [
          { label: "LED Quality", value: "High-CRI 90+ Linear Strips" },
          { label: "Night Mode", value: "15% Warm Motion Pathway Rules" },
          { label: "Outdoor Control", value: "Astronomical Sunset & Sunrise" },
          { label: "Exterior Sealing", value: "IP65 Rated Garden Drivers" },
          { label: "Energy Trim", value: "Auto-Off on Unoccupied Zones" },
        ],
      },
      {
        id: "din-panel",
        tabLabel: "Distribution Panel",
        title: "DIN-Rail Lighting Controllers and Load Balancing",
        summary:
          "For full-villa renovations and larger estates, centralized DIN-rail dimmers and relay modules sit neatly inside the utility enclosure with labeled circuit diagrams.",
        detail:
          "Every circuit is phase-balanced, thermally spaced, and protected by dedicated breakers in strict alignment with DEWA electrical regulations.",
        image: "/generated/svc-smart-lighting.jpg",
        imageAlt:
          "Smart lighting automation DIN-rail electrical panel with labeled modular dimmer controllers",
        specs: [
          { label: "Enclosure Layout", value: "Modular DIN-Rail Relays & Dimmers" },
          { label: "Circuit Labeling", value: "Printed Schedule Inside DB Door" },
          { label: "Safety Isolation", value: "Dedicated MCB & Surge Protection" },
          { label: "Thermal Clearance", value: "Rated for Villa Utility Rooms" },
          { label: "Compliance", value: "DEWA Electrical Wiring Code" },
        ],
      },
    ],

    executionHeading: "Zero wall damage and full manual reliability.",
    executionParagraph1:
      "Smart lighting fails when switches stop responding during Wi-Fi hiccups or when mismatched dimmers make LEDs buzz and flicker. Our licensed electricians audit every fixture load first, install local-mesh modules that work offline, and preserve tactile wall control in every room.",
    executionParagraph2: VILLA_COMMUNITIES_SENTENCE,
    executionSteps: [
      {
        step: "01",
        title: "Circuit & Fixture Load Audit",
        description:
          "We inspect your distribution board, switch backboxes, neutral wire availability, and existing LED drivers to specify compatible dimmers and relays.",
      },
      {
        step: "02",
        title: "Room-by-Room Scene Schedule",
        description:
          "You receive a written circuit map and itemized AED quotation covering switches, hubs, keypad engravings, and outdoor schedules before work starts.",
      },
      {
        step: "03",
        title: "Clean Electrical Fitting",
        description:
          "Our electricians isolate circuits safely, fit concealed modules or flush keypads with dust protection, and test every load for smooth flicker-free dimming.",
      },
      {
        step: "04",
        title: "Scene Tuning & Family Handover",
        description:
          "We program Welcome, Dinner, Cinema, Night, and Away schedules, pair phones and voice assistants, and verify manual switch operation across every room.",
      },
    ],
    standards: [
      {
        title: "DEWA Electrical & Thermal Safety",
        description:
          "Every dimmer, transformer, and DIN-rail module is sized within safe load margins with clean neutral terminations and proper breaker isolation.",
      },
      {
        title: "Offline Local Switch Fallback",
        description:
          "All lighting circuits operate over a local Zigbee or Matter mesh with direct physical wall switching, so your lights always respond even if the internet drops.",
      },
    ],
    brandsLabel: "Lighting Systems We Supply & Configure",
    supportedBrands: [
      "Lutron",
      "Schneider Electric",
      "Philips Hue",
      "Aqara",
      "Casambi",
    ],

    packagesHeading: "Transparent starting packages",
    packagesIntro:
      "Fixed starting packages include smart switches or dimmer modules, local automation hub, certified electrical fitting, and scene setup.",
    packagesNote: "Final pricing confirmed in writing after circuit audit.",
    tableColumns: [
      "Lighting Tier",
      "Circuit Scope",
      "Control Hardware",
      "Integration",
      "Starting Price",
    ],
    packages: [
      {
        name: "Living & Master Starter",
        property: "Key living areas or townhouse ground floor",
        col2: "6x Smart Switch / Dimmer Circuits",
        col3: "Local Zigbee / Matter Hub + Flush Modules",
        col4Primary: "HomeKit, Alexa & Google",
        col4Secondary: "Hardware & labor included",
        price: "From AED 1,450",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Living & Master Smart Lighting package in Dubai.",
      },
      {
        name: "Whole-Villa Interior Suite",
        property: "3 to 5-bedroom detached villas",
        col2: "15x Multi-Room Switches & Dimmers",
        col3: "2x Scene Keypads + Motion Nightlights",
        col4Primary: "Custom Scenes + Away Mode",
        col4Secondary: "Hardware & labor included",
        price: "From AED 3,500",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Whole-Villa Interior Smart Lighting package in Dubai.",
      },
      {
        name: "Full Villa & Landscape Lighting",
        property: "Large villas with garden & facade zones",
        col2: "25+ Interior & Exterior Circuits",
        col3: "Centralized Controllers + Engraved Keypads",
        col4Primary: "Sunset Timers + Circadian Rules",
        col4Secondary: "Hardware & labor included",
        price: "From AED 5,800",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Full Villa & Landscape Smart Lighting package in Dubai.",
      },
    ],

    faqs: [
      {
        q: "Can smart lighting be installed in an already-finished Dubai villa without breaking walls?",
        a: "Yes. We use compact Zigbee and Matter micro-modules and replacement switch plates that fit inside your existing wall boxes. No plaster chasing, repainting, or rewiring is required for standard retrofit setups.",
      },
      {
        q: "Will my wall switches still work normally if the Wi-Fi goes down?",
        a: "Yes. Every switch retains direct physical operation at the wall, and local hub scenes continue running on your home network even when external internet access is unavailable.",
      },
      {
        q: "My existing ceiling LEDs flicker on dimmers. Can you fix that during installation?",
        a: "Yes. Flicker happens when a dimmer does not match the LED driver load. During our circuit audit we test your existing fixtures and pair trailing-edge dimmers or compatible constant-current drivers so dimming stays smooth.",
      },
      {
        q: "Can exterior garden, driveway, and facade lights run automatically at sunset?",
        a: "Yes. We configure astronomical clock schedules that adjust automatically across Dubai summer and winter sunset times, turning garden and entrance lighting on at dusk and off at your chosen late-night hour.",
      },
    ],

    quoteHeading: "Request Your Free Smart Lighting Quotation",
    quoteIntro:
      "Send a few photos of your switch plates or floor plan on WhatsApp, call our Dubai desk, or submit the form below for a written circuit estimate.",
    formTitle: "Send Your Villa Lighting Details",
    formSubtitle:
      "Share your villa community, approximate room or switch count, and whether you want interior dimming, outdoor timers, or both.",
    emailSubject: "Free Smart Lighting Quotation Request - Homzcare Dubai",
  },

  "access-control": {
    slug: "access-control",
    shortName: "Access Control",
    metaTitle: "Access Control & Smart Door Locks in Dubai | Villa Keyless Entry",
    metaDescription:
      "Biometric smart door locks, 2K video doorbells, RFID keypads, and garden gate access control fitted for private Dubai villas. Heat-tested to 65°C with mechanical key fallback.",
    ogDescription:
      "Heat-rated biometric smart locks, video doorbells, and pedestrian gate access systems precision-fitted for Dubai villa doors.",
    schemaName: "Access Control & Smart Door Locks Dubai",
    schemaDescription:
      "Keyless biometric fingerprint locks, PIN and RFID entry, 2K video doorbells, and electric gate strike locks installed for Dubai villas.",

    heroImage: "/generated/hero-services.jpg",
    heroImageAlt:
      "Contemporary Dubai villa entrance and living space equipped with keyless access control",
    heroTitle: "Access Control & Smart Locks for Dubai Villas",
    heroSummary:
      "Heat-tested biometric fingerprint locks, encrypted PIN keypads, 2K video doorbells, and electric garden gate strikes precision-fitted to wooden, aluminum, and security steel villa doors.",
    heroWhatsappText:
      "Hello Homzcare, I would like to request a free access control & smart door lock quotation for my villa in Dubai.",
    heroSpecs: [
      { label: "Unlock Methods", value: "Fingerprint, PIN, RFID & Key" },
      { label: "Heat Endurance", value: "IP65 Rated up to 65°C" },
      { label: "Door Support", value: "Wood, Aluminum & Steel" },
      { label: "Guest Access", value: "Time-Limited Mobile E-Keys" },
      { label: "Backup Entry", value: "Mechanical Key + USB-C Power" },
    ],

    introHeading: "Keyless villa entry built for 65°C facades.",
    introParagraph:
      "Never worry about misplaced keys, locked-out children, or handing physical spares to cleaners and contractors. We inspect your exact door profile first, precision-fit UV-sealed biometric locks and 2K video doorbells to wooden, aluminum, or steel doors, and verify mechanical egress before handover.",
    introHighlights: [
      { lead: "Fast fingerprint, PIN, RFID, and mobile access with", strong: "mechanical key and USB-C emergency backup" },
      { lead: "Weather-sealed IP65 exterior assemblies", strong: "tested up to 65°C for Dubai summer heat" },
      { lead: "Time-limited guest and staff PIN schedules with", strong: "timestamped mobile entry history" },
      { lead: "Precision carpentry and latch alignment for", strong: "timber, slim aluminum, and security steel doors" },
    ],
    introImage: "/generated/svc-access-control.jpg",
    introImageAlt: "Sleek matte-black biometric smart door lock mounted on a Dubai villa entrance door",

    explorerHeading: "Precision entry control for",
    explorerHighlight: "every villa access point",
    explorerIntro:
      "Main timber doors, slim aluminum patio frames, side service passages, and perimeter pedestrian gates.",
    explorerAriaLabel: "Dubai villa access control entry zones",
    stripPillars: [
      "Heat-Tested to 65°C",
      "Fail-Safe Fire Egress",
      "Precision Door Fitting",
    ],
    zones: [
      {
        id: "main-entrance",
        tabLabel: "Main Villa Door",
        title: "Multi-Point Biometric Mortise Locks",
        summary:
          "Heavy-duty mortise bodies with rapid optical fingerprint recognition, anti-peep PIN keypads, and flush mechanical handles sized for solid timber or pivot villa doors.",
        detail:
          "Our technicians measure door thickness, backset depth, and strike alignment before fitting so the deadbolt engages smoothly with zero door rattle.",
        image: "/generated/svc-access-control.jpg",
        imageAlt:
          "Heavy-duty biometric electronic smart door lock mounted on a dark architectural villa entrance door",
        specs: [
          { label: "Lock Body", value: "Multi-Point Stainless Mortise" },
          { label: "Biometrics", value: "Encrypted Fingerprint & PIN" },
          { label: "Door Thickness", value: "40mm to 110mm Timber / Steel" },
          { label: "Emergency Backup", value: "Physical Key + USB-C Jump Port" },
          { label: "Fire Egress", value: "Single-Motion Interior Release" },
        ],
      },
      {
        id: "perimeter-gate",
        tabLabel: "Exterior Gate",
        title: "Weatherproof Biometric and Video Entry",
        summary:
          "Outdoor entry terminals and 2K video intercoms built to withstand direct Dubai sunlight, blowing sand, and coastal salt humidity near Palm Jumeirah and JBR.",
        detail:
          "Answer deliveries and guests from your phone with two-way audio and release the exterior gate remotely without walking out in midday heat.",
        image: "/generated/svc-access-control.jpg",
        imageAlt:
          "Outdoor weatherproof biometric fingerprint and intercom entry terminal mounted on a stone villa pillar",
        specs: [
          { label: "Weather Rating", value: "IP65 Dust, Rain & UV Sealed" },
          { label: "Operating Temp", value: "Tested up to 65°C Outdoor" },
          { label: "Video Intercom", value: "2K HDR with Two-Way Audio" },
          { label: "Power Feed", value: "Hardwired Low-Voltage Conduit" },
          { label: "Unlock Audit", value: "Timestamped Mobile Entry Log" },
        ],
      },
      {
        id: "side-aluminum",
        tabLabel: "Aluminum & Glass Doors",
        title: "Slim-Profile Keypads for Aluminum Frames",
        summary:
          "Narrow-stile RFID and PIN smart locks engineered specifically for slim aluminum-framed patio doors, service entrances, and home office partitions.",
        detail:
          "Issue recurring time-window PIN codes for housekeepers, pool technicians, or gardeners that only work on scheduled weekdays and log every entry.",
        image: "/generated/svc-access-control.jpg",
        imageAlt:
          "Slim-profile RFID card reader and digital touch keypad fitted to a modern glass and aluminum door",
        specs: [
          { label: "Frame Stile", value: "Slim 35mm+ Aluminum Profiles" },
          { label: "Access Modes", value: "Scheduled PIN, RFID & Mobile" },
          { label: "Guest Codes", value: "One-Time or Weekday Windows" },
          { label: "Auto-Lock", value: "Magnetic Door-Closed Sensor" },
          { label: "Tamper Alert", value: "Audible Alarm + Phone Push" },
        ],
      },
      {
        id: "maglock-strike",
        tabLabel: "Electric Strikes & Maglocks",
        title: "Fail-Safe Electromagnetic Gate & Portal Locks",
        summary:
          "High-holding-force electric strikes and electromagnetic locks wired neatly through concealed conduit for double villa gates and perimeter walkways.",
        detail:
          "Configured with interior push-to-exit buttons, battery backup power supplies, and fail-safe egress hardware so residents can always exit freely during a power cut.",
        image: "/generated/svc-access-control.jpg",
        imageAlt:
          "Electromagnetic door lock and armature assembly installed cleanly on a double glass portal",
        specs: [
          { label: "Holding Force", value: "600 lb / 1,200 lb Maglock" },
          { label: "Power Backup", value: "12V DC UPS Battery Supply" },
          { label: "Exit Hardware", value: "Stainless Push-to-Exit + Egress" },
          { label: "Cabling", value: "Concealed Exterior Conduit" },
          { label: "Interlock", value: "Integrates with Video Doorbell" },
        ],
      },
    ],

    executionHeading: "Engineered for 65°C facades and fail-safe egress.",
    executionParagraph1:
      "Cheap smart locks jam when exterior doors expand in Dubai summer heat or drain batteries unexpectedly. We inspect your exact door frame first, supply UV-sealed locks rated for high ambient temperatures, and verify mechanical latch clearance before handover.",
    executionParagraph2: VILLA_COMMUNITIES_SENTENCE,
    executionSteps: [
      {
        step: "01",
        title: "Door Profile & Mortise Check",
        description:
          "Send a photo of your door edge and handle on WhatsApp or schedule a visit. We verify thickness, backset, and aluminum or timber mortise dimensions.",
      },
      {
        step: "02",
        title: "Hardware Match & Fixed Quote",
        description:
          "We recommend heat-rated locks that match your door finish and send an itemized AED quotation covering lock hardware, carpentry fitting, and gateway setup.",
      },
      {
        step: "03",
        title: "Precision Carpentry & Latch Alignment",
        description:
          "Our technicians fit the mortise cleanly using protective floor sheets, align strike plates for smooth closing, and seal exterior gaskets against dust.",
      },
      {
        step: "04",
        title: "Enrollment & Backup Testing",
        description:
          "We register family fingerprints, create guest PIN schedules, pair your mobile app, and test both the mechanical backup key and USB-C emergency port.",
      },
    ],
    standards: [
      {
        title: "Mechanical Safety & Civil Defense Egress",
        description:
          "Every interior handle opens immediately in a single downward motion without codes or power, keeping family egress fast and compliant in any emergency.",
      },
      {
        title: "Encrypted Local Credentials & Audit Logs",
        description:
          "Fingerprints and passcodes are stored locally with AES-128 encryption, while mobile entry logs show exactly which user or temporary code opened the door.",
      },
    ],
    brandsLabel: "Access Hardware We Supply & Fit",
    supportedBrands: ["Yale", "Aqara", "Schlage", "Hikvision", "Philips EasyKey"],

    packagesHeading: "Transparent starting packages",
    packagesIntro:
      "Every package includes genuine heat-rated hardware, precision door fitting, mobile app pairing, and family credential enrollment.",
    packagesNote: "Door photo review via WhatsApp confirms exact lock fit before visit.",
    tableColumns: [
      "Access Tier",
      "Entry Hardware",
      "Access Methods",
      "Weather & Warranty",
      "Starting Price",
    ],
    packages: [
      {
        name: "Single Door Smart Lock",
        property: "Standard timber or aluminum side door",
        col2: "Biometric Smart Lock + Wi-Fi Bridge",
        col3: "Fingerprint, PIN, RFID & Physical Key",
        col4Primary: "Interior / Shaded Entry",
        col4Secondary: "Precision door fitting included",
        price: "From AED 650",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Single Door Smart Lock package in Dubai.",
      },
      {
        name: "Villa Main Portal + Video Doorbell",
        property: "Primary villa entrance & guest lobby",
        col2: "Multi-Point Mortise Lock + 2K Doorbell",
        col3: "Biometric, Remote Unlock & 2-Way Video",
        col4Primary: "IP65 Rated up to 65°C",
        col4Secondary: "Hardware & fitting included",
        price: "From AED 1,450",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Villa Main Portal Smart Lock + Video Doorbell package in Dubai.",
      },
      {
        name: "Full Villa Entry & Gate Access",
        property: "Main door, maid entrance & exterior gate",
        col2: "2x Smart Locks + Gate Electric Strike / Intercom",
        col3: "Unified App, Staff Schedules & Entry Logs",
        col4Primary: "IP65 Exterior + UPS Backup",
        col4Secondary: "Hardware & fitting included",
        price: "From AED 2,800",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Full Villa Entry & Gate Access package in Dubai.",
      },
    ],

    faqs: [
      {
        q: "What happens if the smart lock batteries run flat while we are away?",
        a: "Every lock sends low-battery phone alerts weeks before depletion. If batteries ever run completely empty, you can unlock immediately using the included mechanical backup key or hold a standard USB-C power bank to the exterior emergency port.",
      },
      {
        q: "Can I grant temporary access to cleaners, maintenance staff, or guests?",
        a: "Yes. From the mobile app you can generate one-time passcodes for deliveries or recurring weekday schedules (for example, Tuesday 9:00 AM to 1:00 PM) that deactivate automatically outside those hours.",
      },
      {
        q: "Will an exterior villa lock survive direct Dubai summer heat?",
        a: "Yes. For exposed entrances and perimeter gates we strictly fit IP65 weather-sealed assemblies tested to 65°C with UV-resistant keypads and high-temperature lithium batteries.",
      },
      {
        q: "Can smart locks be installed on slim aluminum-framed villa doors?",
        a: "Yes. Standard mortise locks are too wide for narrow aluminum profiles, so we supply dedicated slim-stile locks engineered for 35mm+ aluminum frames without weakening the door structure.",
      },
      {
        q: "Do you handle the carpentry and metal cutting needed for installation?",
        a: "Yes. Our technicians bring precision templates and routing tools to fit the lock cleanly into timber, aluminum, or steel doors and clear all shavings before handover.",
      },
    ],

    quoteHeading: "Request Your Free Access Control Quotation",
    quoteIntro:
      "Send a quick photo of the front, back, and side edge of your villa door on WhatsApp or submit the form so we can recommend the exact mortise fit.",
    formTitle: "Send Your Villa Entry Details",
    formSubtitle:
      "Share your community, door material (wood, aluminum, steel, or gate), and how many entrances you want to upgrade.",
    emailSubject: "Free Access Control Quotation Request - Homzcare Dubai",
  },

  "home-automation": {
    slug: "home-automation",
    shortName: "Home Automation",
    metaTitle: "Smart Home Automation in Dubai | Whole-Villa Integrated Control",
    metaDescription:
      "Whole-villa home automation in Dubai linking lighting, AC thermostats, motorized curtains, security sensors, and voice control on local hubs with Apple HomeKit, Matter, Alexa, and Google.",
    ogDescription:
      "Unified villa automation for lighting, climate, motorized curtains, and sensors powered by local hubs that keep running offline.",
    schemaName: "Home Automation & Smart Systems Dubai",
    schemaDescription:
      "Integrated villa home automation connecting motorized curtains, lighting, AC climate, security sensors, and wall touch panels on local hubs.",

    heroImage: "/generated/svc-home-automation.jpg",
    heroImageAlt:
      "Modern Dubai villa lounge with automated sheer curtains and flush smart wall touch panel",
    heroTitle: "Home Automation for Dubai Villas",
    heroSummary:
      "Unified control for lighting, multi-zone AC climate, motorized curtains, and safety sensors running on local hubs so your routines stay fast, private, and dependable even when the internet drops.",
    heroWhatsappText:
      "Hello Homzcare, I would like to request a free home automation quotation for my villa in Dubai.",
    heroSpecs: [
      { label: "Processing", value: "Local Edge Hub (Works Offline)" },
      { label: "Open Standards", value: "Matter, Thread & Zigbee 3.0" },
      { label: "Controlled Trades", value: "AC, Lights, Curtains & Sensors" },
      { label: "Interfaces", value: "Wall Panels, App & Voice" },
      { label: "Install Style", value: "Retrofit or Full Villa Fit-Out" },
    ],

    introHeading: "Whole-villa control that stays fast offline.",
    introParagraph:
      "Instead of juggling separate apps for curtains, AC thermostats, lights, and leak sensors, Homzcare brings every system onto one open-standard local network. Routines run inside your villa without cloud lag, and physical wall panels keep everyday operation intuitive for family and guests.",
    introHighlights: [
      { lead: "Local Matter, Thread, and Zigbee hubs so", strong: "routines keep running even if internet drops" },
      { lead: "Unified control across motorized curtains,", strong: "multi-zone AC, lighting, and water leak sensors" },
      { lead: "Clean wall touch panels and voice integration with", strong: "Apple HomeKit, Alexa, and Google Home" },
      { lead: "Modular room-by-room expansion with", strong: "full account ownership and zero annual fees" },
    ],
    introImage: "/generated/svc-home-automation.jpg",
    introImageAlt: "Flush wall-mounted smart home control panel inside a sunlit Dubai villa lounge",

    explorerHeading: "Every villa system unified in",
    explorerHighlight: "one dependable setup",
    explorerIntro:
      "Flush wall displays, local edge hubs, multi-zone climate and leak sensors, and quiet motorized curtains.",
    explorerAriaLabel: "Dubai villa home automation layers",
    stripPillars: [
      "Runs Locally Offline",
      "Open Matter Standards",
      "Zero Mandatory Fees",
    ],
    zones: [
      {
        id: "wall-panels",
        tabLabel: "Wall Touch Panels",
        title: "Flush In-Wall Control Displays",
        summary:
          "Mounted at natural doorway heights in the foyer, living room, and master suite so anyone in the villa can adjust AC setpoints, curtains, and room scenes without opening a phone.",
        detail:
          "Each screen is organized by room name in plain language with single-tap presets for Morning, Leaving Home, and Goodnight.",
        image: "/generated/svc-home-automation.jpg",
        imageAlt:
          "Flush wall-mounted smart home automation touchscreen controller on a dark slate wall",
        specs: [
          { label: "Mounting", value: "Flush Standard Wall Box Fit" },
          { label: "Controls", value: "Lights, AC, Curtains & Scenes" },
          { label: "Intercom Ready", value: "Links to Front Gate Doorbell" },
          { label: "Offline Status", value: "Direct Local LAN Control" },
          { label: "Guest Usability", value: "Zero App Required for Visitors" },
        ],
      },
      {
        id: "local-hubs",
        tabLabel: "Local Hubs & Voice",
        title: "Local Edge Hubs and Room Voice Control",
        summary:
          "Dedicated local bridges process Zigbee, Thread, and Matter commands inside your home network rather than routing every switch press through distant cloud servers.",
        detail:
          "We pair the hub with your chosen voice ecosystem (Apple HomeKit, Amazon Alexa, or Google Home) and verify Wi-Fi coverage so large multi-floor villas have zero dead zones.",
        image: "/generated/svc-home-automation.jpg",
        imageAlt:
          "Local smart home automation hub and voice speaker on a dark floating shelf overlooking Dubai",
        specs: [
          { label: "Protocols", value: "Matter, Thread & Zigbee 3.0" },
          { label: "Cloud Dependency", value: "Local Execution on Home LAN" },
          { label: "Voice Platforms", value: "Apple Siri, Alexa & Google" },
          { label: "Network Hygiene", value: "Dedicated IoT VLAN Option" },
          { label: "Vendor Lock-In", value: "Open-Standard Hardware" },
        ],
      },
      {
        id: "climate-energy",
        tabLabel: "Climate & Sensors",
        title: "Multi-Zone AC & Villa Safety Sensor Mesh",
        summary:
          "Coordinate room thermostats with balcony door contacts, occupancy sensors, and under-sink water leak detectors to stop wasted cooling and catch plumbing leaks early.",
        detail:
          "If a terrace sliding door stays open for three minutes, the room AC shifts to fan-only mode automatically; if a water heater pan leaks, you get an immediate phone alert.",
        image: "/generated/svc-home-automation.jpg",
        imageAlt:
          "Tablet on a marble island counter displaying multi-zone villa climate, energy, and lighting controls",
        specs: [
          { label: "Climate Sync", value: "Multi-Zone Thermostat Schedules" },
          { label: "Door Contacts", value: "Auto-Pause AC on Open Patios" },
          { label: "Water Safety", value: "Leak Sensors under Sinks & AC" },
          { label: "Travel Mode", value: "Automated Occupied-Look Lights" },
          { label: "Mobile Dashboard", value: "One App for All Villa Zones" },
        ],
      },
      {
        id: "motorized-curtains",
        tabLabel: "Motorized Curtains",
        title: "Quiet Motorized Drapery and Solar Blinds",
        summary:
          "Heavy double-height blackout drapes and sheer curtains open gently at sunrise and close automatically during peak afternoon sun to keep glass-fronted rooms cooler.",
        detail:
          "Motors support gentle pull-to-start manual operation and hide completely behind your existing pelmet or gypsum ceiling cove.",
        image: "/generated/svc-home-automation.jpg",
        imageAlt:
          "Luxury villa living room with automated motorized drapery and warm architectural cove lighting",
        specs: [
          { label: "Motor Acoustic", value: "Quiet Under-30dB Track Motors" },
          { label: "Load Capacity", value: "Up to 50kg Heavy Blackout" },
          { label: "Manual Pull", value: "Touch-Motion Hand Override" },
          { label: "Power Options", value: "Hardwired AC or Rechargeable" },
          { label: "Sun Protection", value: "Afternoon Heat-Close Rules" },
        ],
      },
    ],

    executionHeading: "Open standards, local control, zero app clutter.",
    executionParagraph1:
      "Too many smart homes fail because devices rely on fragile cloud apps or proprietary systems that lock you into one vendor. We engineer open-standard Matter, Thread, and Zigbee networks that run locally inside your villa and stay straightforward for children, parents, and guests.",
    executionParagraph2: VILLA_COMMUNITIES_SENTENCE,
    executionSteps: [
      {
        step: "01",
        title: "Villa Walkthrough & Habit Mapping",
        description:
          "We walk each room to understand your curtain spans, AC zones, lighting circuits, Wi-Fi coverage, and daily routines before proposing hardware.",
      },
      {
        step: "02",
        title: "Unified Blueprint & Written Quote",
        description:
          "You receive a room-by-room hardware list, network plan, and fixed AED price with modular options so you can automate key rooms first or the whole villa.",
      },
      {
        step: "03",
        title: "Concealed Hardware & Track Fitting",
        description:
          "Our engineers fit hubs, wall panels, motorized curtain rails, smart thermostats, and discreet door or water leak sensors with clean floor protection.",
      },
      {
        step: "04",
        title: "Routine Testing & Family Walkthrough",
        description:
          "We test every routine (Morning, Movie, Away, Goodnight) on wall panels, phones, and voice assistants, and leave you with documented login ownership.",
      },
    ],
    standards: [
      {
        title: "Local Processing Without Cloud Lag",
        description:
          "Core automation rules run directly on local hubs inside your villa, keeping switches, sensors, and schedules responsive even during ISP maintenance.",
      },
      {
        title: "Full Ownership & Retrofit Flexibility",
        description:
          "Every account, bridge, and configuration belongs to you with zero mandatory annual software subscriptions, and retrofit devices preserve existing interior decor.",
      },
    ],
    brandsLabel: "Automation Platforms We Engineer & Integrate",
    supportedBrands: [
      "Apple HomeKit",
      "Matter & Thread",
      "Aqara",
      "Somfy",
      "Control4",
      "Ubiquiti UniFi",
    ],

    packagesHeading: "Transparent starting packages",
    packagesIntro:
      "Modular packages cover local hub deployment, motorized drapery tracks, lighting modules, climate integration, and full commissioning.",
    packagesNote: "Expand room by room anytime without replacing core hubs.",
    tableColumns: [
      "Automation Tier",
      "Controlled Systems",
      "Core Hardware",
      "Offline Reliability",
      "Starting Price",
    ],
    packages: [
      {
        name: "Living Room & Master Starter",
        property: "Key family spaces & primary bedroom",
        col2: "Curtains + 6 Lighting Circuits + Voice",
        col3: "Local Matter Hub + 1x Motorized Track",
        col4Primary: "Local Hub + Manual Fallback",
        col4Secondary: "Hardware & labor included",
        price: "From AED 2,400",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Living Room & Master Home Automation package in Dubai.",
      },
      {
        name: "Whole-Villa Comfort Suite",
        property: "3 to 5-bedroom detached villas",
        col2: "3x Curtains, 10x Lights, 2x AC & Sensors",
        col3: "Wall Touch Panel + Leak & Door Sensors",
        col4Primary: "Local LAN Execution",
        col4Secondary: "On-site setup & support",
        price: "From AED 5,800",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Whole-Villa Comfort Automation package in Dubai.",
      },
      {
        name: "Full Estate Integration",
        property: "Large villas & custom architectural plots",
        col2: "8x Curtains, 20+ Lights, Multi-Zone AC",
        col3: "Multi-Hub Mesh + 3x Wall Panels + Security Sync",
        col4Primary: "Redundant Local Mesh",
        col4Secondary: "Priority commissioning & support",
        price: "From AED 12,500",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Full Estate Home Automation package in Dubai.",
      },
    ],

    faqs: [
      {
        q: "Can you automate my existing curtains without replacing the fabric?",
        a: "Yes. We install quiet motorized rails sized to your existing window span and re-hang your current blackout and sheer fabrics directly onto the new motorized carriers.",
      },
      {
        q: "Will elderly family members or visiting guests find the system hard to use?",
        a: "No. We never remove physical wall controls. Every room still has normal tactile wall switches or a clearly labeled wall panel so anyone can operate lights and AC without touching an app.",
      },
      {
        q: "Which voice assistants and smartphones work with Homzcare automation?",
        a: "We build on Matter, Thread, and Zigbee standards so Apple HomeKit (iPhone and HomePod), Google Home, and Amazon Alexa all control the same villa devices reliably.",
      },
      {
        q: "Do my automations stop working if our home internet disconnects?",
        a: "No. Wall switches, motion sensors, water leak alerts, and scheduled curtain or climate rules run locally on your home hub without needing an external cloud connection.",
      },
      {
        q: "Can we start with two rooms now and add the rest of the villa later?",
        a: "Yes. Because we deploy a modular local hub and standard mesh network from day one, you can add extra rooms, outdoor irrigation, or garden lighting later with zero rework.",
      },
    ],

    quoteHeading: "Request Your Free Home Automation Quotation",
    quoteIntro:
      "Share your floor plan or tell us which rooms and systems you want to automate via WhatsApp, phone, or the form below.",
    formTitle: "Send Your Villa Automation Brief",
    formSubtitle:
      "Let us know your villa community, whether it is already occupied or under fit-out, and which trades you want unified.",
    emailSubject: "Free Home Automation Quotation Request - Homzcare Dubai",
  },

  "ac-energy-management": {
    slug: "ac-energy-management",
    shortName: "AC & Energy Management",
    metaTitle: "AC Maintenance, Duct Cleaning & Smart Thermostats in Dubai Villas",
    metaDescription:
      "Licensed villa AC maintenance, deep chemical coil washing, duct sanitization, emergency cooling repair, and Nest or Ecobee smart thermostat installation across Dubai.",
    ogDescription:
      "Certified HVAC maintenance, coil and duct sanitization, emergency AC breakdown repair, and smart thermostat tuning for private Dubai villas.",
    schemaName: "AC & Energy Management Solutions Dubai",
    schemaDescription:
      "Licensed AC maintenance, chemical coil washing, duct sanitization, refrigerant balancing, emergency breakdown repair, and smart thermostat installation for Dubai villas.",

    heroImage: "/generated/svc-ac.jpg",
    heroImageAlt:
      "Homzcare licensed HVAC technician checking air conditioning unit pressure and airflow in a Dubai villa",
    heroTitle: "AC Maintenance & Energy Care for Dubai Villas",
    heroSummary:
      "Deep chemical coil washing, duct and diffuser sanitization, rapid breakdown repair, and smart thermostat tuning engineered to restore crisp cooling and lower summer DEWA bills.",
    heroWhatsappText:
      "Hello Homzcare, I would like to request a free AC maintenance or smart thermostat quotation for my villa in Dubai.",
    heroSpecs: [
      { label: "Emergency Dispatch", value: "30 to 45 Min Arrival (24/7)" },
      { label: "Service Scope", value: "Coils, Ducts, Gas & Repairs" },
      { label: "Smart Thermostats", value: "Nest, Ecobee & Honeywell" },
      { label: "Refrigerants", value: "Genuine R410A & R32" },
      { label: "Workmanship", value: "14-Day Return Warranty" },
    ],

    introHeading: "Crisper villa cooling and lower summer DEWA bills.",
    introParagraph:
      "Weak airflow, ceiling water leaks, and high electricity bills happen when coils clog with desert dust and drains go unflushed. Our licensed HVAC technicians diagnose pressures, airflow, and electrical draw first, give you a written AED quote before starting, and protect every floor and bed while cleaning.",
    introHighlights: [
      { lead: "Deep chemical coil washing and", strong: "pressurized condensate drain flushing with zero mess" },
      { lead: "Smart thermostat wiring and scheduling for", strong: "Nest, Ecobee, and Honeywell multi-zone cooling" },
      { lead: "Genuine R410A and R32 refrigerant checks with", strong: "electronic leak testing before any recharge" },
      { lead: "24/7 emergency AC breakdown dispatch in", strong: "30 to 45 minutes across all 6 villa communities" },
    ],
    introImage: "/generated/svc-ac.jpg",
    introImageAlt: "Licensed HVAC technician servicing an outdoor inverter AC condenser beside a Dubai villa",

    explorerHeading: "Complete cooling care from",
    explorerHighlight: "rooftop unit to diffuser",
    explorerIntro:
      "Rooftop condensers, multi-zone smart thermostats, AC electrical isolators, and sanitized supply ductwork.",
    explorerAriaLabel: "Dubai villa AC and energy system zones",
    stripPillars: [
      "30 to 45 Min Emergency SLA",
      "Clean Containment Protocol",
      "14-Day Return Warranty",
    ],
    zones: [
      {
        id: "condenser-unit",
        tabLabel: "Outdoor Condenser",
        title: "Rooftop Condenser Coil Wash and Compressor Health",
        summary:
          "Fine desert dust packs tightly into outdoor condenser fins, forcing compressors to draw heavy current and trip on peak 48°C afternoons.",
        detail:
          "We wash condenser coils cleanly with fin-safe pressure jets, check capacitor microfarads and contactor wear, and verify R410A or R32 operating pressures with digital gauges.",
        image: "/generated/svc-ac.jpg",
        imageAlt:
          "Modern inverter AC outdoor condenser unit mounted on anti-vibration pads with insulated copper lines",
        specs: [
          { label: "Coil Treatment", value: "Fin-Safe Chemical Wash" },
          { label: "Electrical Test", value: "Compressor Amp & Capacitor Check" },
          { label: "Refrigerant Audit", value: "Digital Manifold + Leak Test" },
          { label: "Drain Line", value: "Pressurized Flush + Biocide Tablet" },
          { label: "Brands Serviced", value: "Daikin, Carrier, O General, LG" },
        ],
      },
      {
        id: "smart-thermostats",
        tabLabel: "Smart Thermostats",
        title: "Multi-Zone Smart Thermostat Wiring & Schedules",
        summary:
          "Replace inaccurate manual dials with Nest, Ecobee, or Honeywell smart thermostats programmed around your family schedule and bedroom sleep temperatures.",
        detail:
          "Automated away setbacks stop empty guest rooms and daytime living areas from running full-blast cooling for ten hours a day, cutting monthly DEWA cooling load noticeably.",
        image: "/generated/svc-ac.jpg",
        imageAlt:
          "Round digital smart thermostat mounted on a modern villa wall displaying cooling temperature",
        specs: [
          { label: "Thermostats", value: "Nest, Ecobee, Honeywell, Tuya" },
          { label: "FCU Support", value: "3-Speed Fan Coil & Chilled Water" },
          { label: "Remote Control", value: "Pre-Cool Rooms via Mobile App" },
          { label: "Humidity Guard", value: "Prevents Condensation & Mold" },
          { label: "DEWA Reduction", value: "Avoids Empty-Room Overcooling" },
        ],
      },
      {
        id: "ac-electrical",
        tabLabel: "AC Electrical & Sub-Meters",
        title: "Isolators, Breakers and Energy Load Monitoring",
        summary:
          "Aging AC isolators and loose breaker terminals overheat under continuous summer compressor load, causing sudden breaker trips and scorched wiring.",
        detail:
          "Our DEWA-aligned technicians torque-check AC distribution boards, replace heat-fatigued contactors, and fit digital energy sub-meters when homeowners want real consumption tracking.",
        image: "/generated/svc-ac.jpg",
        imageAlt:
          "Organized electrical distribution board with labeled AC circuit breakers and digital energy sub-meter",
        specs: [
          { label: "Thermal Inspection", value: "Breaker & Contactor Load Check" },
          { label: "Surge Protection", value: "Dedicated AC Circuit Isolation" },
          { label: "Sub-Metering", value: "Optional Live kWh Usage Tracking" },
          { label: "Safety Standard", value: "DEWA Wiring Code Compliant" },
          { label: "Parts Policy", value: "Genuine OEM Capacitors & Relays" },
        ],
      },
      {
        id: "duct-diffusers",
        tabLabel: "Ducts & Diffusers",
        title: "Duct Sanitization and Linear Diffuser Cleaning",
        summary:
          "Condensation mixed with fine Dubai dust coats supply ducts and linear slot diffusers, leaving stale odors and restricting cold airflow into bedrooms.",
        detail:
          "We protect beds and flooring with polythene sheeting, clean plenum boxes, evaporator coils, and slot grilles thoroughly, and verify outlet Delta-T temperature before leaving.",
        image: "/generated/svc-ac.jpg",
        imageAlt:
          "Clean galvanized HVAC ceiling ductwork and architectural linear slot air diffusers",
        specs: [
          { label: "Surface Care", value: "Full Floor & Furniture Cover" },
          { label: "Coil & Pan Care", value: "Antibacterial Evaporator Flush" },
          { label: "Leak Prevention", value: "Condensate Line Pressure Clear" },
          { label: "Airflow Proof", value: "Before & After Outlet Temp Check" },
          { label: "Coastal Care", value: "Anti-Corrosion Check for JBR & Palm" },
        ],
      },
    ],

    executionHeading: "Diagnosed properly before a single part is quoted.",
    executionParagraph1:
      "Topping up refrigerant gas without finding the leak or rinsing filters without flushing the condensate drain only brings the same fault back two weeks later. Our HVAC technicians test airflow, pressures, drains, and electrical draw methodically and give you a written AED quote before starting repairs.",
    executionParagraph2: VILLA_COMMUNITIES_SENTENCE,
    executionSteps: [
      {
        step: "01",
        title: "Airflow, Pressure & Drain Check",
        description:
          "We measure supply air temperature, check evaporator coil buildup, test compressor amperage, and inspect drain pans and thermostat accuracy.",
      },
      {
        step: "02",
        title: "Fixed Written AED Quote",
        description:
          "Before any deep wash, gas recharge, or part replacement begins, you receive an itemized quote on site or via WhatsApp with zero hidden callout fees.",
      },
      {
        step: "03",
        title: "Covered Cleaning or Repair",
        description:
          "Technicians lay clean floor and furniture protection first, wash coils and flush condensate lines with containment bags, or install genuine OEM spares.",
      },
      {
        step: "04",
        title: "Delta-T Cooling Proof & Handover",
        description:
          "We test cold air output at every diffuser, verify smart thermostat schedules on your phone, clear all work areas, and back the job with a 14-day workmanship warranty.",
      },
    ],
    standards: [
      {
        title: "DEWA Efficiency & Genuine Refrigerants",
        description:
          "We charge only genuine R410A and R32 refrigerants after electronic leak verification, protecting compressor longevity and reducing unnecessary electricity draw.",
      },
      {
        title: "Clean Villa Containment Protocol",
        description:
          "Coil washing uses enclosed splash bags, covered floors, and tidy ceiling hatch restoration so gypsum access panels and bedrooms stay spotless.",
      },
    ],
    brandsLabel: "HVAC & Thermostat Platforms We Service",
    supportedBrands: [
      "Daikin",
      "Carrier",
      "O General",
      "LG",
      "Google Nest",
      "Ecobee",
      "Honeywell",
    ],

    packagesHeading: "Transparent starting packages",
    packagesIntro:
      "Clear per-unit and whole-villa rates covering deep coil washing, drain line flushing, diagnostic checks, and optional smart thermostat upgrades.",
    packagesNote: "24/7 emergency AC breakdown dispatch available across all 6 villa communities.",
    tableColumns: [
      "Service Tier",
      "Cooling Scope",
      "Key Deliverables",
      "Response & Warranty",
      "Starting Price",
    ],
    packages: [
      {
        name: "Single AC Deep Service",
        property: "Per indoor FCU + outdoor condenser unit",
        col2: "1x Complete Deep Coil & Drain Service",
        col3: "Chemical Coil Wash, Drain Flush & Gas Check",
        col4Primary: "Same-day scheduling",
        col4Secondary: "14-day workmanship warranty",
        price: "From AED 199",
        whatsappText:
          "Hello Homzcare, I would like to book the Single AC Deep Service (from AED 199/unit) for my villa in Dubai.",
      },
      {
        name: "Villa 4-Unit Service + Smart Thermostat",
        property: "Multi-zone villas upgrading cooling efficiency",
        col2: "4x AC Deep Services + 1x Smart Thermostat",
        col3: "Coil Wash, Drain Clear & DEWA Schedule Setup",
        col4Primary: "Confirmed arrival window",
        col4Secondary: "Before & after temp proof",
        price: "From AED 850",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Villa 4-Unit AC Service + Smart Thermostat package in Dubai.",
      },
      {
        name: "Annual Villa AC Care (AMC)",
        property: "Year-round preventative villa cooling plan",
        col2: "3x Scheduled Deep Services per Year",
        col3: "Priority Breakdowns, Drain Care & Filter Checks",
        col4Primary: "30 to 45 min emergency SLA",
        col4Secondary: "Dedicated HVAC lead",
        price: "From AED 1,600 / yr",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Annual Villa AC Maintenance Contract (AMC) in Dubai.",
      },
    ],

    faqs: [
      {
        q: "Why is my villa AC leaking water from the ceiling hatch or wall diffuser?",
        a: "Indoor water leaks are usually caused by algae and dust blocking the condensate drain line or an iced-over evaporator coil from restricted airflow. Our technicians flush the drain line under pressure, treat the tray with anti-fungal tablets, and check refrigerant balance.",
      },
      {
        q: "How often should Dubai villa AC units be deep serviced?",
        a: "Because villa units run heavily from April through October in dusty conditions, we recommend a full coil wash and drain flush every 4 to 6 months, ideally once before peak summer in March or April and again after summer dust buildup.",
      },
      {
        q: "Will a Nest or Ecobee smart thermostat work with my existing villa FCU?",
        a: "Most Dubai villas use 220V 3-speed fan coil units or split ducted systems. We check your thermostat backbox wiring first and install the proper 24V relay interface where required so Nest or Ecobee controls fan speeds and cooling reliably.",
      },
      {
        q: "Do you handle urgent AC breakdowns at night or on weekends?",
        a: "Yes. Our emergency HVAC technicians operate 24/7 across Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah with typical arrival times of 30 to 45 minutes.",
      },
      {
        q: "Is refrigerant gas top-up included or quoted separately?",
        a: "We always check static and running pressures during diagnostics. If your system is low on R410A or R32 gas, we locate the leak first and give you a clear written price for leak repair and recharge before adding refrigerant.",
      },
    ],

    quoteHeading: "Request Your Free AC Service Quotation",
    quoteIntro:
      "Message us on WhatsApp with your villa community and unit count, call our 24/7 dispatch desk for urgent breakdowns, or submit the form below.",
    formTitle: "Send Your Villa AC Details",
    formSubtitle:
      "Share your community, number of AC units, and whether you need servicing, duct cleaning, breakdown repair, or smart thermostats.",
    emailSubject: "Free AC & Energy Quotation Request - Homzcare Dubai",
  },

  "audio-video-solutions": {
    slug: "audio-video-solutions",
    shortName: "Audio & Video Solutions",
    metaTitle: "Audio & Video Solutions & Home Cinema in Dubai | Villa AV",
    metaDescription:
      "Multi-room audio, flush architectural ceiling speakers, private 4K Dolby Atmos home cinema rooms, outdoor garden speakers, and clean OLED TV wall mounting for Dubai villas.",
    ogDescription:
      "Concealed in-ceiling speakers, multi-room Sonos and Bluesound audio, private 4K home cinemas, and clean TV wall mounting for Dubai villas.",
    schemaName: "Audio & Video Solutions & Home Theater Dubai",
    schemaDescription:
      "Architectural in-ceiling speakers, multi-room audio, private 4K home cinema installation, outdoor landscape speakers, and concealed TV mounting for Dubai villas.",

    heroImage: "/generated/svc-audio-video.jpg",
    heroImageAlt:
      "Luxury minimalist Dubai villa media room with flush OLED TV and frameless in-ceiling speakers",
    heroTitle: "Audio & Video Solutions for Dubai Villas",
    heroSummary:
      "Flush-mounted architectural ceiling speakers, multi-room music streaming, private 4K Dolby Atmos cinema rooms, and weatherproof garden soundscapes wired cleanly with zero visible cables.",
    heroWhatsappText:
      "Hello Homzcare, I would like to request a free audio & video quotation for my villa in Dubai.",
    heroSpecs: [
      { label: "Ceiling Speakers", value: "Frameless Paintable Grilles" },
      { label: "Multi-Room Audio", value: "AirPlay 2, Spotify & HEOS" },
      { label: "Cinema Video", value: "4K HDR Laser & OLED Mounts" },
      { label: "Outdoor Audio", value: "IP66 Heat & Dust Rated" },
      { label: "Cabling Finish", value: "Shielded In-Wall & Rack Dressed" },
    ],

    introHeading: "Rich multi-room sound with zero visible cables.",
    introParagraph:
      "Great villa audio should fill living areas, cinema rooms, and poolside patios without trailing wires or bulky boxes. Our AV engineers check ceiling void depth before making dust-controlled gypsum cutouts, isolate shielded audio cabling from AC power lines, and calibrate every room before handover.",
    introHighlights: [
      { lead: "Frameless paintable in-ceiling speakers with", strong: "independent or grouped multi-room streaming" },
      { lead: "Private 4K laser projection and", strong: "calibrated Dolby Atmos surround sound rooms" },
      { lead: "Flush OLED TV wall mounting with", strong: "recessed conduits and zero hanging cords" },
      { lead: "Weather-sealed IP66 outdoor speakers built for", strong: "Dubai villa gardens, pergolas, and poolsides" },
    ],
    introImage: "/generated/svc-audio-video.jpg",
    introImageAlt: "Flush-mounted OLED TV and concealed architectural audio inside a Dubai villa media room",

    explorerHeading: "Acoustic clarity built into",
    explorerHighlight: "your villa architecture",
    explorerIntro:
      "Flush ceiling speakers, ventilated AV equipment racks, dedicated cinema rooms, and clean media walls.",
    explorerAriaLabel: "Dubai villa audio and video zones",
    stripPillars: [
      "Zero Visible Cabling",
      "Room Acoustic Calibration",
      "IP66 Outdoor Rated",
    ],
    zones: [
      {
        id: "ceiling-speakers",
        tabLabel: "In-Ceiling Audio",
        title: "Frameless Architectural Ceiling Speakers",
        summary:
          "Flush-mounted speakers sit level inside gypsum false ceilings with magnetic micro-bezel grilles painted to match your ceiling finish.",
        detail:
          "Each room operates as an independent zone so family members can stream different playlists in the kitchen, lounge, and master suite, or group every zone together when hosting.",
        image: "/generated/svc-audio-video.jpg",
        imageAlt:
          "Frameless architectural round in-ceiling speaker mounted flush inside a gypsum ceiling",
        specs: [
          { label: "Grille Style", value: "Frameless Magnetic Paintable" },
          { label: "Ceiling Fit", value: "Gypsum False Ceiling Cut-In" },
          { label: "Streaming", value: "AirPlay 2, Spotify, Apple Music" },
          { label: "Zone Control", value: "Independent or Grouped Rooms" },
          { label: "Cable Path", value: "Oxygen-Free Copper in Ceiling Void" },
        ],
      },
      {
        id: "av-rack",
        tabLabel: "AV Rack & Matrix",
        title: "Centralized Amplifiers and Clean Rack Consolidation",
        summary:
          "Move streaming amplifiers, Apple TV boxes, PlayStations, and HDMI matrix switchers out of living room consoles and into one ventilated equipment rack.",
        detail:
          "We separate shielded audio and HDMI conduits from high-voltage power cables to prevent 50Hz hum and ground loops, labeling every termination clearly for future service.",
        image: "/generated/svc-audio-video.jpg",
        imageAlt:
          "Structured residential AV equipment rack with amplifiers, matrix switchers, and neatly dressed audio cabling",
        specs: [
          { label: "Rack Format", value: "Ventilated Wall or Floor Cabinet" },
          { label: "Video Switching", value: "4K 60Hz HDR HDMI Matrix" },
          { label: "Noise Isolation", value: "Separated from High-Voltage Runs" },
          { label: "Power Conditioning", value: "Surge-Protected Rack PDU" },
          { label: "Labeling", value: "Zone-Tagged Speaker & HDMI Ports" },
        ],
      },
      {
        id: "home-cinema",
        tabLabel: "Home Cinema",
        title: "Private 4K Laser Projection and Dolby Atmos",
        summary:
          "Dedicated media rooms engineered with 4K laser projectors, ambient-light-rejecting screens, recessed surround speakers, and calibrated active subwoofers.",
        detail:
          "We measure room dimensions and seating sightlines first, tune speaker delays and crossover levels with calibration microphones, and tie lighting dimming into one cinema button.",
        image: "/generated/svc-audio-video.jpg",
        imageAlt:
          "Dedicated private home cinema room with acoustic wall treatments and 4K projection setup",
        specs: [
          { label: "Projection", value: "4K HDR Laser + Fixed / Motorized Screen" },
          { label: "Surround Sound", value: "Dolby Atmos 5.1.2 to 7.2.4" },
          { label: "Calibration", value: "Room Acoustic DSP Tuning" },
          { label: "Lighting Link", value: "One-Tap Movie Dim Scene" },
          { label: "Control", value: "Universal Remote & Mobile App" },
        ],
      },
      {
        id: "media-walls",
        tabLabel: "Media Walls & Patio",
        title: "Flush OLED TV Mounting and Outdoor Soundscapes",
        summary:
          "Precision-leveled OLED wall mounts with recessed cable containment boxes hide every power cord and HDMI lead behind marble, timber, or gypsum feature walls.",
        detail:
          "For villa gardens and pergolas, we install IP66 weatherproof rock and satellite speakers with buried conduit built to withstand summer heat and irrigation spray.",
        image: "/generated/svc-audio-video.jpg",
        imageAlt:
          "Minimalist flush-mounted OLED television wall with concealed in-wall cabling and clean millwork",
        specs: [
          { label: "TV Mounts", value: "Heavy-Duty Flush, Tilt or Swivel" },
          { label: "Wall Finish", value: "Gypsum, Masonry, Wood & Marble" },
          { label: "Cable Hiding", value: "Recessed Brush Box & Conduit" },
          { label: "Garden Speakers", value: "IP66 UV & Moisture Sealed" },
          { label: "Clean Handover", value: "Zero Trailing Cords Visible" },
        ],
      },
    ],

    executionHeading: "Clean gypsum cutouts and zero visible cabling.",
    executionParagraph1:
      "Sound quality depends just as much on placement, cable shielding, and room calibration as on speaker brand. Our AV engineers verify ceiling void depth before cutting gypsum, isolate speaker runs from AC power lines, and tune every zone by ear and measurement microphone before handover.",
    executionParagraph2: VILLA_COMMUNITIES_SENTENCE,
    executionSteps: [
      {
        step: "01",
        title: "Room Geometry & Acoustic Review",
        description:
          "We inspect ceiling voids, wall construction, seating distance, and garden layout to map balanced speaker dispersion and clean rack locations.",
      },
      {
        step: "02",
        title: "AV Blueprint & Itemized Quote",
        description:
          "You receive speaker placement notes, amplifier sizing, and a written AED quote separating genuine hardware from installation labor.",
      },
      {
        step: "03",
        title: "Dust-Controlled Cutouts & Wiring",
        description:
          "Technicians protect furniture and floors, pull shielded oxygen-free speaker wire and fiber HDMI through conduits, and mount speakers or displays flush.",
      },
      {
        step: "04",
        title: "Acoustic Tuning & App Handover",
        description:
          "We run room EQ calibration, connect Spotify, Apple Music, or cinema sources on family devices, and verify clean switching across every zone.",
      },
    ],
    standards: [
      {
        title: "Interference-Free Cabling Isolation",
        description:
          "Speaker cables and 4K HDMI runs are routed apart from high-voltage lighting and AC circuits, eliminating electrical hum and signal dropouts.",
      },
      {
        title: "Outdoor IP66 Dubai Climate Hardware",
        description:
          "Poolside and garden audio uses UV-stabilized enclosures, stainless mounting brackets, and waterproof direct-burial cable terminations.",
      },
    ],
    brandsLabel: "Audio & Video Brands We Supply & Calibrate",
    supportedBrands: [
      "Sonos",
      "Bowers & Wilkins",
      "KEF",
      "Denon",
      "Monitor Audio",
      "Sonance",
    ],

    packagesHeading: "Transparent starting packages",
    packagesIntro:
      "Every package includes genuine speakers and amplification, clean ceiling or wall mounting, concealed cabling, and acoustic calibration.",
    packagesNote: "Custom home cinema budgets are itemized after a free room assessment.",
    tableColumns: [
      "AV Tier",
      "Speaker & Display Scope",
      "Amplification & Routing",
      "Calibration",
      "Starting Price",
    ],
    packages: [
      {
        name: "Single-Zone In-Ceiling Audio",
        property: "Living room, dining area, or master suite",
        col2: "2x Frameless In-Ceiling Speakers",
        col3: "Streaming Amp (AirPlay 2 & Spotify) + Cabling",
        col4Primary: "Flush Ceiling Cut & Tuning",
        col4Secondary: "Hardware & labor included",
        price: "From AED 1,250",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Single-Zone In-Ceiling Audio package in Dubai.",
      },
      {
        name: "Multi-Room Villa Sound (3 Zones)",
        property: "Living, dining & outdoor garden patio",
        col2: "6x In-Ceiling & IP66 Garden Speakers",
        col3: "Multi-Zone Amps (Sonos / Bluesound) + Rack",
        col4Primary: "Zone Grouping & Voice Sync",
        col4Secondary: "Hardware & labor included",
        price: "From AED 3,800",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Multi-Room Villa Sound (3 Zones) package in Dubai.",
      },
      {
        name: "Private 4K Dolby Atmos Cinema",
        property: "Dedicated villa cinema or family media room",
        col2: "4K Laser Projector, 120\" Screen & 7.2 Speakers",
        col3: "Dolby Atmos Receiver + Concealed Rack",
        col4Primary: "DSP Microphone Calibration",
        col4Secondary: "Hardware & labor included",
        price: "From AED 14,500",
        whatsappText:
          "Hello Homzcare, I would like a free quote for a Private 4K Dolby Atmos Cinema setup in Dubai.",
      },
    ],

    faqs: [
      {
        q: "Can in-ceiling speakers be fitted cleanly into existing gypsum false ceilings?",
        a: "Yes. We inspect ceiling void depth and AC duct clearance first, cut exact openings using dust collectors, and mount frameless magnetic speakers whose grilles paint flush to your ceiling.",
      },
      {
        q: "Can different family members play different music in different rooms at the same time?",
        a: "Yes. Each audio zone operates independently from Spotify, Apple Music, or AirPlay 2, and you can link all indoor and garden zones into one synchronized stream with a single tap.",
      },
      {
        q: "Will outdoor poolside speakers hold up through Dubai summers?",
        a: "Yes. We install IP66 weather-sealed landscape and under-pergola speakers rated for direct sun, dust, and humidity, wired through sealed outdoor conduit.",
      },
      {
        q: "Can you wall-mount a large 75-inch or 85-inch OLED TV on marble or gypsum with hidden wires?",
        a: "Yes. We use reinforced wall anchors or masonry sub-frames appropriate to your wall structure and recess power and HDMI conduits behind the panel so no wires hang below the screen.",
      },
      {
        q: "Do you calibrate audio equipment I already purchased?",
        a: "Yes. In addition to full supply-and-install packages, our AV team handles precision mounting, concealed cabling, rack dressing, and acoustic calibration for homeowner-supplied equipment.",
      },
    ],

    quoteHeading: "Request Your Free Audio & Video Quotation",
    quoteIntro:
      "Tell us which rooms or outdoor areas you want to equip via WhatsApp, phone, or email, or send your brief using the form.",
    formTitle: "Send Your Villa AV Details",
    formSubtitle:
      "Share your community, target rooms (living, patio, or dedicated cinema), and whether ceilings are already closed or under renovation.",
    emailSubject: "Free Audio & Video Quotation Request - Homzcare Dubai",
  },

  "maintenance-support": {
    slug: "maintenance-support",
    shortName: "Maintenance & Support",
    metaTitle: "Villa Maintenance, Deep Cleaning & 24/7 Support in Dubai | AMC",
    metaDescription:
      "Licensed villa maintenance, Annual Maintenance Contracts (AMC), deep cleaning, water tank sanitization, electrical, plumbing, and 24/7 emergency handyman dispatch across Dubai.",
    ogDescription:
      "One licensed engineering partner for Dubai villa maintenance, annual AMC plans, deep cleaning, water tank sanitization, electrical, and plumbing care.",
    schemaName: "Maintenance, Cleaning & 24/7 Technical Support Dubai",
    schemaDescription:
      "Annual Maintenance Contracts (AMC), villa deep cleaning, water tank sanitization, DEWA-aligned electrical, plumbing, and 24/7 emergency handyman support across Dubai.",

    heroImage: "/why/emergency.jpg",
    heroImageAlt:
      "Homzcare maintenance service van and technician arriving at a private Dubai villa",
    heroTitle: "Villa Maintenance & 24/7 Support in Dubai",
    heroSummary:
      "One licensed team covering Annual Maintenance Contracts (AMC), villa deep cleaning, water tank sanitization, electrical, plumbing, and 24/7 emergency repairs with fixed written quotes before work starts.",
    heroWhatsappText:
      "Hello Homzcare, I would like to request a free villa maintenance or AMC quotation in Dubai.",
    heroSpecs: [
      { label: "Emergency Arrival", value: "30 to 45 Minutes (24/7)" },
      { label: "Trades Covered", value: "AC, Electrical, Plumbing & Clean" },
      { label: "Pricing Policy", value: "Written AED Quote Upfront" },
      { label: "Surface Care", value: "Floor & Furniture Protection" },
      { label: "Workmanship", value: "14-Day Free Return Warranty" },
    ],

    introHeading: "One licensed team for every villa trade.",
    introParagraph:
      "Chasing separate electricians, plumbers, AC crews, and cleaners wastes hours every month. Homzcare's own DED-licensed technicians handle Annual Maintenance Contracts (AMC), villa deep cleaning, water tank sanitization, electrical, plumbing, and 24/7 urgent repairs with fixed upfront written quotes.",
    introHighlights: [
      { lead: "All core villa trades under one roof:", strong: "AC, electrical, plumbing, deep cleaning & water tanks" },
      { lead: "Fixed itemized AED written quotes", strong: "approved by you before any tools come out" },
      { lead: "Floor and furniture protection on every visit plus", strong: "14-day free return workmanship warranty" },
      { lead: "Stocked emergency service vans arriving in", strong: "30 to 45 minutes, day or night, 365 days a year" },
    ],
    introImage: "/why/poster-plan.jpg",
    introImageAlt: "Villa floor plan, inspection level, safety helmet, and keys prepared before Homzcare maintenance work",

    explorerHeading: "Every core villa trade under",
    explorerHighlight: "one accountable roof",
    explorerIntro:
      "Electrical distribution boards, 24/7 mobile dispatch, plumbing and water tanks, and scheduled AMC upkeep.",
    explorerAriaLabel: "Dubai villa maintenance and support disciplines",
    stripPillars: [
      "Written Upfront Quotes",
      "24/7 Rapid Dispatch",
      "14-Day Workmanship Warranty",
    ],
    zones: [
      {
        id: "electrical-diagnostics",
        tabLabel: "Electrical & DB Care",
        title: "Distribution Board Audits and DEWA-Aligned Repairs",
        summary:
          "Tripping ELCBs, flickering circuits, and warm wall sockets point to loose terminations or imbalanced phases inside your villa distribution board.",
        detail:
          "Our licensed electricians use calibrated multimeters and insulation testers to diagnose earth leakage faults accurately, balance heavy appliance loads, and fit genuine switchgear.",
        image: "/why/emergency.jpg",
        imageAlt:
          "Calibrated digital multimeter and insulated VDE electrical diagnostic tools prepared for villa inspection",
        specs: [
          { label: "DB Servicing", value: "ELCB, MCB & Thermal Check" },
          { label: "Fault Finding", value: "Earth Leakage & Load Balance" },
          { label: "Fixtures", value: "Sockets, Isolators & Lighting" },
          { label: "Tools", value: "VDE Insulated & Calibrated" },
          { label: "Compliance", value: "DEWA Electrical Safety Code" },
        ],
      },
      {
        id: "emergency-dispatch",
        tabLabel: "24/7 Rapid Dispatch",
        title: "Stocked Service Vans Across Six Villa Communities",
        summary:
          "Burst flexi-hoses, tripped main breakers, and failed AC capacitors rarely wait for Monday morning. Our mobile vans stay positioned near our core Dubai villa districts.",
        detail:
          "Each van carries common OEM replacement valves, pumps, capacitors, and breakers so urgent faults are fixed on the first visit rather than delayed for days.",
        image: "/why/emergency.jpg",
        imageAlt:
          "Homzcare mobile maintenance service van equipped for rapid residential dispatch in Dubai",
        specs: [
          { label: "Dispatch Hours", value: "24/7 Including Weekends" },
          { label: "Arrival Window", value: "30 to 45 Min Emergency SLA" },
          { label: "Live Notice", value: "WhatsApp Alert Before Arrival" },
          { label: "Van Stock", value: "Common OEM Valves & Breakers" },
          { label: "Quote Rule", value: "Approved in Writing Before Work" },
        ],
      },
      {
        id: "plumbing-pumps",
        tabLabel: "Plumbing & Water Tanks",
        title: "Booster Pumps, Heaters, Leaks & Tank Sanitization",
        summary:
          "Weak shower pressure, noisy rooftop booster pumps, and sediment inside domestic water tanks affect daily comfort and pipe longevity across Dubai villas.",
        detail:
          "We service pressure vessels, replace corroded water heater elements and safety valves, repair concealed leaks, and perform food-grade domestic water tank sanitization.",
        image: "/why/emergency.jpg",
        imageAlt:
          "Licensed maintenance technician using calibrated pressure gauges on residential mechanical equipment",
        specs: [
          { label: "Pressure Care", value: "Booster Pump & Vessel Calibration" },
          { label: "Water Heaters", value: "Thermostat, Element & PRV Checks" },
          { label: "Water Hygiene", value: "Food-Grade Water Tank Cleaning" },
          { label: "Leak Fixes", value: "Mixers, Angle Valves & Silicone" },
          { label: "Deep Cleaning", value: "Move-In & Full Villa Sanitization" },
        ],
      },
      {
        id: "preventative-amc",
        tabLabel: "Preventative AMC",
        title: "Scheduled Quarterly Inspections and Handyman Punch Lists",
        summary:
          "Annual Maintenance Contracts replace surprise mid-summer breakdowns with scheduled quarterly visits covering AC units, electrical boards, plumbing valves, and ceiling hatches.",
        detail:
          "Each AMC also includes dedicated handyman hours for mounting shelves, tightening door closers, resealing wet areas, and keeping smart home or Wi-Fi hardware healthy.",
        image: "/why/emergency.jpg",
        imageAlt:
          "Technician inspecting concealed ceiling access panel valves, fan coil units, and villa junction boxes",
        specs: [
          { label: "Scheduled Care", value: "3 to 4 Planned Visits per Year" },
          { label: "Callouts", value: "Unlimited Emergency Labor (AMC)" },
          { label: "Handyman Time", value: "Included Punch-List Hours" },
          { label: "Smart Checks", value: "CCTV, Wi-Fi & Thermostat Health" },
          { label: "Documentation", value: "Digital Photo Sign-Off Reports" },
        ],
      },
    ],

    executionHeading: "Accountable technicians, clean floors, zero surprise bills.",
    executionParagraph1:
      "Most villa owners switch to Homzcare after dealing with vague arrival windows, rotating subcontractors, and messy handovers. Our own licensed technicians message you before pulling up, write down exact AED labor and parts costs before starting, cover floors and furniture, and test every repair with you.",
    executionParagraph2: VILLA_COMMUNITIES_SENTENCE,
    executionSteps: [
      {
        step: "01",
        title: "Photo Assessment or Site Audit",
        description:
          "Send a quick photo on WhatsApp for on-demand repairs, or book a full villa walkthrough covering AC, electrical DBs, plumbing manifolds, and water tanks for an AMC.",
      },
      {
        step: "02",
        title: "Fixed Written Quote or Plan",
        description:
          "We send a clear AED quote or customized annual contract outlining exact visit frequency, included callouts, and parts terms before work begins.",
      },
      {
        step: "03",
        title: "Covered, Multi-Trade Execution",
        description:
          "Our crew arrives in the confirmed window, lays protective floor coverings, completes repairs with genuine parts, and tidies every room thoroughly.",
      },
      {
        step: "04",
        title: "Joint Testing & 14-Day Warranty",
        description:
          "We test water pressure, breakers, cooling, or cleaning jointly with you at handover and back all workmanship with free return adjustments for 14 days.",
      },
    ],
    standards: [
      {
        title: "DED-Licensed Multi-Trade Crew",
        description:
          "Electrical, HVAC, plumbing, water tank sanitization, and deep villa cleaning are delivered by background-verified Homzcare technicians rather than casual day labor.",
      },
      {
        title: "Upfront Written Pricing & Photo Records",
        description:
          "Every AMC visit and major repair includes before-and-after job photos and itemized AED documentation so you always have a clean maintenance history for your villa.",
      },
    ],
    brandsLabel: "Equipment & Systems We Maintain",
    supportedBrands: [
      "Grundfos",
      "Ariston",
      "Schneider Electric",
      "Grohe",
      "Daikin",
      "Carrier",
    ],

    packagesHeading: "Transparent starting packages",
    packagesIntro:
      "Choose an on-demand callout for immediate repairs or an Annual Maintenance Contract (AMC) for year-round preventative villa care and priority emergency dispatch.",
    packagesNote: "AMC plans are tailored to villa bedroom count and AC unit count after audit.",
    tableColumns: [
      "Plan Tier",
      "Scheduled Visits",
      "Trades Covered",
      "Emergency Dispatch",
      "Starting Price",
    ],
    packages: [
      {
        name: "On-Demand Callout",
        property: "Single fault repair or handyman visit",
        col2: "First 60 min diagnostic & labor",
        col3: "Electrician, Plumber, AC or Handyman",
        col4Primary: "30 to 45 min urgent arrival",
        col4Secondary: "14-day workmanship warranty",
        price: "From AED 149",
        whatsappText:
          "Hello Homzcare, I would like to book an On-Demand Maintenance Callout (from AED 149) for my villa in Dubai.",
      },
      {
        name: "Standard Villa Annual AMC",
        property: "3 to 5-bedroom private villas",
        col2: "3x AC Services + 2x Elec & Plumbing Audits",
        col3: "AC, Electrical, Plumbing + 4h Handyman",
        col4Primary: "Unlimited 24/7 emergency labor",
        col4Secondary: "Digital visit photo logs",
        price: "From AED 1,800 / yr",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Standard Villa Annual Maintenance Contract (AMC) in Dubai.",
      },
      {
        name: "Full Estate Annual AMC",
        property: "Large 5+ bedroom villas & corner estates",
        col2: "4x Quarterly AC + Bi-Monthly Water & Pump",
        col3: "All Trades + Water Tank + 12h Handyman",
        col4Primary: "Priority 30-min 24/7 SLA",
        col4Secondary: "Dedicated technical lead",
        price: "From AED 4,500 / yr",
        whatsappText:
          "Hello Homzcare, I would like a free quote for the Full Estate Annual Maintenance Contract (AMC) in Dubai.",
      },
    ],

    faqs: [
      {
        q: "What is included in a Homzcare Annual Maintenance Contract (AMC)?",
        a: "Our villa AMC plans include 3 to 4 scheduled AC deep services per year, routine electrical DB and plumbing valve audits, unlimited emergency callout labor, and dedicated handyman hours for mounting, hinge adjustments, and sealant upkeep.",
      },
      {
        q: "Do you also provide villa deep cleaning and water tank cleaning?",
        a: "Yes. Alongside technical MEP maintenance, we carry out full villa deep cleaning, move-in and post-renovation sanitization, and food-grade domestic water tank disinfection.",
      },
      {
        q: "Are emergency callouts really available on weekends and public holidays?",
        a: "Yes. Our emergency electrical, plumbing, and AC technicians operate 24/7, 365 days a year across Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah.",
      },
      {
        q: "How are spare parts billed on an AMC or on-demand visit?",
        a: "Minor consumables such as tape, fuses, and silicone are included during service visits. Any replacement parts (pumps, breakers, mixers, capacitors) are quoted in writing in AED for your approval before we install them.",
      },
      {
        q: "Can I book a one-off repair without signing an annual contract?",
        a: "Yes. We handle on-demand single-visit repairs with a clear written AED quotation approved by you before work starts, with no obligation to sign an AMC.",
      },
    ],

    quoteHeading: "Request Your Free Maintenance Quotation",
    quoteIntro:
      "Send a photo of the repair on WhatsApp for an on-demand slot, call our 24/7 desk for emergencies, or request a tailored villa AMC proposal below.",
    formTitle: "Send Your Villa Maintenance Details",
    formSubtitle:
      "Share your community, villa size, and whether you need an urgent repair, deep cleaning, or an Annual Maintenance Contract.",
    emailSubject: "Free Villa Maintenance Quotation Request - Homzcare Dubai",
  },
};

export function getServicePageData(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES_DATA[slug];
}

export const ALL_SERVICE_SLUGS = Object.keys(SERVICE_PAGES_DATA);
