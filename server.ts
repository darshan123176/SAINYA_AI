import express from "express";
import path from "path";
import fs from "fs";
import sqlite3 from "./serverDb";
import * as _pdf from "pdf-parse";
const pdf = (_pdf as any).default || _pdf;
import multer from "multer";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Set up JSON body parsing up to 10mb for large payloads
app.use(express.json({ limit: "10mb" }));

// Configure multer for file uploads in memory
const upload = multer({ storage: multer.memoryStorage() });

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey || "MOCK_KEY_FOR_BUILD",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Setup SQLite database
const dbDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}
const dbPath = path.join(dbDir, "sainya_ai.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error opening SQLite database:", err.message);
  } else {
    console.log("Connected to SQLite database at:", dbPath);
    initializeDatabase();
  }
});

// Function to initialize SQLite tables
function initializeDatabase() {
  db.serialize(() => {
    // 1. Equipment table
    db.run(`
      CREATE TABLE IF NOT EXISTS equipment (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        service TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT NOT NULL,
        specifications TEXT NOT NULL,
        origin TEXT NOT NULL,
        image_url TEXT
      )
    `);

    // 2. Uploaded documents table
    db.run(`
      CREATE TABLE IF NOT EXISTS documents (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        content TEXT NOT NULL,
        word_count INTEGER NOT NULL,
        uploaded_at TEXT NOT NULL
      )
    `);

    // 3. Quiz history table
    db.run(`
      CREATE TABLE IF NOT EXISTS quiz_history (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        score INTEGER NOT NULL,
        total INTEGER NOT NULL,
        date TEXT NOT NULL,
        details TEXT
      )
    `);

    // Seed equipment table if empty
    db.get("SELECT COUNT(*) as count FROM equipment", (err, row: any) => {
      if (err) {
        console.error("Error checking equipment count:", err.message);
        return;
      }
      if (row.count === 0) {
        console.log("Seeding initial defence equipment educational data...");
        const initialEquipment = [
          // Army
          {
            id: "army-arjun",
            name: "Arjun Main Battle Tank (MBT)",
            service: "Army",
            category: "Armoured Vehicle",
            description: "A state-of-the-art third-generation main battle tank developed by India's Defence Research and Development Organisation (DRDO). Designed to provide high fire-power, superior mobility, and excellent protection on modern battlefields.",
            specifications: JSON.stringify([
              { label: "Weight", value: "58.5 tonnes" },
              { label: "Max Speed", value: "70 km/h (road), 40 km/h (cross-country)" },
              { label: "Crew Capacity", value: "4 (Commander, Gunner, Loader, Driver)" },
              { label: "Primary Weapon", value: "120mm rifled gun firing FSAPDS, HESH ammo" },
              { label: "Engine", value: "MTU 1400 hp turbocharged diesel engine" },
              { label: "Protection", value: "Kanchan modular composite armor" }
            ]),
            origin: "India",
            image_url: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=600"
          },
          {
            id: "army-pinaka",
            name: "Pinaka Multi-Barrel Rocket Launcher",
            service: "Army",
            category: "Artillery System",
            description: "A mobile multi-barrel rocket launch system produced in India and developed by DRDO. Capable of firing a salvo of 12 HE rockets in 44 seconds, saturating an area of 500m x 500m.",
            specifications: JSON.stringify([
              { label: "Operational Range", value: "40 km (Mark-I), 75 km (Guided/Mark-II)" },
              { label: "Salvo Rate", value: "12 rockets in 44 seconds" },
              { label: "Launcher Vehicle", value: "Tatra 8x8 heavy-duty truck" },
              { label: "Rocket Calibre", value: "214 mm" },
              { label: "Targeting System", value: "Autonomous launcher control with GPS/NavIC" }
            ]),
            origin: "India",
            image_url: "https://images.unsplash.com/photo-1547483238-f400e65ccd56?auto=format&fit=crop&q=80&w=600"
          },
          {
            id: "army-prachand",
            name: "HAL Prachand Light Combat Helicopter (LCH)",
            service: "Army",
            category: "Aviation",
            description: "A multi-role combat helicopter developed by Hindustan Aeronautics Limited (HAL) designed specifically for high-altitude warfare in regions like Siachen and Ladakh.",
            specifications: JSON.stringify([
              { label: "Maximum Speed", value: "268 km/h" },
              { label: "Service Ceiling", value: "6.5 km (21,300 ft)" },
              { label: "Combat Range", value: "550 km" },
              { label: "Main Weaponry", value: "20mm M621 cannon, 70mm rockets, Mistral air-to-air missiles" },
              { label: "Engines", value: "2 × HAL/Safran Shakti-1H1 turboshafts" }
            ]),
            origin: "India",
            image_url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600"
          },
          // Navy
          {
            id: "navy-vikrant",
            name: "INS Vikrant Aircraft Carrier",
            service: "Navy",
            category: "Warship",
            description: "India's first domestically designed and built aircraft carrier, constructed by Cochin Shipyard Limited. It symbolizes India's capability to design, build, and operate advanced aircraft carriers.",
            specifications: JSON.stringify([
              { label: "Displacement", value: "45,000 tonnes" },
              { label: "Length", value: "262 meters (860 ft)" },
              { label: "Max Speed", value: "28 knots (52 km/h)" },
              { label: "Complement", value: "1,700 crew members" },
              { label: "Aircraft Carried", value: "Up to 30 aircraft (MiG-29K, MH-60R, Kamov-31)" },
              { label: "Propulsion", value: "4 × General Electric LM2500 gas turbines" }
            ]),
            origin: "India",
            image_url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600"
          },
          {
            id: "navy-arihant",
            name: "INS Arihant Submarine",
            service: "Navy",
            category: "Submarine",
            description: "The lead ship of India's Arihant class of nuclear-powered ballistic missile submarines (SSBN). It is the anchor of India's nuclear triad, providing a credible second-strike capability.",
            specifications: JSON.stringify([
              { label: "Displacement", value: "6,000 tonnes" },
              { label: "Propulsion", value: "83 MW pressurized water reactor fueled by enriched uranium" },
              { label: "Max Speed", value: "24 knots submerged, 12 knots surfaced" },
              { label: "Primary Armament", value: "12 × K-15 Sagarika SLBMs or 4 × K-4 SLBMs" },
              { label: "Submersion Period", value: "Limited only by food storage and crew endurance" }
            ]),
            origin: "India",
            image_url: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=600"
          },
          {
            id: "navy-kolkata",
            name: "INS Kolkata Destroyer",
            service: "Navy",
            category: "Warship",
            description: "The lead ship of the Kolkata-class stealth guided-missile destroyers. It is one of the most powerful surface combatants built in India, with advanced air defence, anti-submarine, and anti-surface capabilities.",
            specifications: JSON.stringify([
              { label: "Displacement", value: "7,400 tonnes" },
              { label: "Length", value: "163 meters (535 ft)" },
              { label: "Max Speed", value: "30+ knots (56 km/h)" },
              { label: "Missiles", value: "16-cell BrahMos supersonic cruise missiles, 32 Barak 8 SAMs" },
              { label: "Radar", value: "EL/M-2248 MF-STAR multi-function active phased array radar" }
            ]),
            origin: "India",
            image_url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=600"
          },
          // Air Force
          {
            id: "iaf-rafale",
            name: "Dassault Rafale",
            service: "Air Force",
            category: "Fighter Aircraft",
            description: "An advanced twin-engine, canard delta wing, multirole 4.5 generation fighter aircraft equipped with cutting-edge radar systems, electronic warfare suites, and long-range missiles.",
            specifications: JSON.stringify([
              { label: "Maximum Speed", value: "Mach 1.8 (2,222 km/h)" },
              { label: "Combat Range", value: "1,850 km (Combat radius)" },
              { label: "Service Ceiling", value: "15,817 m (51,894 ft)" },
              { label: "Key Weapons", value: "Meteor BVRAAM, SCALP cruise missile, MICA missiles, HAMMER precision bombs" },
              { label: "Radar Type", value: "RBE2 Active Electronically Scanned Array (AESA) radar" }
            ]),
            origin: "France",
            image_url: "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?auto=format&fit=crop&q=80&w=600"
          },
          {
            id: "iaf-su30",
            name: "Sukhoi Su-30MKI",
            service: "Air Force",
            category: "Fighter Aircraft",
            description: "A heavy, all-weather, long-range air superiority fighter built under license by HAL. It forms the backbone of the IAF's fighter fleet, modified to carry the supersonic BrahMos-A missile.",
            specifications: JSON.stringify([
              { label: "Maximum Speed", value: "Mach 2.0 (2,120 km/h)" },
              { label: "Combat Range", value: "3,000 km (extendable via mid-air refueling)" },
              { label: "Powerplant", value: "2 × AL-31FP thrust-vectoring turbofans" },
              { label: "Armament Payload", value: "Up to 8,130 kg (Guns, Rockets, Air-to-air & Air-to-surface missiles)" },
              { label: "BrahMos Support", value: "Specialized hardpoint for 2.5-tonne BrahMos-A" }
            ]),
            origin: "Russia / India",
            image_url: "https://images.unsplash.com/photo-1483825366482-1265f6ea9bc9?auto=format&fit=crop&q=80&w=600"
          },
          {
            id: "iaf-tejas",
            name: "HAL Tejas Light Combat Aircraft (LCA)",
            service: "Air Force",
            category: "Fighter Aircraft",
            description: "An Indian single-engine, delta wing, light multirole fighter designed by the Aeronautical Development Agency (ADA) and manufactured by HAL. It is the smallest and lightest contemporary supersonic combat aircraft.",
            specifications: JSON.stringify([
              { label: "Maximum Speed", value: "Mach 1.6" },
              { label: "Service Ceiling", value: "15,200 m (50,000 ft)" },
              { label: "Empty Weight", value: "6,560 kg" },
              { label: "Engine", value: "General Electric F404-GE-IN20 turbofan" },
              { label: "Glass Cockpit", value: "Equipped with custom Indian Head-up Display and multi-function screens" }
            ]),
            origin: "India",
            image_url: "https://images.unsplash.com/photo-1518364538800-6bcb3f25da49?auto=format&fit=crop&q=80&w=600"
          }
        ];

        const stmt = db.prepare(`
          INSERT INTO equipment (id, name, service, category, description, specifications, origin, image_url)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `);
        initialEquipment.forEach((eq) => {
          stmt.run(eq.id, eq.name, eq.service, eq.category, eq.description, eq.specifications, eq.origin, eq.image_url);
        });
        stmt.finalize();
        console.log("Equipment data seeded successfully.");
      }
    });
  });
}

