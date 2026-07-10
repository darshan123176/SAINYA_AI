import React, { useState, useEffect } from "react";
import { Search, Filter, Shield, Info, RotateCcw, AlertTriangle, Compass } from "lucide-react";
import { Equipment } from "../types";
import { FALLBACK_EQUIPMENT } from "../data/fallbackData";

export default function EquipmentExplorer() {
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedService, setSelectedService] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories = ["All", "Fighter Aircraft", "Armoured Vehicle", "Warship", "Submarine", "Artillery System", "Aviation"];

  const fetchEquipment = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = `/api/equipment?search=${encodeURIComponent(searchTerm)}&service=${selectedService}&category=${selectedCategory}`;
      const res = await fetch(url);
      const contentType = res.headers.get("content-type");
      if (!res.ok || (contentType && contentType.includes("text/html"))) {
        throw new Error("API endpoint not active");
      }
      const data = await res.json();
      setEquipments(data);
    } catch (err: any) {
      console.warn("Using local SainyaAI fallback equipment directory:", err);
      // Direct local filtering fallback
      let results = [...FALLBACK_EQUIPMENT];
      if (searchTerm) {
        const lowerSearch = searchTerm.toLowerCase();
        results = results.filter(eq => 
          eq.name.toLowerCase().includes(lowerSearch) ||
          eq.description.toLowerCase().includes(lowerSearch) ||
          eq.category.toLowerCase().includes(lowerSearch) ||
          eq.origin.toLowerCase().includes(lowerSearch)
        );
      }
      if (selectedService && selectedService !== "All") {
        results = results.filter(eq => eq.service === selectedService);
      }
      if (selectedCategory && selectedCategory !== "All") {
        results = results.filter(eq => eq.category === selectedCategory);
      }
      setEquipments(results);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, [searchTerm, selectedService, selectedCategory]);

  return (
    <div className="space-y-6 animate-fade-in" id="equipment-explorer-view">
      {/* Header Profile */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2 uppercase">
          <Compass className="text-sky-400" size={24} />
          <span>Capital Equipment & Platform Explorer</span>
        </h1>
        <p className="text-xs text-slate-400 uppercase tracking-wider">
          Search and examine publicly declared technical specifications and capabilities of India's prominent defence assets.
        </p>
      </div>

      {/* Filters & Search Board */}
      <div className="p-4 md:p-6 rounded-sm bg-[#0f172a] border border-slate-900 grid grid-cols-1 md:grid-cols-3 gap-4 shadow-none">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-3.5 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search platform name, stats, type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-900 text-sm text-slate-100 rounded-sm pl-9 pr-4 py-3 focus:outline-none focus:border-sky-400 transition-colors placeholder-slate-600"
            id="eq-search-input"
          />
        </div>

        {/* Service filter */}
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-slate-400 shrink-0" />
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full bg-slate-950 border border-slate-900 text-sm text-slate-100 rounded-sm px-3 py-3 focus:outline-none focus:border-sky-400 transition-colors cursor-pointer uppercase font-mono tracking-wider text-xs"
            id="eq-service-filter"
          >
            <option value="All">All Services</option>
            <option value="Army">Indian Army</option>
            <option value="Navy">Indian Navy</option>
            <option value="Air Force">Indian Air Force</option>
          </select>
        </div>

        {/* Category filter */}
        <div className="flex items-center gap-2">
          <Shield size={14} className="text-slate-400 shrink-0" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-slate-950 border border-slate-900 text-sm text-slate-100 rounded-sm px-3 py-3 focus:outline-none focus:border-sky-400 transition-colors cursor-pointer uppercase font-mono tracking-wider text-xs"
            id="eq-category-filter"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "All Categories" : cat.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid Content / Loading / Error states */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {loading && (
            <div className="p-12 text-center text-slate-400 font-mono text-sm tracking-wider uppercase">
              <span className="inline-block animate-spin mr-2">⚙</span> Fetching platform directory...
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-950/30 border border-red-500/20 text-red-400 text-xs rounded-sm flex gap-3 items-start">
              <AlertTriangle className="shrink-0 mt-0.5" size={16} />
              <span>Error loading equipment: {error}</span>
            </div>
          )}

          {!loading && !error && equipments.length === 0 && (
            <div className="p-12 border border-dashed border-slate-850 rounded-sm text-center space-y-3 bg-[#0f172a]/20">
              <p className="text-xs text-slate-500 uppercase tracking-wider">No equipment profiles found matching parameters.</p>
              <button
                onClick={() => { setSearchTerm(""); setSelectedService("All"); setSelectedCategory("All"); }}
                className="text-xs text-sky-400 hover:underline inline-flex items-center gap-1 font-mono cursor-pointer uppercase tracking-widest"
              >
                <RotateCcw size={12} />
                <span>Reset all filters</span>
              </button>
            </div>
          )}

          {!loading && !error && equipments.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="equipment-grid">
              {equipments.map((eq) => {
                const serviceColor = eq.service === "Army" ? "border-emerald-500/10 text-emerald-400" : eq.service === "Navy" ? "border-blue-500/10 text-blue-400" : "border-sky-500/10 text-sky-400";
                const isSelected = selectedEquipment?.id === eq.id;

                return (
                  <div
                    key={eq.id}
                    onClick={() => setSelectedEquipment(eq)}
                    className={`cursor-pointer group flex flex-col justify-between p-5 rounded-sm border bg-[#0f172a] transition-all ${
                      isSelected ? "border-sky-400 bg-slate-900" : "border-slate-900 hover:border-slate-800 hover:bg-slate-900/60"
                    }`}
                    id={`eq-card-${eq.id}`}
                  >
                    <div className="space-y-3">
                      {/* Badge / Tag */}
                      <div className="flex justify-between items-center">
                        <span className={`text-[10px] font-mono border px-2 py-0.5 rounded-sm ${serviceColor} uppercase tracking-wider`}>
                          {eq.service}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                          Origin: {eq.origin}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-100 group-hover:text-sky-400 transition-colors line-clamp-1">
                          {eq.name}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                          {eq.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex justify-between items-center pt-2 border-t border-slate-900/40">
                      <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">{eq.category}</span>
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-400 group-hover:translate-x-1 transition-transform">Specs &rarr;</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Selected Equipment Specifications Panel */}
        <div className="space-y-4">
          <div className="sticky top-4">
            {selectedEquipment ? (
              <div className="rounded-sm border border-slate-900 bg-[#0f172a] p-6 space-y-6 shadow-none" id="eq-details-panel">
                <div className="space-y-2 pb-4 border-b border-slate-900">
                  <h2 className="text-lg font-extrabold uppercase text-white leading-tight tracking-tight">{selectedEquipment.name}</h2>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 uppercase tracking-widest">
                      {selectedEquipment.service}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 uppercase tracking-widest">
                      {selectedEquipment.category}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-300 leading-relaxed py-1">
                  {selectedEquipment.description}
                </div>

                {/* Specs Table */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-[10px] font-bold font-mono uppercase tracking-widest text-sky-400 flex items-center gap-1">
                    <Info size={12} />
                    <span>Declared Public Specifications</span>
                  </h3>
                  <div className="rounded-sm border border-slate-900 overflow-hidden divide-y divide-slate-900 bg-slate-950/40">
                    {selectedEquipment.specifications.map((spec, i) => (
                      <div key={i} className="flex justify-between p-3 text-xs">
                        <span className="text-slate-500 font-mono text-[10px] uppercase">{spec.label}</span>
                        <span className="text-slate-200 font-bold text-right max-w-[180px] uppercase text-xs">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[9px] text-slate-500 font-mono uppercase leading-normal tracking-wide">
                  Note: Declared parameters conform to standard official publications and international armaments directories. Actual tactical modifications or classified performance stats are not disclosed.
                </p>
              </div>
            ) : (
              <div className="p-8 border border-dashed border-slate-850 rounded-sm text-center text-slate-500 flex flex-col justify-center items-center h-64 space-y-2 bg-[#0f172a]/10">
                <Shield size={24} className="text-slate-700 animate-pulse" />
                <p className="text-xs uppercase tracking-wider leading-relaxed">Select a platform from the explorer grid to study its technical parameter specifications.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
