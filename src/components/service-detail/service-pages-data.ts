import type { StaticImageData } from "next/image";
import type { ServiceFaqItem } from "./ServiceFaqAccordion";
import type { TextLink } from "@/components/LinkedText";

export interface ServiceZone {
  id: string;
  title: string;
  summary: string;
  detail: string;
  /** Words in the summary or detail that link to another page. */
  textLinks?: TextLink[];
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

  // Section 2: Intro Split (matching /services + /about)
  introHeading: string;
  introParagraph: string;
  introHighlights: Array<{ lead: string; strong: string }>;
  introImage: string | StaticImageData;
  introImageAlt: string;

  // Section 3: What We Cover (2x2 Chamfered Photo Cards matching /areas-we-serve)
  explorerHeading: string;
  explorerHighlight: string;
  zones: ServiceZone[];

  // Section 5: Overlapping Navy Strip Pillars (matching /about IdentityVisionValues)
  stripPillars: [string, string, string];

  // Section 3: Engineering Execution & Standards
  executionHeading: string;
  executionSteps: ServiceExecutionStep[];
  standards: [ServiceStandardBlock, ServiceStandardBlock];

  // Section 5: FAQs
  faqs: ServiceFaqItem[];
  /** Slugs of the articles shown under the contact section. */
  guides: string[];
  emailSubject: string;
}

