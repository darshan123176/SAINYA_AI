import { Equipment, DocumentRecord, QuizQuestion, Quiz, DashboardStats, QuizHistoryRecord } from "../types";

// Fallback Equipment Profiles
export const FALLBACK_EQUIPMENT: Equipment[] = [
  {
    id: "army-arjun",
    name: "Arjun Main Battle Tank (MBT)",
    service: "Army",
    category: "Armoured Vehicle",
    description: "A state-of-the-art third-generation main battle tank developed by India's Defence Research and Development Organisation (DRDO). Designed to provide high fire-power, superior mobility, and excellent protection on modern battlefields.",
    specifications: [
      { label: "Weight", value: "58.5 tonnes" },
      { label: "Max Speed", value: "70 km/h (road), 40 km/h (cross-country)" },
      { label: "Crew Capacity", value: "4 (Commander, Gunner, Loader, Driver)" },
      { label: "Primary Weapon", value: "120mm rifled gun firing FSAPDS, HESH ammo" },
      { label: "Engine", value: "MTU 1400 hp turbocharged diesel engine" },
      { label: "Protection", value: "Kanchan modular composite armor" }
    ],
    origin: "India",
    image_url: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "army-pinaka",
    name: "Pinaka Multi-Barrel Rocket Launcher",
    service: "Army",
    category: "Artillery System",
    description: "A mobile multi-barrel rocket launch system produced in India and developed by DRDO. Capable of firing a salvo of 12 HE rockets in 44 seconds, saturating an area of 500m x 500m.",
    specifications: [
      { label: "Operational Range", value: "40 km (Mark-I), 75 km (Guided/Mark-II)" },
      { label: "Salvo Rate", value: "12 rockets in 44 seconds" },
      { label: "Launcher Vehicle", value: "Tatra 8x8 heavy-duty truck" },
      { label: "Rocket Calibre", value: "214 mm" },
      { label: "Targeting System", value: "Autonomous launcher control with GPS/NavIC" }
    ],
    origin: "India",
    image_url: "https://images.unsplash.com/photo-1547483238-f400e65ccd56?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "army-prachand",
    name: "HAL Prachand Light Combat Helicopter (LCH)",
    service: "Army",
    category: "Aviation",
    description: "A multi-role combat helicopter developed by Hindustan Aeronautics Limited (HAL) designed specifically for high-altitude warfare in regions like Siachen and Ladakh.",
    specifications: [
      { label: "Maximum Speed", value: "268 km/h" },
      { label: "Service Ceiling", value: "6.5 km (21,300 ft)" },
      { label: "Combat Range", value: "550 km" },
      { label: "Main Weaponry", value: "20mm M621 cannon, 70mm rockets, Mistral air-to-air missiles" },
      { label: "Engines", value: "2 × HAL/Safran Shakti-1H1 turboshafts" }
    ],
    origin: "India",
    image_url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "navy-vikrant",
    name: "INS Vikrant Aircraft Carrier",
    service: "Navy",
    category: "Warship",
    description: "India's first domestically designed and built aircraft carrier, constructed by Cochin Shipyard Limited. It symbolizes India's capability to design, build, and operate advanced aircraft carriers.",
    specifications: [
      { label: "Displacement", value: "45,000 tonnes" },
      { label: "Length", value: "262 meters (860 ft)" },
      { label: "Max Speed", value: "28 knots (52 km/h)" },
      { label: "Complement", value: "1,700 crew members" },
      { label: "Aircraft Carried", value: "Up to 30 aircraft (MiG-29K, MH-60R, Kamov-31)" },
      { label: "Propulsion", value: "4 × General Electric LM2500 gas turbines" }
    ],
    origin: "India",
    image_url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "navy-arihant",
    name: "INS Arihant Submarine",
    service: "Navy",
    category: "Submarine",
    description: "The lead ship of India's Arihant class of nuclear-powered ballistic missile submarines (SSBN). It is the anchor of India's nuclear triad, providing a credible second-strike capability.",
    specifications: [
      { label: "Displacement", value: "6,000 tonnes" },
      { label: "Propulsion", value: "83 MW pressurized water reactor fueled by enriched uranium" },
      { label: "Max Speed", value: "24 knots submerged, 12 knots surfaced" },
      { label: "Primary Armament", value: "12 × K-15 Sagarika SLBMs or 4 × K-4 SLBMs" },
      { label: "Submersion Period", value: "Limited only by food storage and crew endurance" }
    ],
    origin: "India",
    image_url: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "navy-kolkata",
    name: "INS Kolkata Destroyer",
    service: "Navy",
    category: "Warship",
    description: "The lead ship of the Kolkata-class stealth guided-missile destroyers. It is one of the most powerful surface combatants built in India, with advanced air defence, anti-submarine, and anti-surface capabilities.",
    specifications: [
      { label: "Displacement", value: "7,400 tonnes" },
      { label: "Length", value: "163 meters (535 ft)" },
      { label: "Max Speed", value: "30+ knots (56 km/h)" },
      { label: "Missiles", value: "16-cell BrahMos supersonic cruise missiles, 32 Barak 8 SAMs" },
      { label: "Radar", value: "EL/M-2248 MF-STAR multi-function active phased array radar" }
    ],
    origin: "India",
    image_url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "iaf-rafale",
    name: "Dassault Rafale",
    service: "Air Force",
    category: "Fighter Aircraft",
    description: "An advanced twin-engine, canard delta wing, multirole 4.5 generation fighter aircraft equipped with cutting-edge radar systems, electronic warfare suites, and long-range missiles.",
    specifications: [
      { label: "Maximum Speed", value: "Mach 1.8 (2,222 km/h)" },
      { label: "Combat Range", value: "1,850 km (Combat radius)" },
      { label: "Service Ceiling", value: "15,817 m (51,894 ft)" },
      { label: "Key Weapons", value: "Meteor BVRAAM, SCALP cruise missile, MICA missiles, HAMMER precision bombs" },
      { label: "Radar Type", value: "RBE2 Active Electronically Scanned Array (AESA) radar" }
    ],
    origin: "France",
    image_url: "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "iaf-su30",
    name: "Sukhoi Su-30MKI",
    service: "Air Force",
    category: "Fighter Aircraft",
    description: "A heavy, all-weather, long-range air superiority fighter built under license by HAL. It forms the backbone of the IAF's fighter fleet, modified to carry the supersonic BrahMos-A missile.",
    specifications: [
      { label: "Maximum Speed", value: "Mach 2.0 (2,120 km/h)" },
      { label: "Combat Range", value: "3,000 km (extendable via mid-air refueling)" },
      { label: "Powerplant", value: "2 × AL-31FP thrust-vectoring turbofans" },
      { label: "Armament Payload", value: "Up to 8,130 kg (Guns, Rockets, Air-to-air & Air-to-surface missiles)" },
      { label: "BrahMos Support", value: "Specialized hardpoint for 2.5-tonne BrahMos-A" }
    ],
    origin: "Russia / India",
    image_url: "https://images.unsplash.com/photo-1483825366482-1265f6ea9bc9?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "iaf-tejas",
    name: "HAL Tejas Light Combat Aircraft (LCA)",
    service: "Air Force",
    category: "Fighter Aircraft",
    description: "An Indian single-engine, delta wing, light multirole fighter designed by the Aeronautical Development Agency (ADA) and manufactured by HAL. It is the smallest and lightest contemporary supersonic combat aircraft.",
    specifications: [
      { label: "Maximum Speed", value: "Mach 1.6" },
      { label: "Service Ceiling", value: "15,200 m (50,000 ft)" },
      { label: "Empty Weight", value: "6,560 kg" },
      { label: "Engine", value: "General Electric F404-GE-IN20 turbofan" },
      { label: "Glass Cockpit", value: "Equipped with custom Indian Head-up Display and multi-function screens" }
    ],
    origin: "India",
    image_url: "https://images.unsplash.com/photo-1518364538800-6bcb3f25da49?auto=format&fit=crop&q=80&w=600"
  }
];

