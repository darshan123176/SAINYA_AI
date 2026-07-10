import React from "react";
import { Info, Shield, Award, BookOpen, Heart, AlertTriangle, ExternalLink } from "lucide-react";

export default function About() {
  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto" id="about-view">
      {/* Header Profile */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2">
          <Info className="text-amber-500" size={28} />
          <span>About SainyaAI Study Platform</span>
        </h1>
        <p className="text-sm text-slate-400">
          Learn about our mission, regulatory scope, and study guidelines designed for future officers.
        </p>
      </div>

      {/* Main Educational Mission */}
      <div className="p-6 bg-slate-900 border border-slate-850 rounded-xl space-y-4 shadow-lg">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Award size={18} className="text-amber-500" />
          <span>Our Educational Purpose</span>
        </h2>
        <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
          <p>
            <strong>SainyaAI</strong> is a specialized, interactive full-stack learning platform engineered solely for <strong>military history education, national security structure studies, and UPSC Defence Exams preparation</strong> (including the National Defence Academy (NDA), Combined Defence Services (CDS), Air Force Common Admission Test (AFCAT), and Territorial Army (TA) entries).
          </p>
          <p>
            By consolidating tri-service command indices, weapons directories, and interactive study toolsets, we aim to inspire and educate civilian candidates preparing to join the Indian Armed Forces under the Ministry of Defence.
          </p>
        </div>
      </div>

      {/* Safety & Compliance Declaration (Crucial for Defence Apps) */}
      <div className="p-6 bg-slate-900/40 border border-amber-500/15 rounded-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Shield size={18} className="text-amber-500 animate-pulse" />
          <span>Security & Compliance Protocols</span>
        </h2>
        <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
          <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-lg flex gap-3 items-start text-amber-400">
            <AlertTriangle className="shrink-0 mt-0.5" size={16} />
            <div className="space-y-1">
              <span className="font-bold uppercase tracking-wider block text-[10px] font-mono">Strict Safety Bound:</span>
              <p className="text-xs leading-normal">
                SainyaAI strictly utilizes publicly available publications, government armaments declarations, and historical books. It contains <strong>zero classified operational intelligence, secure troop deployment coordinates, or tactical weapon configurations</strong>.
              </p>
            </div>
          </div>
          <p>
            Our backend AI model (Gemini-3.5-Flash) is pre-configured with rigid system-prompt constraints. It will politely decline any requests regarding active tactical plans, offensive weapon hacking, or troop locations, reinforcing safe and compliant study standards.
          </p>
        </div>
      </div>

      {/* NDA / CDS Syllabus Mapping */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-slate-900/20 border border-slate-800 space-y-3">
          <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
            <BookOpen size={16} className="text-emerald-400" />
            <span>CDS Syllabus Guide</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-400 leading-normal pl-4 list-disc">
            <li>Locations of command headquarters (matched with coordinates/towns).</li>
            <li>Operational histories of wartime events (1947, 1965, 1971, 1999 conflicts).</li>
            <li>Structure of rank hierarchy equivalencies across the Army, Navy, and Air Force.</li>
            <li>Indigenous development profiles (DRDO, HAL, MDL, GRSE projects).</li>
          </ul>
        </div>

        <div className="p-6 rounded-xl bg-slate-900/20 border border-slate-800 space-y-3">
          <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
            <BookOpen size={16} className="text-sky-400" />
            <span>General Knowledge Tips</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-400 leading-normal pl-4 list-disc">
            <li>Identify the sequence of gallantry awards (Param Vir Chakra, Maha Vir Chakra, Vir Chakra).</li>
            <li>Study peacetime awards (Ashoka Chakra, Kirti Chakra, Shaurya Chakra).</li>
            <li>Differentiate aircraft wings: Interceptor vs transport wings.</li>
            <li>Understand ballistic nuclear triads and sea protection vectors.</li>
          </ul>
        </div>
      </div>

      {/* Useful exam links */}
      <div className="p-6 rounded-xl bg-slate-900 border border-slate-850 space-y-3">
        <h3 className="font-bold text-sm text-white">Official UPSC Study Reference Pages</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <a
            href="https://www.upsc.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-950 border border-slate-850 hover:border-slate-700 rounded-lg flex items-center justify-between text-slate-300 hover:text-white transition-all"
          >
            <span>UPSC Official Portal</span>
            <ExternalLink size={12} className="text-slate-500" />
          </a>
          <a
            href="https://joinindianarmy.nic.in"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-950 border border-slate-850 hover:border-slate-700 rounded-lg flex items-center justify-between text-slate-300 hover:text-white transition-all"
          >
            <span>Join Indian Army Careers</span>
            <ExternalLink size={12} className="text-slate-500" />
          </a>
        </div>
      </div>

      {/* Heartfelt design sign-off */}
      <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 font-mono">
        <span>SainyaAI Platform</span>
        <Heart size={10} className="text-red-500 fill-red-500" />
        <span>Dedicated to the Armed Forces</span>
      </div>
    </div>
  );
}