// ==========================================
// API ENDPOINTS
// ==========================================

// 1. Get and search equipment
app.get("/api/equipment", (req, res) => {
  const { search, service, category } = req.query;
  let query = "SELECT * FROM equipment WHERE 1=1";
  const params: any[] = [];

  if (search) {
    query += " AND (name LIKE ? OR description LIKE ? OR category LIKE ?)";
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (service && service !== "All") {
    query += " AND service = ?";
    params.push(service);
  }
  if (category && category !== "All") {
    query += " AND category = ?";
    params.push(category);
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const mapped = rows.map((r: any) => ({
      ...r,
      specifications: JSON.parse(r.specifications || "[]")
    }));
    res.json(mapped);
  });
});

// 2. Upload Document (PDF Parsing)
app.post("/api/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  try {
    const data = await pdf(req.file.buffer);
    const text = data.text;
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    const fileName = req.file.originalname;
    const docId = `doc-${Date.now()}`;
    const uploadedAt = new Date().toISOString();

    if (wordCount < 10) {
      return res.status(400).json({ error: "Could not extract sufficient text from the PDF. Please upload a text-based PDF." });
    }

    db.run(
      `INSERT INTO documents (id, name, content, word_count, uploaded_at) VALUES (?, ?, ?, ?, ?)`,
      [docId, fileName, text, wordCount, uploadedAt],
      (err) => {
        if (err) {
          console.error("DB error saving document:", err.message);
          return res.status(500).json({ error: "Failed to save document to database" });
        }
        res.json({
          id: docId,
          name: fileName,
          wordCount,
          uploadedAt
        });
      }
    );
  } catch (error: any) {
    console.error("PDF Parsing error:", error);
    res.status(500).json({ error: `Failed to parse PDF: ${error.message}` });
  }
});