// Fallback Document (Syllabus/GK Study Materials)
export interface FullDocumentItem extends DocumentRecord {
  content: string;
}

export const FALLBACK_DOCUMENTS: FullDocumentItem[] = [
  {
    id: "doc-gk-masterclass",
    name: "UPSC_NDA_CDS_Defence_GK_Masterclass.pdf",
    wordCount: 1072,
    uploadedAt: "2026-07-09T08:42:27.930Z",
    content: `SAINYA AI ACADEMY - DEFENCE GK MASTERCLASS FOR UPSC NDA & CDS EXAMS
======================================================================
Category: Defence General Knowledge & Command structures
Educational Focus: UPSC Syllabus (NDA/CDS Core Concepts)

CHAPTER 1: COMMAND STRUCTURES OF THE INDIAN ARMED FORCES
-------------------------------------------------------
The Indian Armed Forces are organized into regional operational commands to manage territorial integrity across diverse geographical axes. Command-matching is a 100% recurring topic in UPSC papers.

A. INDIAN ARMY COMMANDS
- Northern Command: Headquarters at Udhampur, Jammu & Kashmir. Responsible for the critical LOC and borders along Ladakh and J&K.
- Western Command: Headquarters at Chandimandir, Haryana. Handles borders with Pakistan along Punjab and Himachal Pradesh.
- Southwestern Command: Headquarters at Jaipur, Rajasthan. Manages operations in desert sectors of Rajasthan and parts of Punjab.
- Southern Command: Headquarters at Pune, Maharashtra. Manages peninsular India, Gujarat deserts, and parts of Central India.
- Central Command: Headquarters at Lucknow, Uttar Pradesh. Handles borders along Uttarakhand and Nepal/Tibet zones.
- Eastern Command: Headquarters at Fort William, Kolkata, West Bengal. Responsible for borders along LAC, Sikkim, Arunachal Pradesh, and Northeastern states.
- Army Training Command (ARTRAC): Headquarters at Shimla, Himachal Pradesh. Coordinates doctrinal guidelines, training curricula, and strategic education.

B. INDIAN NAVY COMMANDS
- Western Naval Command: Headquarters at Mumbai, Maharashtra. Responsible for Arabian Sea security and Western maritime boundaries.
- Eastern Naval Command: Headquarters at Visakhapatnam, Andhra Pradesh. Manages security in the Bay of Bengal and eastern littoral zones.
- Southern Naval Command: Headquarters at Kochi, Kerala. Acts primarily as the training command of the Indian Navy.
- NOTE: The Andaman & Nicobar Command (ANC) is India's only Tri-Service Theatre Command, based in Port Blair. It is not exclusively a Navy command, but operates jointly under a rotating commander.

C. INDIAN AIR FORCE (IAF) COMMANDS
- Western Air Command: Headquarters at New Delhi. Largest and most critical air command.
- Southwestern Air Command: Headquarters at Gandhinagar, Gujarat. Manages southwestern airspace.
- Southern Air Command: Headquarters at Thiruvananthapuram, Kerala. Safeguards southern airspace and Indian Ocean maritime aviation tasks.
- Central Air Command: Headquarters at Prayagraj (Allahabad), Uttar Pradesh. Manages air defence over central heartland.
- Eastern Air Command: Headquarters at Shillong, Meghalaya. Responsible for air operations in northeastern sectors bordering China, Bhutan, and Myanmar.
- Maintenance Command: Headquarters at Nagpur, Maharashtra. Responsible for the lifecycle, overhaul, and updates of capital air platforms.
- Training Command: Headquarters at Bengaluru, Karnataka. Directs recruitment and foundational aviation/officer training programs.

EXAM HACK: Chandimandir (Western Army), Jaipur (Southwestern Army), Gandhinagar (Southwestern Air), and Shillong (Eastern Air) are frequently tested as confusion targets in matching exercises.


CHAPTER 2: EQUIVALENT RANK STRUCTURES ACROSS SERVICES
-----------------------------------------------------
UPSC papers frequently ask candidates to identify equivalent ranks between the Army, Navy, and Air Force. Ranks are categorised into Commissioned Officers, Junior Commissioned Officers (JCOs), and Other Ranks.

A. COMMISSIONED OFFICER EQUIVALENT TABLE (Descending Order)
Level 10: Field Marshal (Army - Honorary) | Admiral of the Fleet (Navy - Honorary) | Marshal of the IAF (Air Force - Honorary)
Level 9: General | Admiral | Air Chief Marshal
Level 8: Lieutenant General | Vice Admiral | Air Marshal
Level 7: Major General | Rear Admiral | Air Vice Marshal
Level 6: Brigadier | Commodore | Air Commodore
Level 5: Colonel | Captain | Group Captain
Level 4: Lieutenant Colonel | Commander | Wing Commander
Level 3: Major | Lieutenant Commander | Squadron Leader
Level 2: Captain | Lieutenant | Flight Lieutenant
Level 1: Lieutenant | Sub-Lieutenant | Flying Officer

EXAM TAKEAWAY:
- A "Group Captain" in the IAF is equivalent to a "Colonel" in the Army and a "Captain" in the Navy.
- A "Wing Commander" in the IAF is equivalent to a "Lieutenant Colonel" in the Army and a "Commander" in the Navy.
- A "Lieutenant" in the Navy is equivalent to a "Captain" in the Army and a "Flight Lieutenant" in the IAF. (A highly tricky equivalent that candidates fail).


CHAPTER 3: JOINT MILITARY EXERCISES & BILATERAL DRILLS
------------------------------------------------------
Joint military exercises enhance inter-operability, tactical coordination, and military diplomacy. Below is the recurring checklist of India's bilateral joint drills:

1. ARMY EXERCISES:
- Yudh Abhyas: India and United States
- Vajra Prahar: India and United States (Special Forces)
- Hand-in-Hand: India and China
- Sampriti: India and Bangladesh
- Mitra Shakti: India and Sri Lanka (Do not confuse with "Harimau Shakti" - India & Malaysia)
- Surya Kiran: India and Nepal
- Nomadic Elephant: India and Mongolia
- Garuda Shakti: India and Indonesia
- Kurukshetra: India and Singapore
- Shakti: India and France

2. NAVAL EXERCISES:
- Malabar: India, United States, Japan, and Australia (Quad Multi-lateral)
- Varuna: India and France
- Konkan: India and United Kingdom
- Indra Navy: India and Russia
- SLINEX: India and Sri Lanka
- SIMBEX: India and Singapore

3. AIR FORCE EXERCISES:
- Garuda: India and France (Do not confuse with "Garuda Shakti" army drill)
- Eastern Bridge: India and Oman
- Indradhanush: India and United Kingdom
- Desert Eagle: India and UAE
- Cope India: India and United States


CHAPTER 4: MILITARY GALLANTRY AWARDS & HONORS
----------------------------------------------
Gallantry awards are divided into two categories: wartime gallantry awards and peacetime gallantry awards.

A. WARTIME GALLANTRY AWARDS (In order of precedence):
1. Param Vir Chakra (PVC): India's highest wartime military decoration, awarded for self-sacrifice or conspicuous bravery in the presence of the enemy. Major Somnath Sharma was the first recipient (1947). Captain Vikram Batra was awarded posthumously in the 1999 Kargil War.
2. Maha Vir Chakra (MVC): Second highest wartime gallantry award, for acts of gallantry in the presence of the enemy.
3. Vir Chakra (VrC): Third highest wartime decoration. Awarded to pilots like Wing Commander Abhinandan Varthaman (2019).

B. PEACETIME GALLANTRY AWARDS (For bravery, courageous action or self-sacrifice away from the battlefield):
1. Ashok Chakra: Highest peacetime gallantry award, equivalent to the Param Vir Chakra.
2. Kirti Chakra: Second highest peacetime award, equivalent to the Maha Vir Chakra.
3. Shaurya Chakra: Third highest peacetime award, equivalent to the Vir Chakra.

SUMMARY STUDY QUESTIONS FOR REVISION:
1. Which command of the Indian Army is located at Lucknow? (Central Command)
2. Identify the equivalent rank of an Army Colonel in the Indian Navy and Air Force. (Navy Captain, IAF Group Captain)
3. "Surya Kiran" is a joint military training exercise conducted between which two countries? (India and Nepal)
4. What is the peacetime equivalent of the Param Vir Chakra? (Ashok Chakra)
5. Identify the headquarters of the Indian Navy's Southern Command. (Kochi, Kerala)`
  }
];

