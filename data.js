// Structured research dataset derived from:
// 1) "Navigating the Rains: A Survival Guide for the Monsoon Season" (Research Paper)
// 2) "Navigating The Rains: A Survival Guide for the Monsoon Season" (Experiential Learning Project, Woxsen University)

window.MONSOON_DATA = {
  meta: {
    title: "Navigating the Rains",
    subtitle: "A Survival Guide for the Monsoon Season",
    institution: "School of Technology, Woxsen University",
    location: "Kamkole, Hyderabad – 502345",
    programme: "B.Tech, Odd Semester",
    submissionDate: "11-12-25",
    supervisor: {
      name: "Dr. Dharavat Nagaraju",
      role: "Asst. Professor, School of Technology"
    },
    team: [
      { name: "Gundala Vihan", id: "25WU0101043" },
      { name: "Neeluri Om Prakash", id: "25WU0101089" },
      { name: "Sakhunala Sahaja", id: "25WU0102237" }
    ],
    keywords: [
      "Monsoon",
      "Flood Management",
      "Disaster Preparedness",
      "Climate Resilience",
      "Public Health",
      "Urban Planning",
      "Early Warning Systems"
    ]
  },

  severityChart: [
    {
      id: "flooding",
      label: "Flooding",
      score: 90,
      color: "#e69f00",
      evidence: "Repeated waterlogging in coastal/deltaic and low-lying zones; river, canal, and drain overflow.",
      impact: "Loss of life, displacement, kutcha/semi-pucca home damage, transport disruption."
    },
    {
      id: "crop-damage",
      label: "Crop Damage",
      score: 85,
      color: "#d97706",
      evidence: "Standing crops (paddy, pulses) submerged in Montha; soil erosion and delayed sowing in Ditwah.",
      impact: "Post-harvest spoilage from persistent moisture and severe seasonal livelihood losses."
    },
    {
      id: "power-cuts",
      label: "Power Cuts",
      score: 75,
      color: "#f59e0b",
      evidence: "District reports across East Godavari, Krishna, Prakasam, Guntur, and Nellore record 24–72 hr outages.",
      impact: "Communication blackouts, mobility hazards, and loss of domestic lighting and cold storage."
    },
    {
      id: "water-contamination",
      label: "Water Contamination",
      score: 70,
      color: "#0ea5a4",
      evidence: "Stagnant floodwaters and damaged sanitation systems in Montha and interior settlements.",
      impact: "Surges in cholera, typhoid, acute gastroenteritis, diarrhea, and skin infections."
    },
    {
      id: "injuries",
      label: "Injuries",
      score: 60,
      color: "#0284c7",
      evidence: "Field reports of cuts, falls, collapsed earthen embankments, and poor visibility on flooded roads.",
      impact: "Urgent need for immediate household first-aid before medical teams can reach isolated areas."
    }
  ],

  atmosphericModes: {
    summer: {
      name: "Summer Monsoon (Onset)",
      windDirection: "Ocean → Land (Onshore Moist Flow)",
      landTemp: "High (Land heats faster than ocean)",
      pressure: "Low-pressure zone over continent",
      itcz: "ITCZ shifts northward over the subcontinent",
      outcome: "Moisture-laden winds from the ocean flow inland; orographic lift along mountain ranges triggers intense seasonal precipitation.",
      ensoNote: "La Niña phases often enhance convective rainfall intensity, while El Niño can suppress or irregularly redistribute seasonal totals, increasing prediction uncertainty."
    },
    winter: {
      name: "Winter Reversal (Retreat)",
      windDirection: "Land → Ocean (Offshore Dry Flow)",
      landTemp: "Cooler landmass relative to ocean",
      pressure: "Higher pressure over continental interior",
      itcz: "ITCZ shifts southward toward the equator",
      outcome: "Thermal gradient reverses, driving dry continental air seaward and establishing predominantly dry conditions across most inland regions.",
      ensoNote: "Warming sea surface temperatures linked to climate change amplify extreme short-duration downpours and post-monsoon cyclonic disturbances."
    }
  },

  vulnerabilities: {
    geographic: {
      title: "Geographic Vulnerability",
      summary: "Topography and drainage geometry dictate how rapidly rainfall turns into disaster.",
      points: [
        "Low-lying coastal and deltaic zones face prolonged flood retention and tidal/drainage backflow.",
        "River basins and encroached floodplains lose natural absorption and runoff capacity.",
        "Hill and mountain slopes suffer soil saturation, triggering sudden landslides that sever transport corridors.",
        "High-density urban centers experience compounded flash flooding from impervious surfaces."
      ]
    },
    socioeconomic: {
      title: "Socioeconomic Vulnerability",
      summary: "Low-income households absorb disproportionate physical and livelihood shocks.",
      points: [
        "Inadequate kutcha and semi-pucca housing cannot resist sustained water ingress or embankment breaches.",
        "Limited healthcare access delays treatment for acute gastroenteritis, vector-borne fevers, and injuries.",
        "Poor sanitation and choked local drainage accelerate contamination during stagnant water periods.",
        "Lack of crop/property insurance and social safety nets turns a single storm into multi-season poverty."
      ]
    },
    institutional: {
      title: "Institutional Vulnerability",
      summary: "Governance, maintenance, and last-mile communication gaps amplify preventable losses.",
      points: [
        "Insufficient maintenance of minor irrigation tanks, earthen embankments, and stormwater channels.",
        "Lack of localized, village-level risk mapping for targeted evacuation and relief staging.",
        "Delayed response mechanisms and insufficient coordination across disaster, health, and utility agencies.",
        "Limited last-mile reach of early warnings before access roads submerge."
      ]
    }
  },

  districts: [
    {
      name: "East Godavari",
      zone: "Coastal & Deltaic",
      outageRange: "24–72 hrs",
      keyRisks: ["Deltaic waterlogging", "Paddy & pulse submergence", "Power pole & feeder damage"],
      summary: "Low-lying deltaic terrain slows runoff once rivers and irrigation canals swell, amplifying agricultural and residential inundation."
    },
    {
      name: "Krishna",
      zone: "Coastal & Deltaic",
      outageRange: "24–72 hrs",
      keyRisks: ["Canal overflow", "Post-harvest moisture spoilage", "Waterborne disease risk"],
      summary: "Persistent moisture and delayed drying damage harvested grain while stagnant floodwaters strain rural sanitation."
    },
    {
      name: "Prakasam",
      zone: "Coastal & Transition",
      outageRange: "24–72 hrs",
      keyRisks: ["Rural road disruption", "Kutcha housing ingress", "Drainage bottlenecks"],
      summary: "Mixed coastal and interior drainage systems experience rapid localized accumulation during intense cyclone rain bands."
    },
    {
      name: "Guntur",
      zone: "Deltaic & Interior",
      outageRange: "24–72 hrs",
      keyRisks: ["Urban/semi-urban waterlogging", "Crop submergence", "Feeder line outages"],
      summary: "High agricultural dependency combined with dense settlements creates simultaneous livelihood and utility disruption."
    },
    {
      name: "Nellore",
      zone: "Southern Coastal & Tank Belt",
      outageRange: "24–72 hrs",
      keyRisks: ["Minor irrigation tank stress", "Village isolation", "Vector-borne outbreaks"],
      summary: "Intense cyclone spells test earthen embankments and rural access roads, delaying post-storm relief delivery."
    }
  ],

  caseStudies: {
    montha: {
      name: "Cyclone Montha (2025)",
      region: "Coastal & Deltaic Andhra Pradesh",
      badge: "Coastal Exposure",
      trigger: "Prolonged heavy rainfall over a short duration across flat, saturated deltaic terrain.",
      hydrology: "Overflow of rivers, canals, and drainage channels; severely reduced natural runoff capacity.",
      infrastructure: "Extensive damage to rural road networks, irrigation channels, power supply systems, and kutcha/semi-pucca houses.",
      livelihoods: "Standing crops (paddy and pulses) submerged for extended periods, devastating seasonal yields.",
      health: "Stagnant floodwaters fueled spikes in acute gastroenteritis, skin infections, and vector-borne illnesses amid clean-water shortages.",
      takeaway: "Prioritize floodplain zoning, canal desilting, elevated rural power/road corridors, and village-level early flood warnings."
    },
    ditwah: {
      name: "Cyclone Ditwah / Ditwa (2025)",
      region: "Interior Andhra Pradesh",
      badge: "Interior Terrain",
      trigger: "Intense localized rainfall overwhelming inadequate stormwater channels and neglected natural drainage paths.",
      hydrology: "Sudden surface runoff accumulation; collapse of earthen embankments and damage to minor irrigation tanks.",
      infrastructure: "Uncontrolled water flow into settlements; submerged access roads caused temporary village isolation; schools/community centers converted into shelters.",
      livelihoods: "Rain-fed agriculture hit by crop damage, soil erosion, and delayed sowing cycles affecting food security.",
      health: "Prolonged dampness in poorly ventilated homes increased respiratory illnesses, especially among children and the elderly.",
      takeaway: "Integrate traditional tank/water management with modern engineering, localized risk mapping, and pre-positioned shelter supplies."
    },
    comparative: [
      {
        dimension: "Primary Flood Mechanism",
        montha: "Slow-draining river, canal, and coastal deltaic inundation over flat saturated ground.",
        ditwah: "Sudden surface runoff, earthen embankment failure, and minor irrigation tank breaches."
      },
      {
        dimension: "Dominant Operational Bottleneck",
        montha: "Extended flood duration submerging homes and standing paddy/pulse crops.",
        ditwah: "Road submergence causing village isolation and delayed emergency relief."
      },
      {
        dimension: "Primary Public Health Pattern",
        montha: "Waterborne acute gastroenteritis, skin infections, and stagnant-water vectors.",
        ditwah: "Respiratory illnesses from prolonged damp indoor living (children & elderly) plus shelter strain."
      },
      {
        dimension: "Shared Systemic Gaps",
        montha: "Inadequate drainage infrastructure, 24–72 hr power failures, and limited village-level early warning reach.",
        ditwah: "Inadequate drainage infrastructure, 24–72 hr power failures, and limited village-level early warning reach."
      }
    ]
  },

  evidenceMatrix: [
    {
      problem: "Frequent injuries & infections",
      evidence: "Field reports of cuts, falls, and contaminated floodwater exposure",
      response: "First-aid kit, spirit swabs, bandages",
      category: "first-aid"
    },
    {
      problem: "Waterlogging & loss of belongings",
      evidence: "District flooding data across coastal & deltaic zones",
      response: "Waterproof cover, sealed pouches for documents & valuables",
      category: "waterproofing"
    },
    {
      problem: "Power cuts",
      evidence: "24–72 hr outages reported across 5 AP districts",
      response: "Dry foods, compact essentials, emergency lighting",
      category: "power-food"
    },
    {
      problem: "Mobility issues",
      evidence: "Roads flooded, poor visibility during intense rainfall",
      response: "Umbrella, waterproof protection & high-visibility gear",
      category: "mobility"
    },
    {
      problem: "Hygiene challenges",
      evidence: "Limited access to clean sanitary supplies during isolation",
      response: "Sanitary pads, wet wipes, clean water provisions",
      category: "hygiene"
    }
  ],

  survivalKitItems: [
    { id: "first-aid", name: "Compact First-Aid Kit (bandages, gauze)", category: "first-aid", problem: "Injuries & infections", priority: "Essential", costNote: "Low-cost", detail: "Immediate wound care for cuts and falls before medical help arrives." },
    { id: "spirit-swabs", name: "Antiseptic Spirit Swabs & Ointment", category: "first-aid", problem: "Injuries & infections", priority: "Essential", costNote: "Low-cost", detail: "Prevents secondary skin infections from contaminated rainwater." },
    { id: "waterproof-pouch", name: "Sealed Waterproof Document Pouches", category: "waterproofing", problem: "Waterlogging & loss", priority: "Essential", costNote: "Low-cost", detail: "Protects IDs, land records, medical prescriptions, and phone." },
    { id: "waterproof-cover", name: "Heavy-Duty Waterproof Bag Cover", category: "waterproofing", problem: "Waterlogging & loss", priority: "Essential", costNote: "Low-cost", detail: "Keeps the entire portable kit dry during wading or roof leaks." },
    { id: "dry-foods", name: "Ready-to-Eat Dry Foods (72-hr buffer)", category: "power-food", problem: "Power cuts (24–72 hr)", priority: "Essential", costNote: "Low-cost", detail: "High-energy, moisture-sealed rations requiring no cooking gas or electricity." },
    { id: "lighting", name: "Compact Emergency Torch & Spare Cells", category: "power-food", problem: "Power cuts (24–72 hr)", priority: "Essential", costNote: "Low-cost", detail: "Safe indoor navigation during 24–72 hr feeder outages without open-flame fire risk." },
    { id: "clean-water", name: "Sealed Drinking Water & ORS / Purification Tabs", category: "hygiene", problem: "Water contamination", priority: "Essential", costNote: "Low-cost", detail: "Prevents cholera, typhoid, and acute gastroenteritis when supply lines contaminate." },
    { id: "umbrella", name: "Wind-Resistant Umbrella / Rain Poncho", category: "mobility", problem: "Mobility & visibility", priority: "Essential", costNote: "Low-cost", detail: "Enables safer essential movement during heavy downpours and poor visibility." },
    { id: "sanitary-pads", name: "Sanitary Pads (Sealed Pack)", category: "hygiene", problem: "Hygiene challenges", priority: "Essential", costNote: "Low-cost", detail: "Addresses critical menstrual hygiene shortages when village roads are cut off." },
    { id: "wet-wipes", name: "Antiseptic Wet Wipes & Hand Sanitizer", category: "hygiene", problem: "Hygiene challenges", priority: "Essential", costNote: "Low-cost", detail: "Maintains basic hygiene when clean washing water is unavailable." },
    { id: "whistle", name: "Emergency Whistle & Local Helpline Card", category: "mobility", problem: "Isolation & rescue", priority: "Recommended", costNote: "Minimal", detail: "Low-tech acoustic signaling if mobile towers fail during 24–72 hr blackouts." }
  ],

  evaluationCriteria: [
    { metric: "Portability", score: "95%", detail: "Lightweight layout engineered to fit into a single small waterproof pouch for rapid grab-and-go evacuation." },
    { metric: "Relevance", score: "92%", detail: "Every item maps directly to monsoon threats (waterlogging, contamination, 24–72h outages, mobility) rather than generic earthquake kits." },
    { metric: "Accessibility", score: "90%", detail: "All core components are locally purchasable and low-cost for rural and low-income households." },
    { metric: "Utility", score: "88%", detail: "Delivers immediate field utility for injuries, document protection, hygiene continuity, and short-term nutrition." }
  ],

  fivePillars: [
    {
      id: "early-warning",
      title: "1. Early Warning & Forecasting",
      icon: "radar",
      summary: "Translating satellite, Doppler radar, and numerical weather prediction into last-mile village action.",
      actions: [
        "Track official IMD bulletins, district flood advisories, and color-coded rainfall alerts.",
        "Establish redundant alert channels: SMS/mobile alerts, battery/FM radio broadcasts, and village-level announcements.",
        "Map local low-lying zones and tank embankments ahead of cyclone onset."
      ]
    },
    {
      id: "household",
      title: "2. Household Preparedness",
      icon: "home",
      summary: "Practical low-cost measures that protect family safety, utilities, and vital records inside the home.",
      actions: [
        "Maintain the Monsoon Survival Kit (food, safe water, medicines, torch, hygiene) in an elevated, reachable spot.",
        "Store critical identity, academic, and property documents inside sealed waterproof pouches.",
        "Elevate electrical appliances and inspect roof/wall weak points against water ingress before peak rains."
      ]
    },
    {
      id: "community",
      title: "3. Community-Based Readiness",
      icon: "users",
      summary: "Collective training and pre-mapped shelters prevent panic when access roads submerge.",
      actions: [
        "Run seasonal disaster awareness programs and neighborhood evacuation drills.",
        "Pre-identify safe shelters (elevated schools and community centers) with stock of dry rations and sanitation supplies.",
        "Train community volunteers in basic first aid, safe water handling, and rescue coordination."
      ]
    },
    {
      id: "infrastructure",
      title: "4. Urban Planning & Resilience",
      icon: "building",
      summary: "Long-term structural and nature-based engineering to restore runoff capacity.",
      actions: [
        "Desilt stormwater drains, irrigation canals, and natural drainage channels prior to monsoon onset.",
        "Adopt flood-resistant building designs and enforce strict land-use rules against floodplain encroachment.",
        "Integrate green infrastructure: rain gardens, permeable pavements, and rejuvenated traditional water tanks."
      ]
    },
    {
      id: "health",
      title: "5. Health & Sanitation",
      icon: "heart",
      summary: "Breaking post-flood disease transmission cycles before outbreaks escalate.",
      actions: [
        "Ensure safe drinking water via boiling, chlorination, or sealed reserves to stop cholera, typhoid, and gastroenteritis.",
        "Maintain regular waste disposal and eliminate stagnant water breeding grounds for dengue, malaria, and chikungunya vectors.",
        "Deploy mobile health units during peak monsoon periods and monitor children/elderly for dampness-linked respiratory infections."
      ]
    }
  ],

  triageScenarios: {
    power: {
      title: "24–72 Hour Power Outage",
      badge: "Utility Disruption",
      steps: [
        "Switch to your sealed emergency torch/LED lantern; avoid candles near damp bedding or curtains.",
        "Use ready-to-eat dry foods first and keep refrigerator doors shut to preserve perishable items.",
        "Keep phones on battery-saver mode and rely on FM radio or local community briefings for IMD updates.",
        "Unplug elevated appliances to protect against voltage surges when feeder lines are restored."
      ]
    },
    waterlogging: {
      title: "Rising Waterlogging / Home Ingress",
      badge: "Flood Alert",
      steps: [
        "Move sealed document pouches, medicines, and dry rations to the highest dry shelf immediately.",
        "Turn off main electrical breakers if water approaches floor sockets or submerged walls.",
        "Do not wade through fast-moving water or near downed electric poles and open drains.",
        "If living in a kutcha or semi-pucca structure near overflowing canals/tanks, evacuate early to the designated shelter."
      ]
    },
    isolation: {
      title: "Road Submergence / Village Isolation",
      badge: "Interior Terrain Risk",
      steps: [
        "Conserve safe drinking water and ration 72-hour dry food supplies for children and elderly first.",
        "Use waterproof protection and stick/pole checks if essential movement is unavoidable; avoid damaged earthen embankments.",
        "Use emergency whistle and visible markers to signal rescue or mobile health teams.",
        "Coordinate with neighbors to check on vulnerable households and share shelter resources."
      ]
    },
    health: {
      title: "Water Contamination or Injury",
      badge: "Public Health Protocol",
      steps: [
        "Clean any floodwater cut immediately with safe water and antiseptic spirit swabs, then cover with sterile bandages.",
        "Boil or treat drinking water; use ORS promptly if acute gastroenteritis or diarrhea symptoms appear.",
        "Keep sleeping areas as dry and ventilated as possible to reduce respiratory infection risks.",
        "Drain standing water in containers around the home to prevent dengue and malaria mosquito breeding."
      ]
    }
  }
};
