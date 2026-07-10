import React from "react";
import { Shield, MapPin, Anchor, Flame, Award, Crosshair, Star, BookOpen } from "lucide-react";

interface ServicePageProps {
  service: "Army" | "Navy" | "Air Force";
}

const SERVICE_DATA = {
  Army: {
    title: "Indian Army",
    motto: "Seva Paramo Dharma (Service Before Self)",
    description: "The land-based branch and the largest component of the Indian Armed Forces. Historically vital, it primarily secures territorial borders, manages land operations, and performs rescue/humanitarian ops during natural disasters.",
    color: "emerald",
    established: "1 April 1895",
    headquarters: "New Delhi",
    commands: [
      { name: "Northern Command", location: "Udhampur, Jammu & Kashmir", desc: "Secures high-altitude borders of Ladakh and J&K." },
      { name: "Western Command", location: "Chandimandir, Haryana", desc: "Covers the plains of Punjab and parts of J&K." },
      { name: "Eastern Command", location: "Kolkata, West Bengal", desc: "Secures international borders along Sikkim and the North-East." },
      { name: "Southern Command", location: "Pune, Maharashtra", desc: "Covers the peninsular and western desert regions." },
      { name: "South Western Command", location: "Jaipur, Rajasthan", desc: "Operational readiness in state border plains of Rajasthan & Punjab." },
      { name: "Central Command", location: "Lucknow, Uttar Pradesh", desc: "Responsible for central border regions and administrative support." },
      { name: "Training Command (ARTRAC)", location: "Shimla, Himachal Pradesh", desc: "Formulates tactical and institutional training policies." }
    ],
    milestones: [
      { year: "1947", event: "Indo-Pakistani War - Securing Jammu & Kashmir borders." },
      { year: "1965", event: "Indo-Pakistani Plains Campaign - Highlighted by the Battle of Asal Uttar." },
      { year: "1971", event: "Liberation of Bangladesh - Legendary Battle of Longewala." },
      { year: "1984", event: "Operation Meghdoot - Securing the strategic Siachen Glacier." },
      { year: "1999", event: "Kargil Conflict (Operation Vijay) - High altitude ridge recaptures." }
    ],
    regiments: [
      { name: "Rajputana Rifles", info: "The oldest rifle regiment in the Indian Army, famous for its gallantry." },
      { name: "Gorkha Rifles", info: "Renowned for their raw courage, kukri blades, and battle cry 'Jai Mahakali, Ayo Gorkhali'." },
      { name: "Sikh Regiment", info: "One of the most decorated regiments in the Indian Army, with high physical standards." },
      { name: "Para (Special Forces)", info: "Elite airborne units trained for covert, rescue, and hostage-freeing actions." }
    ]
  },
  Navy: {
    title: "Indian Navy",
    motto: "Sham No Varunah (May the Lord of the Oceans be auspicious unto us)",
    description: "The maritime branch of the Indian Armed Forces. Tasked with securing the nation's maritime borders, anti-piracy patrolling in the Indian Ocean, protecting critical sea lanes of communication (SLOCs), and projection of maritime power.",
    color: "blue",
    established: "26 January 1950 (Modern form)",
    headquarters: "New Delhi",
    commands: [
      { name: "Western Naval Command", location: "Mumbai, Maharashtra", desc: "The sword arm of the Indian Navy, securing the Arabian Sea." },
      { name: "Eastern Naval Command", location: "Visakhapatnam, Andhra Pradesh", desc: "Responsible for the Bay of Bengal and regional collaborations." },
      { name: "Southern Naval Command", location: "Kochi, Kerala", desc: "The premier training command for officers and sailors." },
      { name: "Unified Command (Andaman & Nicobar)", location: "Port Blair", desc: "India's first unified tri-service command securing the Malacca Straits." }
    ],
    milestones: [
      { year: "1961", event: "Operation Vijay - Liberation of Goa, Daman & Diu from Portuguese rule." },
      { year: "1971", event: "Operation Trident - Surprise strike on Karachi harbor using missile boats." },
      { year: "1971", event: "Operation Python - Secondary strike on Karachi, securing total maritime supremacy." },
      { year: "2004", event: "Indian Ocean Tsunami Relief - Extensive regional HADR deployment." },
      { year: "2024", event: "Red Sea Anti-Piracy Ops - Rescuing merchant vessels from high-seas hijackers." }
    ],
    regiments: [
      { name: "MARCOS (Marine Commandos)", info: "The elite special operations force of the Navy, trained for sea, air, and land environments (SEAL equivalency)." },
      { name: "Naval Aviation", info: "Carrier-capable fighter squadrons (MiG-29K) and anti-submarine helicopter fleet." },
      { name: "Submarine Arm", info: "Maintains nuclear-powered SSBN and diesel-electric attack vessels." }
    ]
  },
  AirForce: {
    title: "Indian Air Force",
    motto: "Nabhah-Sprsam Diptam (Touch the Sky with Glory)",
    description: "The air arm of the Indian Armed Forces. Its primary mission is to secure Indian airspace, conduct aerial warfare during conflicts, and carry out airlifts, disaster evacuations, and strategic supply drops.",
    color: "sky",
    established: "8 October 1932",
    headquarters: "New Delhi",
    commands: [
      { name: "Western Air Command", location: "New Delhi", desc: "The largest command, securing critical northern airspace." },
      { name: "Eastern Air Command", location: "Shillong, Meghalaya", desc: "Secures the mountainous northeastern border sectors." },
      { name: "Central Air Command", location: "Prayagraj, Uttar Pradesh", desc: "Covers the central geographical belt of India." },
      { name: "Southern Air Command", location: "Thiruvananthapuram, Kerala", desc: "Responsible for peninsular and Indian Ocean skies." },
      { name: "South Western Air Command", location: "Gandhinagar, Gujarat", desc: "Secures Gujarat, Rajasthan, and western maritime airspace." },
      { name: "Training Command", location: "Bengaluru, Karnataka", desc: "Directs flying and technical training institutes." },
      { name: "Maintenance Command", location: "Nagpur, Maharashtra", desc: "Manages major overhaul, repair, and parts logistics." }
    ],
    milestones: [
      { year: "1948", event: "Kashmir Airlift - Massive troop transport directly to Srinagar airfields." },
      { year: "1965", event: "Indo-Pakistani War - Introduction of the Gnats ('Sabre Slayers')." },
      { year: "1971", event: "Tangail Airdrop - India's largest airborne paratrooper drops, speeding victory." },
      { year: "1999", event: "Operation Safed Sagar - First combat use of laser-guided bombs in high altitudes." },
      { year: "2019", event: "Balakot Air Strike - Direct precision operations on terror launchpads." }
    ],
    regiments: [
      { name: "Garud Commando Force", info: "The elite special forces unit of the IAF, specialized in airfield defense, search & rescue, and counter-terror." },
      { name: "Combat Squadrons", info: "Formations featuring Rafale, Su-30MKI, MiG-29, Mirage 2000, and LCA Tejas." },
      { name: "Airlift & Transport Wings", info: "Utilizes heavy-lifters like C-17 Globemaster III and C-130J Super Hercules." }
    ]
  }
};

