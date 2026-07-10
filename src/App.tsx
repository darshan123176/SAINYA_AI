import React, { useState, useEffect } from "react";
import {
  Shield,
  Home as HomeIcon,
  Compass,
  MessageSquare,
  BookOpen,
  Award,
  LayoutDashboard,
  Info,
  Menu,
  X,
  ChevronRight
} from "lucide-react";

// Import sub-pages
import Home from "./components/Home";
import ServicePage from "./components/ServicePage";
import EquipmentExplorer from "./components/EquipmentExplorer";
import Chatbot from "./components/Chatbot";
import PdfModule from "./components/PdfModule";
import QuizGenerator from "./components/QuizGenerator";
import Dashboard from "./components/Dashboard";
import About from "./components/About";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>("08:42");

  // Keep live time updated for military study dashboard
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Navigation Items
  const navItems = [
    { id: "home", label: "Home", icon: HomeIcon, category: "Overview" },
    { id: "army", label: "Indian Army", icon: Shield, category: "Armed Forces" },
    { id: "navy", label: "Indian Navy", icon: Shield, category: "Armed Forces" },
    { id: "airforce", label: "Indian Air Force", icon: Shield, category: "Armed Forces" },
    { id: "explorer", label: "Equipment Explorer", icon: Compass, category: "Intelligence" },
    { id: "chatbot", label: "AI Chatbot", icon: MessageSquare, category: "AI Tools" },
    { id: "pdf", label: "PDF Study Workspace", icon: BookOpen, category: "AI Tools" },
    { id: "quiz", label: "Mock Quiz Generator", icon: Award, category: "AI Tools" },
    { id: "dashboard", label: "Analytics Dashboard", icon: LayoutDashboard, category: "Reports" },
    { id: "about", label: "About SainyaAI", icon: Info, category: "Reports" }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  // Group nav items by category to make a beautiful professional hierarchy
  const categories = ["Overview", "Armed Forces", "Intelligence", "AI Tools", "Reports"];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500/30 selection:text-white">
      {/* Mobile Header Banner */}
      <header className="lg:hidden bg-slate-950 border-b border-slate-900 px-4 py-4.5 flex justify-between items-center sticky top-0 z-50 shrink-0">
        <div className="flex items-center gap-2">
          <div className="text-xl font-extrabold tracking-tight text-sky-400">
            SAINYA<span className="text-[#f8fafc]">AI</span>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-slate-400 hover:text-white rounded-sm bg-slate-900 border border-slate-800 transition-colors cursor-pointer"
          id="btn-mobile-toggle"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 min-h-0 relative">
        {/* SIDEBAR NAVIGATION - Desktop */}
        <aside className="hidden lg:flex flex-col w-[280px] bg-slate-950 border-r border-slate-900 shrink-0 justify-between h-screen sticky top-0 overflow-y-auto">
          <div>
            {/* Platform Branding Logo */}
            <div className="padding: 40px 24px; p-10 pb-6 px-6">
              <div className="text-2xl font-extrabold tracking-tight text-sky-400">
                SAINYA<span className="text-[#f8fafc]">AI</span>
              </div>
              <div className="text-[10px] opacity-50 uppercase tracking-widest mt-1 font-mono">
                Defence Education Portal
              </div>
            </div>

            {/* Navigation links grouped by category */}
            <nav className="mt-4">
              {categories.map((cat) => (
                <div key={cat} className="mb-4">
                  <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest pl-6 mb-1 block">
                    {cat}
                  </span>
                  <div className="space-y-0.5">
                    {navItems
                      .filter((item) => item.category === cat)
                      .map((item) => {
                        const isSelected = activeTab === item.id;
                        const Icon = item.icon;

                        return (
                          <button
                            key={item.id}
                            onClick={() => handleNavClick(item.id)}
                            className={`w-full flex items-center justify-between px-6 py-3 border-l-4 text-xs font-bold uppercase tracking-wider transition-all group cursor-pointer ${
                              isSelected
                                ? "text-sky-400 bg-slate-900/60 border-sky-400 font-extrabold"
                                : "text-[#94a3b8] border-transparent hover:text-slate-100 hover:bg-slate-900/30"
                            }`}
                            id={`sidebar-btn-${item.id}`}
                          >
                            <div className="flex items-center gap-2.5">
                              <Icon size={14} className={isSelected ? "text-sky-400" : "text-[#94a3b8] group-hover:text-slate-200"} />
                              <span>{item.label}</span>
                            </div>
                            <ChevronRight
                              size={12}
                              className={`transition-transform duration-200 ${
                                isSelected ? "text-sky-400" : "text-slate-500 group-hover:translate-x-0.5 opacity-0 group-hover:opacity-100"
                              }`}
                            />
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </nav>
          </div>

          {/* Sidebar Footer credit panel */}
          <div className="p-6 border-t border-slate-900">
            <div className="text-[11px] text-slate-500 font-mono tracking-wider">SYSTEM STATUS</div>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <div className="text-[11px] font-mono text-emerald-400 tracking-wider">ENCRYPTED L0-CORE</div>
            </div>
          </div>
        </aside>

        {/* MOBILE DRAWER NAVIGATION MENU */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex" id="mobile-navigation-drawer">
            {/* Backdrop overlay */}
            <div
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            ></div>

            {/* Menu panel content */}
            <div className="relative flex flex-col w-64 bg-slate-950 border-r border-slate-900 h-full p-6 z-50">
              <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {/* Brand profile */}
                <div className="pb-4 border-b border-slate-900">
                  <div className="text-xl font-extrabold tracking-tight text-sky-400">
                    SAINYA<span className="text-[#f8fafc]">AI</span>
                  </div>
                  <div className="text-[9px] opacity-50 uppercase tracking-widest mt-1 font-mono">
                    Defence Education Portal
                  </div>
                </div>

                {/* Nav Links */}
                <nav className="space-y-4">
                  {categories.map((cat) => (
                    <div key={cat} className="space-y-1">
                      <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider pl-3 block">
                        {cat}
                      </span>
                      <div className="space-y-0.5">
                        {navItems
                          .filter((item) => item.category === cat)
                          .map((item) => {
                            const isSelected = activeTab === item.id;
                            const Icon = item.icon;

                            return (
                              <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                  isSelected
                                    ? "bg-slate-900 text-sky-400 font-extrabold border-l-2 border-sky-400"
                                    : "text-[#94a3b8] hover:text-slate-200 hover:bg-slate-900/40"
                                }`}
                                id={`mobile-btn-${item.id}`}
                              >
                                <Icon size={14} />
                                <span>{item.label}</span>
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  ))}
                </nav>
              </div>

              <div className="pt-4 border-t border-slate-900 text-[10px] text-slate-500 font-mono">
                <p>© 2026 SainyaAI Hub</p>
              </div>
            </div>
          </div>
        )}

        {/* MAIN BODY WORKSPACE SCREEN */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 bg-slate-950 custom-scrollbar relative flex flex-col gap-10">
          {/* Tactical Global Header with Realtime clock */}
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-900 pb-8 shrink-0">
            <div>
              <div className="stencil-text text-xs md:text-sm text-sky-400 mb-2">
                STRATEGIC OVERVIEW // {activeTab.toUpperCase()}_OPS
              </div>
              <h1 className="hero-text text-4xl md:text-5xl lg:text-6xl font-extrabold leading-none text-white tracking-tighter">
                DEFENCE<br />
                <span className="text-[#121926] text-stroke-94a3b8">INTEL</span> SEC
              </h1>
            </div>
            <div className="text-left md:text-right font-mono">
              <div className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                {currentTime}
              </div>
              <div className="text-[10px] opacity-50 uppercase tracking-widest mt-1">
                NEW DELHI, IN // LIVE SECURE STATUS
              </div>
            </div>
          </header>

          <div className="max-w-6xl w-full pb-12 animate-fade-in">
            {activeTab === "home" && <Home setActiveTab={handleNavClick} />}
            {activeTab === "army" && <ServicePage service="Army" />}
            {activeTab === "navy" && <ServicePage service="Navy" />}
            {activeTab === "airforce" && <ServicePage service="Air Force" />}
            {activeTab === "explorer" && <EquipmentExplorer />}
            {activeTab === "chatbot" && <Chatbot />}
            {activeTab === "pdf" && <PdfModule />}
            {activeTab === "quiz" && <QuizGenerator />}
            {activeTab === "dashboard" && <Dashboard />}
            {activeTab === "about" && <About />}
          </div>
        </main>
      </div>
    </div>
  );
}