// Fallback Quiz Question Bank
export const FALLBACK_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    questionText: "Which is the highest gallantry award in India during peacetime?",
    options: ["Param Vir Chakra", "Ashoka Chakra", "Kirti Chakra", "Shaurya Chakra"],
    correctOptionIndex: 1,
    explanation: "The Ashoka Chakra is India's highest peacetime military decoration awarded for valor, courageous action or self-sacrifice away from the battlefield. Param Vir Chakra is the highest wartime award."
  },
  {
    questionText: "Where is the Indian National Defence Academy (NDA) located?",
    options: ["Dehradun", "Khadakwasla, Pune", "Chennai", "Ezhimala"],
    correctOptionIndex: 1,
    explanation: "The National Defence Academy (NDA) is located in Khadakwasla, near Pune, Maharashtra. It is the joint services academy of the Indian Armed Forces."
  },
  {
    questionText: "What is the primary role of INS Arihant in India's naval defence strategy?",
    options: ["Aircraft Carrier", "Nuclear Ballistic Missile Submarine (SSBN)", "Stealth Guided Missile Destroyer", "Anti-submarine Corvette"],
    correctOptionIndex: 1,
    explanation: "INS Arihant is India's lead nuclear-powered ballistic missile submarine (SSBN) which completes India's nuclear triad, assuring second-strike capability."
  },
  {
    questionText: "Which combat aircraft is India's indigenous Light Combat Aircraft?",
    options: ["Sukhoi Su-30MKI", "Rafale", "HAL Tejas", "MiG-29"],
    correctOptionIndex: 2,
    explanation: "HAL Tejas is a single-engine, delta wing, multirole light fighter designed by the ADA and manufactured by Hindustan Aeronautics Limited (HAL)."
  },
  {
    questionText: "The Indian Air Force was officially established in which year?",
    options: ["1932", "1947", "1950", "1962"],
    correctOptionIndex: 0,
    explanation: "The Indian Air Force was officially established on 8 October 1932 as an auxiliary air force of the British Empire."
  },
  {
    questionText: "Which legendary tank battle of the 1965 Indo-Pak War is known as the 'Patton Graveyard'?",
    options: ["Battle of Tololing", "Battle of Longewala", "Battle of Asal Uttar", "Battle of Basantar"],
    correctOptionIndex: 2,
    explanation: "In the Battle of Asal Uttar (1965), Indian Centurion and Sherman tanks destroyed over 97 Pakistani Patton tanks, making the sector a 'Patton graveyard' and turning the tide of the war."
  },
  {
    questionText: "What was the operational codename for the Indian Air Force during the 1999 Kargil War?",
    options: ["Operation Vijay", "Operation Safed Sagar", "Operation Talwar", "Operation Gibraltar"],
    correctOptionIndex: 1,
    explanation: "Operation Safed Sagar was the codename for the IAF's joint high-altitude air strikes supporting the Indian Army during the Kargil conflict in 1999."
  },
  {
    questionText: "In which naval operation did the Indian Navy attack Karachi Harbour on Navy Day, 4th December 1971?",
    options: ["Operation Trident", "Operation Python", "Operation Cactus", "Operation Meghdoot"],
    correctOptionIndex: 0,
    explanation: "Operation Trident was launched on Dec 4-5, 1971, sinking major Pakistani assets in Karachi. This day is celebrated annually as Indian Navy Day."
  },
  {
    questionText: "Where is the Army Training Command (ARTRAC) of the Indian Army located?",
    options: ["Dehradun", "Lucknow", "Shimla", "Chandimandir"],
    correctOptionIndex: 2,
    explanation: "The Army Training Command (ARTRAC) is headquartered at Shimla, Himachal Pradesh. It was established in 1991 to guide training and doctrines."
  },
  {
    questionText: "Where are the headquarters of the Indian Army's Southwestern Command located?",
    options: ["Pune, Maharashtra", "Jaipur, Rajasthan", "Kolkata, West Bengal", "Chandimandir, Haryana"],
    correctOptionIndex: 1,
    explanation: "The Southwestern Command of the Indian Army is headquartered at Jaipur, Rajasthan, managing critical desert borders."
  },
  {
    questionText: "Which city hosts the headquarters of the Eastern Air Command of the Indian Air Force?",
    options: ["Shillong", "Bengaluru", "Gandhinagar", "New Delhi"],
    correctOptionIndex: 0,
    explanation: "The Eastern Air Command is headquartered at Shillong, Meghalaya, managing airspace bordering China, Bhutan, and Myanmar."
  },
  {
    questionText: "Which rank in the Indian Navy is equivalent to an Army Colonel and an Air Force Group Captain?",
    options: ["Commodore", "Captain", "Commander", "Rear Admiral"],
    correctOptionIndex: 1,
    explanation: "A 'Captain' in the Indian Navy is equivalent to a 'Colonel' in the Indian Army and a 'Group Captain' in the Indian Air Force."
  },
  {
    questionText: "What is the equivalent rank of an Air Force Wing Commander in the Indian Army?",
    options: ["Major", "Lieutenant Colonel", "Colonel", "Brigadier"],
    correctOptionIndex: 1,
    explanation: "An IAF 'Wing Commander' is equivalent to a 'Lieutenant Colonel' in the Indian Army and a 'Commander' in the Indian Navy."
  },
  {
    questionText: "What does the 'N' stand for in the Integrated Guided Missile Development Programme (IGMDP) PATNA acronym?",
    options: ["Nirbhay", "Nag", "Netra", "Naagmani"],
    correctOptionIndex: 1,
    explanation: "The PATNA acronym stands for Prithvi, Agni, Trishul, Nag, and Akash. 'Nag' is the third-generation fire-and-forget anti-tank guided missile."
  },
  {
    questionText: "Which shipyard constructed India's first indigenously designed and built aircraft carrier, INS Vikrant?",
    options: ["Mazagon Dock Shipbuilders", "Cochin Shipyard Limited", "Garden Reach Shipbuilders", "Goa Shipyard"],
    correctOptionIndex: 1,
    explanation: "INS Vikrant (IAC-1) was designed by the Indian Navy's Warship Design Bureau and constructed by Cochin Shipyard Limited (CSL) in Kochi."
  }
];