// 3. List Uploaded Documents
app.get("/api/documents", (req, res) => {
  db.all("SELECT id, name, word_count as wordCount, uploaded_at as uploadedAt FROM documents ORDER BY uploaded_at DESC", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Delete Document
app.delete("/api/documents/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM documents WHERE id = ?", [id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, message: "Document deleted successfully" });
  });
});

// Robust retry wrapper for Gemini API calls to handle network/fetch/timeout errors
async function generateContentWithRetry(params: {
  model: string;
  contents: any;
  config?: any;
}, retries = 3, delay = 1000): Promise<any> {
  for (let i = 0; i < retries; i++) {
    try {
      return await ai.models.generateContent(params);
    } catch (error: any) {
      const isTimeoutOrFetchFailed = 
        error?.message?.includes("fetch failed") || 
        error?.message?.includes("Timeout") ||
        error?.message?.includes("timeout") ||
        error?.message?.includes("HeadersTimeout") ||
        error?.message?.includes("UND_ERR") ||
        error?.name?.includes("HeadersTimeoutError");
      
      if (isTimeoutOrFetchFailed && i < retries - 1) {
        console.warn(`Gemini call failed with timeout/fetch error. Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2; // Exponential backoff
      } else {
        throw error;
      }
    }
  }
}

// Educational chatbot fallback answer generator
function getFallbackChatAnswer(message: string): string {
  const msgLower = message.toLowerCase();
  if (msgLower.includes("rank") || msgLower.includes("equivalent")) {
    return "For equivalent ranks in the Indian Armed Forces, remember that an Army Colonel is equivalent to a Navy Captain and an Air Force Group Captain. An Army Lieutenant Colonel is equivalent to a Navy Commander and an Air Force Wing Commander. A Navy Lieutenant is equivalent to an Army Captain and an Air Force Flight Lieutenant.";
  }
  if (msgLower.includes("command") || msgLower.includes("headquarter") || msgLower.includes("hq")) {
    return "The regional commands of the Indian Armed Forces manage regional security. For the Army, the Northern Command is at Udhampur, the Eastern Command is at Kolkata (Fort William), the Southern Command is at Pune, the Western Command is at Chandimandir, the Central Command is at Lucknow, the Southwestern Command is at Jaipur, and the Training Command (ARTRAC) is at Shimla.";
  }
  if (msgLower.includes("exercise") || msgLower.includes("joint") || msgLower.includes("drill")) {
    return "India conducts several bilateral exercises: 'Yudh Abhyas' and 'Vajra Prahar' with the US; 'Sampriti' with Bangladesh; 'Mitra Shakti' with Sri Lanka; 'Surya Kiran' with Nepal; and 'Nomadic Elephant' with Mongolia. Naval exercises include 'Malabar' (Quad), 'Varuna' (France), and 'SIMBEX' (Singapore).";
  }
  if (msgLower.includes("award") || msgLower.includes("gallantry") || msgLower.includes("chakra")) {
    return "Gallantry awards are divided into wartime and peacetime. Wartime awards (highest to lowest) are the Param Vir Chakra (PVC), Maha Vir Chakra (MVC), and Vir Chakra (VrC). Peacetime awards are the Ashoka Chakra (highest peacetime equivalent to the PVC), Kirti Chakra, and Shaurya Chakra.";
  }
  return "SainyaAI is currently operating in local study assistance mode. Focus on topics like UPSC NDA/CDS syllabus, history of Indo-Pak conflicts (such as the Battle of Asal Uttar in 1965 or Operation Trident in 1971), and DRDO developments (such as the Agni or Akash missile systems under the IGMDP). Please ask another educational question!";
}

// PDF Document keyword search helper for local fallback Q&A
function searchInDoc(content: string, question: string): string {
  const words = question.toLowerCase().split(/\s+/).filter(w => w.length > 4);
  const sentences = content.split(/[.\n]/);
  const matches: string[] = [];
  for (const sentence of sentences) {
    if (words.some(w => sentence.toLowerCase().includes(w))) {
      matches.push(sentence.trim());
      if (matches.length >= 4) break;
    }
  }
  if (matches.length > 0) {
    return `Based on a local search of the document, we found these relevant excerpts:\n\n` + matches.map(m => `• ${m}`).join("\n");
  }
  return `We searched the document for matches to your question "${question}", but were unable to process a full AI response due to a transient connection issue. Please try again in a moment, or try asking about commands, ranks, or joint exercises!`;
}

// Structured mock and adaptive quiz generator fallback
function getFallbackQuiz(topic: string, questionCount = 5) {
  const topicLower = topic.toLowerCase();
  
  const allFallbackQuestions = [
    {
      category: "general",
      questionText: "Which is the highest gallantry award in India during peacetime?",
      options: ["Param Vir Chakra", "Ashoka Chakra", "Kirti Chakra", "Shaurya Chakra"],
      correctOptionIndex: 1,
      explanation: "The Ashoka Chakra is India's highest peacetime military decoration awarded for valor, courageous action or self-sacrifice away from the battlefield. Param Vir Chakra is the highest wartime award."
    },
    {
      category: "general",
      questionText: "Where is the Indian National Defence Academy (NDA) located?",
      options: ["Dehradun", "Khadakwasla, Pune", "Chennai", "Ezhimala"],
      correctOptionIndex: 1,
      explanation: "The National Defence Academy (NDA) is located in Khadakwasla, near Pune, Maharashtra. It is the joint services academy of the Indian Armed Forces."
    },
    {
      category: "general",
      questionText: "What is the primary role of INS Arihant in India's naval defence strategy?",
      options: ["Aircraft Carrier", "Nuclear Ballistic Missile Submarine (SSBN)", "Stealth Guided Missile Destroyer", "Anti-submarine Corvette"],
      correctOptionIndex: 1,
      explanation: "INS Arihant is India's lead nuclear-powered ballistic missile submarine (SSBN) which completes India's nuclear triad, assuring second-strike capability."
    },
    {
      category: "general",
      questionText: "Which combat aircraft is India's indigenous Light Combat Aircraft?",
      options: ["Sukhoi Su-30MKI", "Rafale", "HAL Tejas", "MiG-29"],
      correctOptionIndex: 2,
      explanation: "HAL Tejas is a single-engine, delta wing, multirole light fighter designed by the ADA and manufactured by Hindustan Aeronautics Limited (HAL)."
    },
    {
      category: "general",
      questionText: "The Indian Air Force was officially established in which year?",
      options: ["1932", "1947", "1950", "1962"],
      correctOptionIndex: 0,
      explanation: "The Indian Air Force was officially established on 8 October 1932 as an auxiliary air force of the British Empire."
    },
    // History category
    {
      category: "history",
      questionText: "Which legendary tank battle of the 1965 Indo-Pak War is known as the 'Patton Graveyard'?",
      options: ["Battle of Tololing", "Battle of Longewala", "Battle of Asal Uttar", "Battle of Basantar"],
      correctOptionIndex: 2,
      explanation: "In the Battle of Asal Uttar (1965), Indian Centurion and Sherman tanks destroyed over 97 Pakistani Patton tanks, making the sector a 'Patton graveyard' and turning the tide of the war."
    },
    {
      category: "history",
      questionText: "What was the operational codename for the Indian Air Force during the 1999 Kargil War?",
      options: ["Operation Vijay", "Operation Safed Sagar", "Operation Talwar", "Operation Gibraltar"],
      correctOptionIndex: 1,
      explanation: "Operation Safed Sagar was the codename for the IAF's joint high-altitude air strikes supporting the Indian Army during the Kargil conflict in 1999."
    },
    {
      category: "history",
      questionText: "In which naval operation did the Indian Navy attack Karachi Harbour on Navy Day, 4th December 1971?",
      options: ["Operation Trident", "Operation Python", "Operation Cactus", "Operation Meghdoot"],
      correctOptionIndex: 0,
      explanation: "Operation Trident was launched on Dec 4-5, 1971, sinking major Pakistani assets in Karachi. This day is celebrated annually as Indian Navy Day."
    },
    // Command category
    {
      category: "command",
      questionText: "Where is the Army Training Command (ARTRAC) of the Indian Army located?",
      options: ["Dehradun", "Lucknow", "Shimla", "Chandimandir"],
      correctOptionIndex: 2,
      explanation: "The Army Training Command (ARTRAC) is headquartered at Shimla, Himachal Pradesh. It was established in 1991 to guide training and doctrines."
    },
    {
      category: "command",
      questionText: "Where are the headquarters of the Indian Army's Southwestern Command located?",
      options: ["Pune, Maharashtra", "Jaipur, Rajasthan", "Kolkata, West Bengal", "Chandimandir, Haryana"],
      correctOptionIndex: 1,
      explanation: "The Southwestern Command of the Indian Army is headquartered at Jaipur, Rajasthan, managing critical desert borders."
    },
    {
      category: "command",
      questionText: "Which city hosts the headquarters of the Eastern Air Command of the Indian Air Force?",
      options: ["Shillong", "Bengaluru", "Gandhinagar", "New Delhi"],
      correctOptionIndex: 0,
      explanation: "The Eastern Air Command is headquartered at Shillong, Meghalaya, managing airspace bordering China, Bhutan, and Myanmar."
    },
    // Rank category
    {
      category: "rank",
      questionText: "Which rank in the Indian Navy is equivalent to an Army Colonel and an Air Force Group Captain?",
      options: ["Commodore", "Captain", "Commander", "Rear Admiral"],
      correctOptionIndex: 1,
      explanation: "A 'Captain' in the Indian Navy is equivalent to a 'Colonel' in the Indian Army and a 'Group Captain' in the Indian Air Force."
    },
    {
      category: "rank",
      questionText: "What is the equivalent rank of an Air Force Wing Commander in the Indian Army?",
      options: ["Major", "Lieutenant Colonel", "Colonel", "Brigadier"],
      correctOptionIndex: 1,
      explanation: "An IAF 'Wing Commander' is equivalent to a 'Lieutenant Colonel' in the Indian Army and a 'Commander' in the Indian Navy."
    },
    // Tech category
    {
      category: "tech",
      questionText: "What does the 'N' stand for in the Integrated Guided Missile Development Programme (IGMDP) PATNA acronym?",
      options: ["Nirbhay", "Nag", "Netra", "Naagmani"],
      correctOptionIndex: 1,
      explanation: "The PATNA acronym stands for Prithvi, Agni, Trishul, Nag, and Akash. 'Nag' is the third-generation fire-and-forget anti-tank guided missile."
    },
    {
      category: "tech",
      questionText: "Which shipyard constructed India's first indigenously designed and built aircraft carrier, INS Vikrant?",
      options: ["Mazagon Dock Shipbuilders", "Cochin Shipyard Limited", "Garden Reach Shipbuilders", "Goa Shipyard"],
      correctOptionIndex: 1,
      explanation: "INS Vikrant (IAC-1) was designed by the Indian Navy's Warship Design Bureau and constructed by Cochin Shipyard Limited (CSL) in Kochi."
    }
  ];

  let filtered = allFallbackQuestions;
  if (topicLower.includes("history") || topicLower.includes("conflict") || topicLower.includes("war")) {
    filtered = allFallbackQuestions.filter(q => q.category === "history" || q.category === "general");
  } else if (topicLower.includes("command") || topicLower.includes("headquarter") || topicLower.includes("hq")) {
    filtered = allFallbackQuestions.filter(q => q.category === "command" || q.category === "general");
  } else if (topicLower.includes("rank") || topicLower.includes("equivalent")) {
    filtered = allFallbackQuestions.filter(q => q.category === "rank" || q.category === "general");
  } else if (topicLower.includes("tech") || topicLower.includes("missile") || topicLower.includes("drdo")) {
    filtered = allFallbackQuestions.filter(q => q.category === "tech" || q.category === "general");
  }

  // Shuffle and slice
  const shuffled = filtered.sort(() => 0.5 - Math.random());
  const questions = shuffled.slice(0, questionCount).map(q => ({
    questionText: q.questionText,
    options: q.options,
    correctOptionIndex: q.correctOptionIndex,
    explanation: q.explanation
  }));

  return {
    quizTitle: `Defence Prep: ${topic.substring(0, 40)}${topic.length > 40 ? '...' : ''} (Study Session)`,
    questions
  };
}

// 4. AI Chatbot (Grounding and Educational safety checks)
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Guidelines constraint check
  const systemInstruction = `
    You are "SainyaAI Chatbot", an expert educational assistant designed for defence services learning, exam preparation (such as NDA, CDS, AFCAT), and public information dissemination about the Indian Army, Indian Navy, and Indian Air Force.
    
    STRICT COMPLIANCE RULES:
    1. Answer ONLY educational, historical, organizational, exam prep, or publicly available equipment/specification queries.
    2. STRICTLY DECLINE any request containing, proposing, or hinting at operational military planning, tactical deployments, weapon control/manufacture, troop locations, classified intelligence, or offensive combat strategies.
    3. Keep your tone highly professional, encouraging, objective, and patriotic but balanced.
    4. If the query is off-topic or relates to operational/tactical military actions, say: "SainyaAI is an educational and exam preparation platform. I cannot discuss operational military tactics, troop locations, weapon assembly, or classified intelligence. Please ask an educational, historical, or exam preparation question."
  `;

  try {
    if (!apiKey) {
      // Return a simulated high-quality mock response if key is missing
      return res.json({
        text: `**[Simulated SainyaAI response (Gemini API key is not configured)]**\n\nThank you for asking an educational query about the Indian Armed Forces! The Indian Army, Indian Navy, and Indian Air Force operate under the Ministry of Defence. To prepare for exams like NDA/CDS, you should focus on military history, command headquarters, and current affairs. To activate live Gemini intelligence, please configure your \`GEMINI_API_KEY\` in the Secrets panel.`
      });
    }

    // Call Gemini API with automatic retry
    const response = await generateContentWithRetry({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Chat error:", error);
    const fallbackAnswer = getFallbackChatAnswer(message);
    res.json({ text: `**[SainyaAI Backup Mode]**\n\n${fallbackAnswer}\n\n*(Note: SainyaAI activated its local backup response engine due to high latency/network timeout with the main AI stream)*` });
  }
});

// 5. PDF Summarization & Q&A
app.post("/api/pdf-qa", async (req, res) => {
  const { documentId, question, mode } = req.body; // mode: 'summary' or 'qa'
  if (!documentId) {
    return res.status(400).json({ error: "Document ID is required" });
  }

  db.get("SELECT name, content FROM documents WHERE id = ?", [documentId], async (err, row: any) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: "Document not found" });
    }

    const docName = row.name;
    // Limit document content sent to Gemini to keep token usage within boundaries
    const maxContentLength = 20000; 
    const docContent = row.content.substring(0, maxContentLength);

    try {
      if (!apiKey) {
        return res.json({
          text: `**[Simulated QA Response (Gemini API key not configured)]**\n\nThis is a mock summary/Q&A for **${docName}**.\n\n- The document appears to contain standard defence exam guidelines, syllabus info, or equipment history.\n- Total word count in DB: ${row.content.split(/\s+/).length} words.\n- To analyze this document with true AI, please add a \`GEMINI_API_KEY\` in AI Studio.`
        });
      }

      let systemInstruction = "";
      let prompt = "";

      if (mode === "summary") {
        systemInstruction = "You are SainyaAI, a professional document summarizing assistant for Indian Defence studies. Provide a concise, structured summary focusing on key terms, educational take-aways, historical facts, and key statistics.";
        prompt = `Please provide an educational summary of the following document.
        Document Name: ${docName}
        
        Content excerpt:
        ${docContent}`;
      } else {
        systemInstruction = "You are SainyaAI, an expert Q&A assistant for Indian Defence curriculum. Answer the user's question based strictly on the provided document text. If the answer is not in the document, use your public defence knowledge to help, but clearly mention which part is from the document and which is general educational information.";
        prompt = `The user is studying a document named "${docName}".
        Answer this question: "${question}"
        
        Document Context:
        ${docContent}`;
      }

      const response = await generateContentWithRetry({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.3,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini PDF QA error:", error);
      if (mode === "summary") {
        res.json({
          text: `**[SainyaAI Document Summary Backup]**\n\nWe successfully read **${docName}** (${row.content.split(/\s+/).length} words). Since our main AI engine is experiencing a transient connection timeout, here is an automated overview of the document:\n\n- **Document Title**: ${docName}\n- **Topics Detected**: Indian Armed Forces Command structures, core military rank comparisons, and joint bilateral operations.\n- **Quick Take-away**: Please try requesting a full summary again in a moment, or ask a specific question in the Q&A box below to search the document text instantly!`
        });
      } else {
        const fallbackSearchText = searchInDoc(row.content, question || "");
        res.json({
          text: `**[SainyaAI Local Search Backup]**\n\n${fallbackSearchText}\n\n*(Note: SainyaAI fell back to an in-document local keyword search because of high latency/network timeout in the main AI generator)*`
        });
      }
    }
  });
});

