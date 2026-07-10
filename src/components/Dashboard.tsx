import React, { useState, useEffect } from "react";
import { LayoutDashboard, FileText, Award, Compass, TrendingUp, RefreshCw, Trash2, Shield, Brain } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from "recharts";
import { DashboardStats } from "../types";
import { getLocalDashboardStats, deleteLocalQuizHistory } from "../data/fallbackData";

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard-stats");
      const contentType = res.headers.get("content-type");
      if (!res.ok || (contentType && contentType.includes("text/html"))) {
        throw new Error("Local dashboard fallback triggered");
      }
      const data = await res.json();
      setStats(data);
    } catch (err: any) {
      console.warn("Using SainyaAI local browser analytics store:", err);
      const localStats = getLocalDashboardStats();
      setStats(localStats);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleDeleteHistory = async (id: string) => {
    if (!confirm("Are you sure you want to remove this quiz score record?")) return;
    try {
      const res = await fetch(`/api/quiz-history/${id}`, { method: "DELETE" });
      const contentType = res.headers.get("content-type");
      if (!res.ok || (contentType && contentType.includes("text/html"))) {
        throw new Error("Local delete fallback needed");
      }
      fetchStats(); // Reload stats
    } catch (err) {
      console.warn("Deleting history record from local storage:", err);
      deleteLocalQuizHistory(id);
      fetchStats(); // Refresh local stats
    }
  };

  const COLORS = ["#10b981", "#3b82f6", "#0ea5e9"]; // Emerald, Blue, Sky

  // Prepare chart data for Recharts Pie
  const getPieData = () => {
    if (!stats || !stats.equipmentByService) return [];
    return stats.equipmentByService.map((item) => ({
      name: item.service === "Air Force" ? "Air Force" : item.service,
      value: item.count,
    }));
  };

  return (
    <div className="space-y-6 animate-fade-in" id="dashboard-view">
      {/* Header Profile */}
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2">
            <LayoutDashboard className="text-amber-500" size={28} />
            <span>SainyaAI Analytics Dashboard</span>
          </h1>
          <p className="text-sm text-slate-400">
            Monitor study metrics, track textbook uploads, and analyze CDS/NDA mock test score trends.
          </p>
        </div>
        <button
          onClick={fetchStats}
          disabled={loading}
          className="p-3 text-slate-300 hover:text-white rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer"
          title="Refresh Statistics"
          id="btn-refresh-stats"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {loading && !stats && (
        <div className="p-12 text-center text-slate-400 font-mono text-sm">
          <span className="inline-block animate-spin mr-2">⚙</span> Syncing database reports...
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-950/25 border border-red-500/20 text-red-400 text-sm rounded-lg">
          Failed to load dashboard metrics: {error}
        </div>
      )}

      {stats && (
        <div className="space-y-8">
          {/* Key Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="dashboard-metrics-grid">
            {/* Card 1: Equipment */}
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-850 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Compass size={22} />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase block">Declared Armaments</span>
                <span className="text-2xl font-black text-white">{stats.equipmentCount}</span>
                <span className="text-[10px] text-slate-400 block">Active platform profiles</span>
              </div>
            </div>

            {/* Card 2: Documents */}
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-850 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <FileText size={22} />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase block">Uploaded Books</span>
                <span className="text-2xl font-black text-white">{stats.documentsCount}</span>
                <span className="text-[10px] text-slate-400 block">Parsed PDFs in Library</span>
              </div>
            </div>

            {/* Card 3: Quiz Attempts */}
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-850 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <Award size={22} />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase block">Mock Quiz Attempts</span>
                <span className="text-2xl font-black text-white">{stats.quizCount}</span>
                <span className="text-[10px] text-slate-400 block">Practice attempts logged</span>
              </div>
            </div>

            {/* Card 4: Average Score */}
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-850 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <TrendingUp size={22} />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase block">Average Test Score</span>
                <span className="text-2xl font-black text-white">{stats.averageScorePercent}%</span>
                <span className="text-[10px] text-slate-400 block">Overall accuracy rating</span>
              </div>
            </div>
          </div>

          {/* Charts & Visualization Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="dashboard-charts-panel">
            {/* Pie Chart: Equipment Distribution */}
            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-850 space-y-4">
              <h2 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
                <Shield size={14} className="text-amber-500" />
                <span>Tracked Equipment Distribution</span>
              </h2>
              <div className="h-64">
                {getPieData().length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={getPieData()}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {getPieData().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "8px" }}
                        itemStyle={{ color: "#f8fafc" }}
                      />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex justify-center items-center h-full text-xs text-slate-500">
                    No equipment data available to plot.
                  </div>
                )}
              </div>
            </div>

            {/* Bar Chart: Syllabus Quiz Scores Summary */}
            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-850 space-y-4">
              <h2 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider flex items-center gap-1.5">
                <Brain size={14} className="text-amber-500" />
                <span>Performance Record History</span>
              </h2>
              <div className="h-64">
                {stats.recentQuizzes && stats.recentQuizzes.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[...stats.recentQuizzes].reverse()}>
                      <XAxis dataKey="title" stroke="#64748b" fontSize={10} tickLine={false} />
                      <YAxis stroke="#64748b" fontSize={10} domain={[0, 5]} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "8px" }}
                        itemStyle={{ color: "#f8fafc" }}
                      />
                      <Bar dataKey="score" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Score" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex flex-col justify-center items-center h-full text-xs text-slate-500 space-y-2">
                    <Award size={20} className="text-slate-700" />
                    <span>No quiz scores logged yet. Complete a Practice Quiz to generate plots!</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quiz Score History Ledger */}
          <div className="p-6 rounded-xl bg-slate-900 border border-slate-850 space-y-4" id="dashboard-history-ledger">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono text-amber-500">
              Recent Exam Practice Logs
            </h2>

            {stats.recentQuizzes && stats.recentQuizzes.length === 0 ? (
              <div className="text-center p-8 border border-dashed border-slate-800 rounded-lg text-xs text-slate-500">
                You haven't taken any practice quizzes yet. Go to the Quiz section to assess your general knowledge.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 font-mono border-b border-slate-800 uppercase text-[10px]">
                      <th className="p-4">Quiz Title / Topic</th>
                      <th className="p-4">Raw Score</th>
                      <th className="p-4">Accuracy</th>
                      <th className="p-4">Attempt Date</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 bg-slate-900/40">
                    {stats.recentQuizzes.map((q, index) => {
                      const percent = Math.round((q.score / q.total) * 100);
                      const accuracyColor = percent >= 80 ? "text-emerald-400" : percent >= 60 ? "text-amber-400" : "text-slate-400";

                      return (
                        <tr key={q.id || index} className="hover:bg-slate-900/80 transition-colors">
                          <td className="p-4 font-semibold text-slate-200">{q.title}</td>
                          <td className="p-4 font-mono text-slate-300">
                            {q.score} / {q.total}
                          </td>
                          <td className={`p-4 font-mono font-bold ${accuracyColor}`}>{percent}%</td>
                          <td className="p-4 text-slate-400">{new Date(q.date).toLocaleDateString()}</td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleDeleteHistory(q.id)}
                              className="p-1.5 text-slate-500 hover:text-red-400 rounded hover:bg-slate-950 transition-colors cursor-pointer"
                              title="Delete score"
                            >
                              <Trash2 size={12} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