// Fallback Chat Responder
export function getFallbackChatAnswer(message: string): string {
  const msgLower = message.toLowerCase();
  
  if (msgLower.includes("rank") || msgLower.includes("equivalent")) {
    return "For equivalent ranks in the Indian Armed Forces, remember that an **Army Colonel** is equivalent to a **Navy Captain** and an **Air Force Group Captain**.\n\nAn **Army Lieutenant Colonel** is equivalent to a **Navy Commander** and an **Air Force Wing Commander**.\n\nA **Navy Lieutenant** is equivalent to an **Army Captain** and an **Air Force Flight Lieutenant**.\n\nA **Navy Sub-Lieutenant** is equivalent to an **Army Lieutenant** and an **Air Force Flying Officer**.";
  }
  if (msgLower.includes("command") || msgLower.includes("headquarter") || msgLower.includes("hq")) {
    return "The regional commands of the Indian Armed Forces manage regional security. Here are the command structures:\n\n**Indian Army Commands:**\n- Northern: Udhampur, J&K\n- Western: Chandimandir, Haryana\n- Central: Lucknow, UP\n- Eastern: Kolkata (Fort William), West Bengal\n- Southern: Pune, Maharashtra\n- Southwestern: Jaipur, Rajasthan\n- Training Command (ARTRAC): Shimla, HP\n\n**Indian Navy Commands:**\n- Western: Mumbai, Maharashtra\n- Eastern: Visakhapatnam, Andhra Pradesh\n- Southern (Training): Kochi, Kerala\n- Joint Tri-Service: Andaman & Nicobar Command (Port Blair)\n\n**Indian Air Force Commands:**\n- Western: New Delhi\n- Central: Prayagraj, UP\n- Eastern: Shillong, Meghalaya\n- Southern: Thiruvananthapuram, Kerala\n- Southwestern: Gandhinagar, Gujarat\n- Maintenance: Nagpur, Maharashtra\n- Training: Bengaluru, Karnataka";
  }
  if (msgLower.includes("exercise") || msgLower.includes("joint") || msgLower.includes("drill")) {
    return "India conducts several bilateral exercises to enhance inter-operability:\n\n**Army Drills:**\n- *Yudh Abhyas* and *Vajra Prahar* (Special Forces) with the United States\n- *Sampriti* with Bangladesh\n- *Mitra Shakti* with Sri Lanka\n- *Surya Kiran* with Nepal\n- *Nomadic Elephant* with Mongolia\n- *Shakti* with France\n\n**Navy Drills:**\n- *Malabar* (Multi-lateral Quad with US, Japan, Australia)\n- *Varuna* with France\n- *SIMBEX* with Singapore\n- *SLINEX* with Sri Lanka\n- *Konkan* with United Kingdom\n\n**Air Force Drills:**\n- *Garuda* with France\n- *Indradhanush* with United Kingdom\n- *Cope India* with United States";
  }
  if (msgLower.includes("award") || msgLower.includes("gallantry") || msgLower.includes("chakra")) {
    return "Gallantry awards in the Indian Armed Forces are categorized as follows:\n\n**Wartime Gallantry Awards (Highest to Lowest):**\n1. **Param Vir Chakra (PVC)** - India's highest wartime military decoration for exceptional valor in the presence of the enemy (e.g., Captain Vikram Batra, Major Somnath Sharma).\n2. **Maha Vir Chakra (MVC)** - Second highest wartime decoration.\n3. **Vir Chakra (VrC)** - Third highest wartime decoration.\n\n**Peacetime Gallantry Awards (Highest to Lowest):**\n1. **Ashoka Chakra** - Highest peacetime award, equivalent to the PVC.\n2. **Kirti Chakra** - Equivalent to the MVC.\n3. **Shaurya Chakra** - Equivalent to the VrC.";
  }
  if (msgLower.includes("siachen") || msgLower.includes("glacier")) {
    return "The **Siachen Glacier** in Kashmir is known as the highest battlefield in the world. It was secured by the Indian Army under **Operation Meghdoot** launched on April 13, 1984. It is of immense strategic importance as it separates Pakistan-controlled Kashmir from China-controlled Shaksgam Valley.";
  }
  if (msgLower.includes("vikrant") || msgLower.includes("aircraft carrier")) {
    return "The **INS Vikrant** is India's first indigenously designed and built aircraft carrier, constructed by Cochin Shipyard Limited (CSL). It is 262 meters long, has a displacement of 45,000 tonnes, and is powered by 4 General Electric gas turbines. It can carry up to 30 aircraft including MiG-29K fighter jets and MH-60R multi-role helicopters.";
  }
  if (msgLower.includes("tejas") || msgLower.includes("lca")) {
    return "The **HAL Tejas** is India's indigenous single-engine, delta-wing multi-role Light Combat Aircraft (LCA) designed by the ADA and manufactured by HAL. It is the smallest and lightest contemporary supersonic combat aircraft in its class, serving as a pillar of self-reliance (Atmanirbhar Bharat) in air defense.";
  }
  if (msgLower.includes("arjun") || msgLower.includes("mbt")) {
    return "The **Arjun Main Battle Tank (MBT)** is a state-of-the-art third-generation battle tank developed by DRDO. It features Kanchan composite armor, a 120mm rifled gun, and a 1400 hp turbocharged diesel engine. It is designed to provide high firepower and excellent protection on modern battlefields.";
  }
  if (msgLower.includes("drdo") || msgLower.includes("missile") || msgLower.includes("agni") || msgLower.includes("akash")) {
    return "India's missile program was spearheaded by Dr. A.P.J. Abdul Kalam under the **Integrated Guided Missile Development Programme (IGMDP)**. The acronym **PATNA** outlines its core missile developments:\n- **P**rithvi: Short-range surface-to-surface ballistic missile.\n- **A**gni: Intermediate to Intercontinental surface-to-surface ballistic missiles.\n- **T**rishul: Short-range low-altitude surface-to-air missile.\n- **N**ag: Third-generation fire-and-forget anti-tank guided missile.\n- **A**kash: Medium-range surface-to-air missile system.";
  }

  return "Jai Hind! I am operating in local study assistance mode. I can answer any questions about the Indian Army, Navy, and Air Force. For exam preparation (UPSC NDA/CDS), you can ask me about:\n\n1. **Commands & Headquarters** (e.g., ARTRAC, Eastern Command)\n2. **Equivalent Rank Structures** (e.g., Colonel equivalents)\n3. **Joint Bilateral Exercises** (e.g., Yudh Abhyas, SIMBEX)\n4. **Military Gallantry Awards** (e.g., Param Vir Chakra, Ashoka Chakra)\n5. **Indo-Pak/Indo-China conflict histories** (e.g., 1971 war, Operation Trident)\n6. **Capital Platforms** (e.g., Arjun MBT, INS Vikrant, HAL Tejas, Arihant)\n\nPlease go ahead and ask your question!";
}