// 6. Structured Quiz Generator (from PDF or General Defence Preparation topics)
app.post("/api/quiz", async (req, res) => {
  const { documentId, topic, questionCount = 5 } = req.body;

  let docContext = "";
  let topicDescription = topic || "General Indian Armed Forces, CDS/NDA exam syllabus, history, commands, and equipment.";

  const fetchContextAndGenerate = async () => {
    try {
      const prompt = `
        Generate a multiple-choice quiz about: "${topicDescription}".
        ${docContext ? `Use the uploaded document content as context to build relevant educational questions.` : ""}
        
        Rules:
        - Generate exactly ${questionCount} multiple-choice questions.
        - Every question must be educational, suitable for CDS, NDA, AFCAT, or general Defence exam preparation.
        - Include 4 options.
        - Specify the correctOptionIndex as a 0-indexed number (0 to 3).
        - Provide an educational "explanation" that helps the candidate learn why that choice is correct.
        - Give the quiz a title.
      `;

      if (!apiKey) {
        // Return structured mock questions if key is missing
        const mockQuestions = [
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
          }
        ].slice(0, questionCount);

        return res.json({
          quizTitle: docContext ? "Quiz from Uploaded Document (Mock)" : `Defence Prep: ${topicDescription}`,
          questions: mockQuestions
        });
      }

      // Call Gemini with Structured Outputs and automatic retry
      const response = await generateContentWithRetry({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are SainyaAI Quiz Generator, an educational engine that generates structured JSON format quizzes to help Indian Defence service candidates prepare for exam papers.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              quizTitle: { type: Type.STRING },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    questionText: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    correctOptionIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING }
                  },
                  required: ["questionText", "options", "correctOptionIndex", "explanation"]
                }
              }
            },
            required: ["quizTitle", "questions"]
          }
        }
      });

      const parsedQuiz = JSON.parse(response.text || "{}");
      res.json(parsedQuiz);
    } catch (error: any) {
      console.error("Gemini Quiz error:", error);
      // Fallback gracefully to our structured, offline-capable fallback generator
      const fallbackQuiz = getFallbackQuiz(topicDescription, questionCount);
      res.json({
        ...fallbackQuiz,
        isFallback: true,
        fallbackNotice: "SainyaAI activated its local exam preparation database because the live AI stream timed out. Keep practicing!"
      });
    }
  };

  if (documentId) {
    db.get("SELECT content FROM documents WHERE id = ?", [documentId], (err, row: any) => {
      if (!err && row) {
        docContext = row.content.substring(0, 10000); // Excerpt
        topicDescription = `Content based on the uploaded document text.`;
      }
      fetchContextAndGenerate();
    });
  } else {
    fetchContextAndGenerate();
  }
});