export const SERVICE_PAGES_DATA: Record<string, ServicePageData> = {
  "cctv-surveillance": {
    slug: "cctv-surveillance",
    guides: [
      "how-to-choose-cctv-system-dubai-villa",
      "wifi-dead-zones-dubai-villas",
    ],
    shortName: "CCTV & Surveillance",
    metaTitle: "CCTV Installation Dubai Villas | 4K PoE NVR",
    metaDescription:
      "Hardwired 4K PoE CCTV installation for Dubai villas with concealed Cat6 cabling, IP67 heat-rated cameras, local NVR storage, and private app viewing.",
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

    introHeading: "Wired 4K villa security built for Dubai summers.",
    introParagraph:
      "Consumer Wi-Fi cameras drop signal behind reinforced concrete villa walls and lose battery life in 50°C heat. Homzcare installs hardwired pure-copper Cat6 PoE cameras with concealed conduit and a private local NVR inside your home across Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah.",
    introHighlights: [
      { lead: "Hardwired 4K PoE optics with", strong: "concealed Cat6 conduit and zero loose wires" },
      { lead: "Private local NVR storage with", strong: "30 to 90 days continuous recording and no cloud fees" },
      { lead: "Heat-sealed IP67 metal housings rated for", strong: "Dubai summer heat, dust, and coastal humidity" },
      { lead: "Encrypted iOS & Android live viewing plus", strong: "hands-on playback and app handover" },
    ],
    introImage: "/generated/svc-cctv.jpg",
    introImageAlt: "Matte-white IP67 dome CCTV camera mounted cleanly on a Dubai villa driveway gate",

    explorerHeading: "Coverage planned around",
    explorerHighlight: "real villa blind spots",
    stripPillars: [
      "SIRA-Aligned Placement",
      "No Monthly Fees",
      "Concealed Cat6 Cabling",
    ],
    zones: [
      {
        id: "driveway-gate",
        title: "Gate Approach and Vehicle Entry",
        summary:
          "Wide dynamic range optics handle harsh midday Dubai sun and bright car headlights at night without washing out faces or number plates.",
        detail:
          "We mount low-profile matte-white turret cameras along the gate fascia or soffit line so cables stay hidden inside conduit, keeping the villa elevation clean.",
      },
      {
        id: "perimeter-eaves",
        title: "Full Roofline and Side-Passage Coverage",
        summary:
          "Overlapping sightlines along perimeter boundary walls eliminate blind spots around side walkways, maid entrances, and service gates.",
        detail:
          "Every exterior dome is tucked under roof eaves or timber soffits and sealed against sandstorms and 50°C ambient heat, drawing power and video over one shielded cable.",
      },
      {
        id: "garden-pool",
        title: "Low-Light Courtyard and Rear Access",
        summary:
          "Large-aperture low-light sensors maintain crisp color detail across landscaped gardens, travertine patios, and poolside boundaries after dusk.",
        detail:
          "Instead of harsh floodlights that disturb outdoor dining areas, calibrated starlight optics use existing pathway lighting to deliver clear night footage with fewer false alerts.",
      },
      {
        id: "nvr-rack",
        title: "Structured Patching and Private Local Storage",
        summary:
          "All camera feeds terminate inside a neatly dressed wall cabinet housing a dedicated 4K NVR with surveillance-grade hard drives.",
        detail:
          "Every Cat6 run is labeled by zone, tested for line integrity, and paired with encrypted mobile viewing so your recordings stay private inside your villa with zero monthly cloud fees.",
      },
    ],

    executionHeading: "Built for Dubai concrete and 50°C summers.",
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
          "Your footage stays encrypted on your own dedicated NVR inside the villa rather than third-party cloud servers, giving you full privacy and no recurring fees.",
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
      {
        q: "Do I need to mask neighboring properties on Dubai villa CCTV cameras?",
        a: "Yes. Following SIRA-aligned residential privacy guidance in Dubai, exterior cameras should cover only your own plot, gates, and driveway. During commissioning we configure digital privacy masking over neighboring villas, windows, and shared community walkways so recordings stay strictly within your property boundary.",
      },
    ],
    emailSubject: "Free CCTV Quotation Request - Homzcare Dubai",
  },

  "smart-lighting": {
    slug: "smart-lighting",
    guides: [
      "smart-home-upgrades-that-add-value",
      "dewa-electrical-safety-db-guide-dubai",
    ],
    shortName: "Smart Lighting",
    metaTitle: "Smart Lighting Dubai Villas | Dimming & Scenes",
    metaDescription:
      "DEWA-aligned smart lighting for Dubai villas: flush scene keypads, flicker-free LED dimming, sunset schedules, and HomeKit, Alexa, or Google control.",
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
    stripPillars: [
      "Zero Wall Damage",
      "Full Manual Fallback",
      "DEWA Load-Balanced",
    ],
    zones: [
      {
        id: "scene-keypads",
        title: "Tactile Wall Switches and Multi-Scene Keypads",
        summary:
          "Replace cluttered banks of six or eight rocker switches with clean, labeled scene plates that guests and family members understand immediately.",
        detail:
          "Our electricians install no-neutral or neutral-wired Zigbee and Matter dimmers inside standard UK and EU backboxes, keeping full manual wall control even if your router restarts.",
      },
      {
        id: "recessed-tracks",
        title: "Coffered Ceilings and Magnetic Track Spotlights",
        summary:
          "Group downlights, pendant fixtures, and directional magnetic tracks into independent dimming zones so dining rooms and living spaces shift smoothly from daytime clarity to evening warmth.",
        detail:
          "We verify LED driver compatibility and load wattage per circuit before fitting dimmers, eliminating buzzing transformers and low-level flicker.",
      },
      {
        id: "linear-coves",
        title: "Architectural LED Coves and Motion Nightlights",
        summary:
          "Recessed linear profiles along wall reveals, stair treads, and dressing corridors respond automatically to sunset timers or low-glare night motion sensors.",
        detail:
          "Hallway and bathroom circuits dim to 15% warm light after midnight so family members move safely without waking the house with full overhead glare.",
      },
      {
        id: "din-panel",
        title: "DIN-Rail Lighting Controllers and Load Balancing",
        summary:
          "For full-villa renovations and larger estates, centralized DIN-rail dimmers and relay modules sit neatly inside the utility enclosure with labeled circuit diagrams.",
        detail:
          "Every circuit is phase-balanced, thermally spaced, and protected by dedicated breakers in strict alignment with DEWA electrical regulations.",
      },
    ],

    executionHeading: "Zero wall damage and full manual reliability.",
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
      {
        q: "Can smart dimming scenes be retrofitted in concrete Dubai villas without false-ceiling demolition?",
        a: "Yes. Most existing Dubai villas can be upgraded using compact Zigbee or Matter dimmer modules mounted behind existing switch plates or inside ceiling access hatches next to LED drivers. We verify neutral-wire availability and load wattage first so multi-scene dimming works cleanly without cutting gypsum ceilings or chasing concrete walls.",
      },
    ],
    emailSubject: "Free Smart Lighting Quotation Request - Homzcare Dubai",
  },

  "access-control": {
    slug: "access-control",
    guides: [
      "smart-home-upgrades-that-add-value",
      "how-to-choose-cctv-system-dubai-villa",
    ],
    shortName: "Access Control",
    metaTitle: "Smart Door Locks Dubai Villas | Access Control",
    metaDescription:
      "Biometric smart door locks, 2K video doorbells, RFID keypads, and gate access control for Dubai villas, heat-tested to 65°C with mechanical key backup.",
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
    stripPillars: [
      "Heat-Tested to 65°C",
      "Fail-Safe Fire Egress",
      "Precision Door Fitting",
    ],
    zones: [
      {
        id: "main-entrance",
        title: "Multi-Point Biometric Mortise Locks",
        summary:
          "Heavy-duty mortise bodies with rapid optical fingerprint recognition, anti-peep PIN keypads, and flush mechanical handles sized for solid timber or pivot villa doors.",
        detail:
          "Our technicians measure door thickness, backset depth, and strike alignment before fitting so the deadbolt engages smoothly with zero door rattle.",
      },
      {
        id: "perimeter-gate",
        title: "Weatherproof Biometric and Video Entry",
        summary:
          "Outdoor entry terminals and 2K video intercoms built to withstand direct Dubai sunlight, blowing sand, and coastal salt humidity near Palm Jumeirah and JBR.",
        detail:
          "Answer deliveries and guests from your phone with two-way audio and release the exterior gate remotely without walking out in midday heat.",
      },
      {
        id: "side-aluminum",
        title: "Slim-Profile Keypads for Aluminum Frames",
        summary:
          "Narrow-stile RFID and PIN smart locks engineered specifically for slim aluminum-framed patio doors, service entrances, and home office partitions.",
        detail:
          "Issue recurring time-window PIN codes for housekeepers, pool technicians, or gardeners that only work on scheduled weekdays and log every entry.",
      },
      {
        id: "maglock-strike",
        title: "Fail-Safe Electromagnetic Gate & Portal Locks",
        summary:
          "High-holding-force electric strikes and electromagnetic locks wired neatly through concealed conduit for double villa gates and perimeter walkways.",
        detail:
          "Configured with interior push-to-exit buttons, battery backup power supplies, and fail-safe egress hardware so residents can always exit freely during a power cut.",
      },
    ],

    executionHeading: "Engineered for 65°C facades and fail-safe egress.",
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
    emailSubject: "Free Access Control Quotation Request - Homzcare Dubai",
  },

  "home-automation": {
    slug: "home-automation",
    guides: [
      "smart-home-upgrades-that-add-value",
      "wifi-dead-zones-dubai-villas",
    ],
    shortName: "Home Automation",
    metaTitle: "Home Automation Dubai Villas | Smart Systems",
    metaDescription:
      "Whole-villa home automation in Dubai uniting lighting, AC thermostats, motorized curtains, and sensors on local Matter hubs with voice control.",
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
    stripPillars: [
      "Runs Locally Offline",
      "Open Matter Standards",
      "Zero Mandatory Fees",
    ],
    zones: [
      {
        id: "wall-panels",
        title: "Flush In-Wall Control Displays",
        summary:
          "Mounted at natural doorway heights in the foyer, living room, and master suite so anyone in the villa can adjust AC setpoints, curtains, and room scenes without opening a phone.",
        detail:
          "Each screen is organized by room name in plain language with single-tap presets for Morning, Leaving Home, and Goodnight.",
      },
      {
        id: "local-hubs",
        title: "Local Edge Hubs and Room Voice Control",
        summary:
          "Dedicated local bridges process Zigbee, Thread, and Matter commands inside your home network rather than routing every switch press through distant cloud servers.",
        detail:
          "We pair the hub with your chosen voice ecosystem (Apple HomeKit, Amazon Alexa, or Google Home) and verify Wi-Fi coverage so large multi-floor villas have zero dead zones.",
      },
      {
        id: "climate-energy",
        title: "Multi-Zone AC & Villa Safety Sensor Mesh",
        summary:
          "Coordinate room thermostats with balcony door contacts, occupancy sensors, and under-sink water leak detectors to stop wasted cooling and catch plumbing leaks early.",
        detail:
          "If a terrace sliding door stays open for three minutes, the room AC shifts to fan-only mode automatically; if a water heater pan leaks, you get an immediate phone alert.",
      },
      {
        id: "motorized-curtains",
        title: "Quiet Motorized Drapery and Solar Blinds",
        summary:
          "Heavy double-height blackout drapes and sheer curtains open gently at sunrise and close automatically during peak afternoon sun to keep glass-fronted rooms cooler.",
        detail:
          "Motors support gentle pull-to-start manual operation and hide completely behind your existing pelmet or gypsum ceiling cove.",
      },
    ],

    executionHeading: "Open standards, local control, zero app clutter.",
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
    emailSubject: "Free Home Automation Quotation Request - Homzcare Dubai",
  },

  "ac-energy-management": {
    slug: "ac-energy-management",
    guides: [
      "ac-maintenance-before-summer-dubai",
      "annual-home-maintenance-checklist-uae",
    ],
    shortName: "AC & Energy Management",
    metaTitle: "AC Repair & Maintenance Dubai Villas | Ducts",
    metaDescription:
      "Licensed villa AC repair, AC cleaning and maintenance in Dubai: coil washing, duct cleaning, 24/7 breakdown help, and Nest or Ecobee thermostats.",
    ogDescription:
      "Certified HVAC maintenance, coil and duct sanitization, emergency AC breakdown repair, and smart thermostat tuning for private Dubai villas.",
    schemaName: "AC & Energy Management Solutions Dubai",
    schemaDescription:
      "Licensed AC maintenance, chemical coil washing, duct sanitization, refrigerant balancing, emergency breakdown repair, and smart thermostat installation for Dubai villas.",

    heroImage: "/generated/svc-ac.jpg",
    heroImageAlt:
      "Homzcare licensed HVAC technician checking air conditioning unit pressure and airflow in a Dubai villa",
    heroTitle: "AC Maintenance & Repair for Dubai Villas",
    heroSummary:
      "Deep AC cleaning with chemical coil washing, duct cleaning, fast AC repair, and smart thermostat tuning to restore crisp cooling and lower summer DEWA bills.",
    heroWhatsappText:
      "Hello Homzcare, I would like to request a free AC maintenance or smart thermostat quotation for my villa in Dubai.",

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
    stripPillars: [
      "30 to 45 Min Emergency SLA",
      "Clean Containment Protocol",
      "14-Day Return Warranty",
    ],
    zones: [
      {
        id: "condenser-unit",
        title: "Rooftop Condenser Coil Wash and Compressor Health",
        summary:
          "Fine desert dust packs tightly into outdoor condenser fins, forcing compressors to draw heavy current and trip on peak 48°C afternoons.",
        detail:
          "We wash condenser coils cleanly with fin-safe pressure jets, check capacitor microfarads and contactor wear, and verify R410A or R32 operating pressures with digital gauges.",
      },
      {
        id: "smart-thermostats",
        title: "Multi-Zone Smart Thermostat Wiring & Schedules",
        summary:
          "Replace inaccurate manual dials with Nest, Ecobee, or Honeywell smart thermostats programmed around your family schedule and bedroom sleep temperatures.",
        detail:
          "Automated away setbacks stop empty guest rooms and daytime living areas from running full-blast cooling for ten hours a day, cutting monthly DEWA cooling load noticeably.",
        textLinks: [{ phrase: "smart thermostats", href: "/services/home-automation" }],
      },
      {
        id: "ac-electrical",
        title: "Isolators, Breakers and Energy Load Monitoring",
        summary:
          "Aging AC isolators and loose breaker terminals overheat under continuous summer compressor load, causing sudden breaker trips and scorched wiring.",
        detail:
          "Our DEWA-aligned technicians torque-check AC distribution boards, replace heat-fatigued contactors, and fit digital energy sub-meters when homeowners want real consumption tracking.",
      },
      {
        id: "duct-diffusers",
        title: "AC Duct Cleaning and Linear Diffuser Care",
        summary:
          "Condensation mixed with fine Dubai dust coats supply ducts and linear slot diffusers, leaving stale odors and restricting cold airflow into bedrooms.",
        detail:
          "We protect beds and flooring with polythene sheeting, clean plenum boxes, evaporator coils, and slot grilles thoroughly, and verify outlet Delta-T temperature before leaving.",
      },
    ],

    executionHeading: "Diagnosed properly before a single part is quoted.",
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
        q: "Do you handle urgent AC repair at night or on weekends?",
        a: "Yes. Our emergency HVAC technicians operate 24/7 across Dubai Springs, Jumeirah Golf Estates, JBR, Dubai Hills Estate, Al Barsha Villas, and Palm Jumeirah with typical arrival times of 30 to 45 minutes.",
      },
      {
        q: "Is refrigerant gas top-up included or quoted separately?",
        a: "We always check static and running pressures during diagnostics. If your system is low on R410A or R32 gas, we locate the leak first and give you a clear written price for leak repair and recharge before adding refrigerant.",
      },
    ],
    emailSubject: "Free AC & Energy Quotation Request - Homzcare Dubai",
  },

  "audio-video-solutions": {
    slug: "audio-video-solutions",
    guides: [
      "wifi-dead-zones-dubai-villas",
      "smart-home-upgrades-that-add-value",
    ],
    shortName: "Audio & Video Solutions",
    metaTitle: "Home Theatre & Cinema Dubai | Ceiling Speakers",
    metaDescription:
      "Home theatre and 4K Dolby Atmos cinema rooms, multi-room audio, flush ceiling speakers, garden speakers, and clean TV mounting for Dubai villas.",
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
      "Flush-mounted architectural ceiling speakers, multi-room music streaming, private 4K Dolby Atmos home theatre rooms, and weatherproof garden soundscapes wired cleanly with zero visible cables.",
    heroWhatsappText:
      "Hello Homzcare, I would like to request a free audio & video quotation for my villa in Dubai.",

    introHeading: "Rich multi-room sound with zero visible cables.",
    introParagraph:
      "Great villa audio should fill living areas, cinema rooms, and poolside patios without trailing wires or bulky boxes. Our AV engineers check ceiling void depth before making dust-controlled gypsum cutouts, isolate shielded audio cabling from AC power lines, and calibrate every room before handover.",
    introHighlights: [
      { lead: "Frameless paintable in-ceiling speakers with", strong: "independent or grouped multi-room streaming" },
      { lead: "Private 4K laser projection and", strong: "calibrated Dolby Atmos home cinema rooms" },
      { lead: "Flush OLED TV wall mounting with", strong: "recessed conduits and zero hanging cords" },
      { lead: "Weather-sealed IP66 outdoor speakers built for", strong: "Dubai villa gardens, pergolas, and poolsides" },
    ],
    introImage: "/generated/svc-audio-video.jpg",
    introImageAlt: "Flush-mounted OLED TV and concealed architectural audio inside a Dubai villa media room",

    explorerHeading: "Acoustic clarity built into",
    explorerHighlight: "your villa architecture",
    stripPillars: [
      "Zero Visible Cabling",
      "Room Acoustic Calibration",
      "IP66 Outdoor Rated",
    ],
    zones: [
      {
        id: "ceiling-speakers",
        title: "Frameless Architectural Ceiling Speakers",
        summary:
          "Flush-mounted speakers sit level inside gypsum false ceilings with magnetic micro-bezel grilles painted to match your ceiling finish.",
        detail:
          "Each room operates as an independent zone so family members can stream different playlists in the kitchen, lounge, and master suite, or group every zone together when hosting.",
      },
      {
        id: "av-rack",
        title: "Centralized Amplifiers and Clean Rack Consolidation",
        summary:
          "Move streaming amplifiers, Apple TV boxes, PlayStations, and HDMI matrix switchers out of living room consoles and into one ventilated equipment rack.",
        detail:
          "We separate shielded audio and HDMI conduits from high-voltage power cables to prevent 50Hz hum and ground loops, labeling every termination clearly for future service.",
      },
      {
        id: "home-cinema",
        title: "Home Theatre Rooms with 4K Projection and Dolby Atmos",
        summary:
          "Dedicated media rooms engineered with 4K laser projectors, ambient-light-rejecting screens, recessed surround speakers, and calibrated active subwoofers.",
        detail:
          "We measure room dimensions and seating sightlines first, tune speaker delays and crossover levels with calibration microphones, and tie lighting dimming into one cinema button.",
      },
      {
        id: "media-walls",
        title: "Flush OLED TV Mounting and Outdoor Soundscapes",
        summary:
          "Precision-leveled OLED wall mounts with recessed cable containment boxes hide every power cord and HDMI lead behind marble, timber, or gypsum feature walls.",
        detail:
          "For villa gardens and pergolas, we install IP66 weatherproof rock and satellite speakers with buried conduit built to withstand summer heat and irrigation spray.",
      },
    ],

    executionHeading: "Clean gypsum cutouts and zero visible cabling.",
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
    emailSubject: "Free Audio & Video Quotation Request - Homzcare Dubai",
  },

  "maintenance-support": {
    slug: "maintenance-support",
    guides: [
      "annual-home-maintenance-checklist-uae",
      "villa-water-tank-cleaning-guide-dubai",
      "dewa-electrical-safety-db-guide-dubai",
      "villa-painting-weatherproofing-guide-dubai",
      "what-to-look-for-hiring-handyman-dubai",
      "ac-maintenance-before-summer-dubai",
    ],
    shortName: "Maintenance & Support",
    metaTitle: "Villa Maintenance & AMC Dubai | 24/7 Support",
    metaDescription:
      "Licensed Dubai villa maintenance, Annual Maintenance Contracts (AMC), deep cleaning, water tank sanitization, electrical, plumbing, and 24/7 repairs.",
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
    stripPillars: [
      "Written Upfront Quotes",
      "24/7 Rapid Dispatch",
      "14-Day Workmanship Warranty",
    ],
    zones: [
      {
        id: "electrical-diagnostics",
        title: "Distribution Board Audits and DEWA-Aligned Repairs",
        summary:
          "Tripping ELCBs, flickering circuits, and warm wall sockets point to loose terminations or imbalanced phases inside your villa distribution board.",
        detail:
          "Our licensed electricians use calibrated multimeters and insulation testers to diagnose earth leakage faults accurately, balance heavy appliance loads, and fit genuine switchgear.",
      },
      {
        id: "emergency-dispatch",
        title: "Stocked Service Vans Across Six Villa Communities",
        summary:
          "Burst flexi-hoses, tripped main breakers, and failed AC capacitors rarely wait for Monday morning. Our mobile vans stay positioned near our core Dubai villa districts.",
        detail:
          "Each van carries common OEM replacement valves, pumps, capacitors, and breakers so urgent faults are fixed on the first visit rather than delayed for days.",
      },
      {
        id: "plumbing-pumps",
        title: "Booster Pumps, Heaters, Leaks & Tank Sanitization",
        summary:
          "Weak shower pressure, noisy rooftop booster pumps, and sediment inside domestic water tanks affect daily comfort and pipe longevity across Dubai villas.",
        detail:
          "We service pressure vessels, replace corroded water heater elements and safety valves, repair concealed leaks, and perform food-grade domestic water tank sanitization.",
      },
      {
        id: "preventative-amc",
        title: "Scheduled Quarterly Inspections and Handyman Punch Lists",
        summary:
          "Annual Maintenance Contracts replace surprise mid-summer breakdowns with scheduled quarterly visits covering AC units, electrical boards, plumbing valves, and ceiling hatches.",
        detail:
          "Each AMC also includes dedicated handyman hours for mounting shelves, tightening door closers, resealing wet areas, and keeping smart home or Wi-Fi hardware healthy.",
        textLinks: [{ phrase: "handyman hours", href: "/blog/what-to-look-for-hiring-handyman-dubai" }],
      },
    ],

    executionHeading: "Accountable technicians, clean floors, zero surprise bills.",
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
    emailSubject: "Free Villa Maintenance Quotation Request - Homzcare Dubai",
  },
};

export function getServicePageData(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES_DATA[slug];
}

export const ALL_SERVICE_SLUGS = Object.keys(SERVICE_PAGES_DATA);