// Fallback Quiz Generator
export function getFallbackQuiz(topic: string, questionCount = 5): Quiz {
  const topicLower = topic.toLowerCase();
  let filtered = [...FALLBACK_QUIZ_QUESTIONS];
  
  if (topicLower.includes("history") || topicLower.includes("conflict") || topicLower.includes("war")) {
    filtered = FALLBACK_QUIZ_QUESTIONS.filter(q => q.explanation.toLowerCase().includes("war") || q.explanation.toLowerCase().includes("battle") || q.explanation.toLowerCase().includes("operation"));
  } else if (topicLower.includes("command") || topicLower.includes("headquarter") || topicLower.includes("hq")) {
    filtered = FALLBACK_QUIZ_QUESTIONS.filter(q => q.questionText.toLowerCase().includes("command") || q.questionText.toLowerCase().includes("headquarters"));
  } else if (topicLower.includes("rank") || topicLower.includes("equivalent")) {
    filtered = FALLBACK_QUIZ_QUESTIONS.filter(q => q.questionText.toLowerCase().includes("rank") || q.questionText.toLowerCase().includes("equivalent"));
  } else if (topicLower.includes("tech") || topicLower.includes("missile") || topicLower.includes("drdo") || topicLower.includes("carrier") || topicLower.includes("ship")) {
    filtered = FALLBACK_QUIZ_QUESTIONS.filter(q => q.explanation.toLowerCase().includes("missile") || q.explanation.toLowerCase().includes("carrier") || q.explanation.toLowerCase().includes("shipyard") || q.explanation.toLowerCase().includes("tejas"));
  }

  if (filtered.length === 0) {
    filtered = [...FALLBACK_QUIZ_QUESTIONS];
  }

  // Shuffle and slice
  const shuffled = filtered.sort(() => 0.5 - Math.random());
  const questions = shuffled.slice(0, Math.min(questionCount, shuffled.length));

  return {
    quizTitle: `Defence Prep: ${topic.substring(0, 40)}${topic.length > 40 ? '...' : ''} (Study Session)`,
    questions
  };
}