export default function ServicePage({ service }: ServicePageProps) {
  // Map IAF name to its key
  const serviceKey = service === "Air Force" ? "AirForce" : service;
  const data = SERVICE_DATA[serviceKey];

  if (!data) return <div className="text-white">Loading service data...</div>;

  const colorClasses = {
    emerald: {
      border: "border-emerald-500/20",
      bg: "bg-emerald-500/10",
      text: "text-emerald-400",
      accentBg: "bg-emerald-600",
      badge: "bg-emerald-950/40 border-emerald-500/30"
    },
    blue: {
      border: "border-blue-500/20",
      bg: "bg-blue-500/10",
      text: "text-blue-400",
      accentBg: "bg-blue-600",
      badge: "bg-blue-950/40 border-blue-500/30"
    },
    sky: {
      border: "border-sky-500/20",
      bg: "bg-sky-500/10",
      text: "text-sky-400",
      accentBg: "bg-sky-600",
      badge: "bg-sky-950/40 border-sky-500/30"
    }
  }[data.color];

  return (
    <div className="space-y-8 animate-fade-in" id={`${data.title.toLowerCase().replace(" ", "-")}-view`}>
      {/* Header Profile */}
      <div className={`p-6 md:p-8 rounded-sm bg-slate-950 border ${colorClasses.border} shadow-none relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-slate-900/20 rounded-full blur-2xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3 uppercase font-sans">
              <Shield size={28} className={colorClasses.text} />
              <span>{data.title}</span>
            </h1>
            <div className={`inline-block px-3 py-1 rounded-sm border ${colorClasses.badge} text-xs font-mono font-medium ${colorClasses.text}`}>
              MOTTO: {data.motto.toUpperCase()}
            </div>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed pt-2">
              {data.description}
            </p>
          </div>
          <div className="p-4 rounded-sm bg-[#0f172a] border border-slate-900 flex flex-col gap-2 min-w-[220px] text-[11px] font-mono">
            <div className="flex justify-between border-b border-slate-900/50 pb-1">
              <span className="text-slate-500 uppercase">ESTABLISHED:</span>
              <span className="text-white font-bold">{data.established.toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 uppercase">HEADQUARTERS:</span>
              <span className="text-white font-bold">{data.headquarters.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Commands & Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Commands and HQ (Key exam topic) */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono tracking-widest text-slate-500 flex items-center gap-2 uppercase">
            <MapPin size={15} className={colorClasses.text} />
            <span>Command Structures & Headquarters</span>
          </h2>
          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
            {data.commands.map((cmd, idx) => (
              <div key={idx} className="p-4 rounded-sm bg-[#0f172a] border border-slate-900 hover:border-slate-800 transition-colors">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-100">{cmd.name}</h3>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm ${colorClasses.bg} ${colorClasses.text} border border-sky-500/10`}>
                    {cmd.location.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{cmd.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Milestones */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono tracking-widest text-slate-500 flex items-center gap-2 uppercase">
            <Flame size={15} className={colorClasses.text} />
            <span>Key Historical Milestones</span>
          </h2>
          <div className="p-6 rounded-sm bg-[#0f172a] border border-slate-900 relative">
            <div className="absolute left-9 top-8 bottom-8 w-0.5 bg-slate-800"></div>
            <div className="space-y-6">
              {data.milestones.map((mil, idx) => (
                <div key={idx} className="flex gap-4 items-start relative z-10">
                  <div className={`w-8 h-8 rounded-sm flex items-center justify-center font-mono text-[10px] font-bold ${colorClasses.bg} ${colorClasses.text} border border-slate-800 shrink-0`}>
                    {mil.year}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Campaign / Deployment</span>
                    <p className="text-xs text-slate-200 font-bold uppercase tracking-wide">{mil.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Elite Regiments and Formations */}
      <div className="space-y-4">
        <h2 className="text-xs font-mono tracking-widest text-slate-500 flex items-center gap-2 uppercase">
          <Award size={15} className={colorClasses.text} />
          <span>Premier Regiments & Wings (Educational Focus)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.regiments.map((reg, idx) => (
            <div key={idx} className="p-5 rounded-sm bg-[#0f172a] border border-slate-900 hover:bg-slate-900/60 transition-all flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2 border-b border-slate-900 pb-2">
                  <Star size={14} className="text-sky-400" />
                  <h3 className="font-bold text-xs uppercase tracking-wider text-white">{reg.name}</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{reg.info}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NDA/CDS Exam Tips card */}
      <div className="p-6 rounded-sm bg-slate-950 border border-sky-500/10 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex gap-4 items-start">
          <div className="p-3 rounded-sm bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <BookOpen size={20} />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-white uppercase text-xs tracking-wider">Syllabus Guidance for {data.title.toUpperCase()}</h3>
            <p className="text-xs text-slate-400 max-w-2xl">
              NDA and CDS exam papers frequently question the locations of different commands and their respective headquarters, historical years of operational deployments, and indigenous production of capital weapon platforms.
            </p>
          </div>
        </div>
        <div className="px-4 py-2 rounded-sm bg-sky-500/10 border border-sky-500/20 text-[11px] font-mono text-sky-400 tracking-wider">
          COMMAND MATCHING IS A 100% RECURRING UPSC TOPIC!
        </div>
      </div>
    </div>
  );
}