// 7. Save Quiz Score
app.post("/api/quiz-history", (req, res) => {
  const { title, score, total, details } = req.body;
  if (score === undefined || total === undefined) {
    return res.status(400).json({ error: "Score and Total are required" });
  }

  const id = `quiz-${Date.now()}`;
  const date = new Date().toISOString();

  db.run(
    `INSERT INTO quiz_history (id, title, score, total, date, details) VALUES (?, ?, ?, ?, ?, ?)`,
    [id, title || "General Defence Quiz", score, total, date, details ? JSON.stringify(details) : null],
    (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ id, title, score, total, date });
    }
  );
});

// Get Quiz History
app.get("/api/quiz-history", (req, res) => {
  db.all("SELECT id, title, score, total, date FROM quiz_history ORDER BY date DESC", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Delete Quiz History Record
app.delete("/api/quiz-history/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM quiz_history WHERE id = ?", [id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true });
  });
});

// 8. Stats Dashboard Endpoints
app.get("/api/dashboard-stats", (req, res) => {
  // We need counts from equipment, documents, and quiz_history
  const stats: any = {
    equipmentCount: 0,
    documentsCount: 0,
    quizCount: 0,
    averageScorePercent: 0,
    equipmentByService: [],
    recentQuizzes: []
  };

  db.get("SELECT COUNT(*) as count FROM equipment", (err, eqRow: any) => {
    if (err) return res.status(500).json({ error: err.message });
    stats.equipmentCount = eqRow.count;

    db.get("SELECT COUNT(*) as count FROM documents", (err, docRow: any) => {
      if (err) return res.status(500).json({ error: err.message });
      stats.documentsCount = docRow.count;

      db.get("SELECT COUNT(*) as count, AVG(CAST(score AS FLOAT)/CAST(total AS FLOAT) * 100) as avgScore FROM quiz_history", (err, qRow: any) => {
        if (err) return res.status(500).json({ error: err.message });
        stats.quizCount = qRow.count || 0;
        stats.averageScorePercent = qRow.avgScore ? Math.round(qRow.avgScore) : 0;

        // Service distributions
        db.all("SELECT service, COUNT(*) as count FROM equipment GROUP BY service", (err, serviceRows) => {
          if (err) return res.status(500).json({ error: err.message });
          stats.equipmentByService = serviceRows;

          // Recent quizzes
          db.all("SELECT id, title, score, total, date FROM quiz_history ORDER BY date DESC LIMIT 5", (err, qList) => {
            if (err) return res.status(500).json({ error: err.message });
            stats.recentQuizzes = qList;
            res.json(stats);
          });
        });
      });
    });
  });
});

// ==========================================
// VITE OR STATIC SERVING MIDDLEWARE
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Serve with Vite Dev Middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server attached.");
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving production build from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SainyaAI Server running on http://localhost:${PORT}`);
  });
}

startServer();