// Helper for local storage of Quiz History
export function getLocalQuizHistory(): QuizHistoryRecord[] {
  try {
    const data = localStorage.getItem("sainya_local_quiz_history");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    return [];
  }
}

export function saveLocalQuizHistory(record: Omit<QuizHistoryRecord, "id" | "date"> & { id?: string; date?: string }) {
  try {
    const history = getLocalQuizHistory();
    const newRecord: QuizHistoryRecord = {
      id: record.id || `local-quiz-${Date.now()}`,
      title: record.title,
      score: record.score,
      total: record.total,
      date: record.date || new Date().toISOString()
    };
    history.push(newRecord);
    localStorage.setItem("sainya_local_quiz_history", JSON.stringify(history));
    return history;
  } catch (err) {
    console.error("Failed to save local quiz history", err);
  }
}

export function deleteLocalQuizHistory(id: string): QuizHistoryRecord[] {
  try {
    const history = getLocalQuizHistory().filter(q => q.id !== id);
    localStorage.setItem("sainya_local_quiz_history", JSON.stringify(history));
    return history;
  } catch (err) {
    return [];
  }
}

// Helper to calculate Mock Stats combining Fallback and Local Storage
export function getLocalDashboardStats(): DashboardStats {
  const localHistory = getLocalQuizHistory();
  const totalQuizzes = localHistory.length;
  const localDocs = getLocalDocuments();
  
  let sumPercent = 0;
  localHistory.forEach(q => {
    sumPercent += (q.score / q.total) * 100;
  });
  const avgScore = totalQuizzes > 0 ? Math.round(sumPercent / totalQuizzes) : 0;

  return {
    equipmentCount: FALLBACK_EQUIPMENT.length,
    documentsCount: localDocs.length,
    quizCount: totalQuizzes,
    averageScorePercent: avgScore,
    equipmentByService: [
      { service: "Army", count: FALLBACK_EQUIPMENT.filter(e => e.service === "Army").length },
      { service: "Navy", count: FALLBACK_EQUIPMENT.filter(e => e.service === "Navy").length },
      { service: "Air Force", count: FALLBACK_EQUIPMENT.filter(e => e.service === "Air Force").length }
    ],
    recentQuizzes: localHistory.slice(-5).reverse()
  };
}

// Local Document Helpers
export function getLocalDocuments(): FullDocumentItem[] {
  try {
    const data = localStorage.getItem("sainya_local_documents");
    const parsed = data ? JSON.parse(data) : [];
    return [...FALLBACK_DOCUMENTS, ...parsed];
  } catch (err) {
    return FALLBACK_DOCUMENTS;
  }
}

export function saveLocalDocument(doc: FullDocumentItem) {
  try {
    const data = localStorage.getItem("sainya_local_documents");
    const list = data ? JSON.parse(data) : [];
    list.push(doc);
    localStorage.setItem("sainya_local_documents", JSON.stringify(list));
  } catch (err) {
    console.error("Failed to save local document", err);
  }
}

export function deleteLocalDocument(id: string) {
  try {
    const data = localStorage.getItem("sainya_local_documents");
    if (data) {
      const list = JSON.parse(data).filter((d: any) => d.id !== id);
      localStorage.setItem("sainya_local_documents", JSON.stringify(list));
    }
  } catch (err) {
    console.error("Failed to delete local document", err);
  }
}
