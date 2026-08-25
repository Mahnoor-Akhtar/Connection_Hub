import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap, Clock, Trophy, Heart, Search, Filter, Calendar,
  MapPin, ChevronRight, AlertCircle, CheckCircle2, Timer, ArrowRight,
  FileText, Award, TrendingUp, BookOpen, ExternalLink, X
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { admissions, meritLists, scholarships, type AdmissionStatus } from "@/data/admissions";

const statusConfig: Record<AdmissionStatus, { label: string; color: string; icon: typeof Clock }> = {
  open: { label: "Open Now", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
  "closing-soon": { label: "Closing Soon", color: "bg-amber-100 text-amber-700 border-amber-200", icon: AlertCircle },
  closed: { label: "Closed", color: "bg-red-100 text-red-700 border-red-200", icon: X },
  upcoming: { label: "Upcoming", color: "bg-blue-100 text-blue-700 border-blue-200", icon: Clock },
};

const tabs = [
  { id: "admissions", label: "Admissions", icon: GraduationCap },
  { id: "merit", label: "Merit Lists", icon: Trophy },
  { id: "scholarships", label: "Scholarships", icon: Heart },
] as const;

type Tab = typeof tabs[number]["id"];

function useCountdown(deadline: string) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(t);
  }, []);
  const diff = new Date(deadline).getTime() - now;
  if (diff <= 0) return { days: 0, hours: 0, expired: true };
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  return { days, hours, expired: false };
}

function CountdownBadge({ deadline }: { deadline: string }) {
  const { days, hours, expired } = useCountdown(deadline);
  if (expired) return <span className="text-xs text-destructive font-medium">Deadline passed</span>;
  return (
    <div className="flex items-center gap-1.5 text-xs font-medium">
      <Timer className="w-3.5 h-3.5 text-primary" />
      <span className="text-foreground">{days}d {hours}h remaining</span>
    </div>
  );
}

const AdmissionsHub = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("admissions");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<AdmissionStatus | "all">("all");
  const [provinceFilter, setProvinceFilter] = useState("all");
  const [meritYear, setMeritYear] = useState(2025);
  const [scholarshipType, setScholarshipType] = useState("all");

  const filteredAdmissions = useMemo(() => {
    return admissions.filter((a) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || a.universityName.toLowerCase().includes(q) || a.shortName.toLowerCase().includes(q) || a.programs.some((p) => p.toLowerCase().includes(q));
      const matchesStatus = statusFilter === "all" || a.status === statusFilter;
      const matchesProvince = provinceFilter === "all" || a.province === provinceFilter;
      return matchesSearch && matchesStatus && matchesProvince;
    });
  }, [search, statusFilter, provinceFilter]);

  const filteredMerit = useMemo(() => {
    return meritLists.filter((m) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || m.universityName.toLowerCase().includes(q) || m.program.toLowerCase().includes(q);
      return matchesSearch && m.year === meritYear;
    });
  }, [search, meritYear]);

  const filteredScholarships = useMemo(() => {
    return scholarships.filter((s) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || s.name.toLowerCase().includes(q) || s.provider.toLowerCase().includes(q);
      const matchesType = scholarshipType === "all" || s.type === scholarshipType;
      return matchesSearch && matchesType;
    });
  }, [search, scholarshipType]);

  const openCount = admissions.filter((a) => a.status === "open").length;
  const closingSoonCount = admissions.filter((a) => a.status === "closing-soon").length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-12 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-64 h-64 rounded-full bg-primary-foreground/20 blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-primary-foreground/10 blur-3xl animate-float-delayed" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-4">
              <Calendar className="w-4 h-4" /> Admissions Hub
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              Admissions & Scholarships
            </h1>
            <p className="text-primary-foreground/70 text-lg mb-8">
              Track live admission statuses, explore merit lists, and discover scholarship opportunities across Pakistan
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-5 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10">
                <p className="text-2xl font-bold text-primary-foreground">{openCount}</p>
                <p className="text-xs text-primary-foreground/60">Open Admissions</p>
              </div>
              <div className="px-5 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10">
                <p className="text-2xl font-bold text-secondary">{closingSoonCount}</p>
                <p className="text-xs text-primary-foreground/60">Closing Soon</p>
              </div>
              <div className="px-5 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10">
                <p className="text-2xl font-bold text-primary-foreground">{scholarships.length}</p>
                <p className="text-xs text-primary-foreground/60">Scholarships</p>
              </div>
              <div className="px-5 py-3 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10">
                <p className="text-2xl font-bold text-primary-foreground">{meritLists.length}</p>
                <p className="text-xs text-primary-foreground/60">Merit Records</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tabs + Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Tab bar */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSearch(""); }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "hero-gradient text-primary-foreground shadow-md"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search + filters */}
          <div className="flex flex-wrap gap-3 mb-8">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  activeTab === "admissions" ? "Search universities or programs..." :
                  activeTab === "merit" ? "Search university or program..." :
                  "Search scholarships..."
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {activeTab === "admissions" && (
              <>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as AdmissionStatus | "all")}
                  className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="all">All Statuses</option>
                  <option value="open">Open</option>
                  <option value="closing-soon">Closing Soon</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="closed">Closed</option>
                </select>
                <select
                  value={provinceFilter}
                  onChange={(e) => setProvinceFilter(e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="all">All Provinces</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Sindh">Sindh</option>
                  <option value="KPK">KPK</option>
                  <option value="Balochistan">Balochistan</option>
                  <option value="Islamabad">Islamabad</option>
                </select>
              </>
            )}

            {activeTab === "merit" && (
              <select
                value={meritYear}
                onChange={(e) => setMeritYear(Number(e.target.value))}
                className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value={2025}>2025</option>
                <option value={2024}>2024</option>
              </select>
            )}

            {activeTab === "scholarships" && (
              <select
                value={scholarshipType}
                onChange={(e) => setScholarshipType(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="all">All Types</option>
                <option value="Need-Based">Need-Based</option>
                <option value="Merit-Based">Merit-Based</option>
                <option value="Sports">Sports</option>
                <option value="Government">Government</option>
                <option value="International">International</option>
              </select>
            )}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            {/* ADMISSIONS TAB */}
            {activeTab === "admissions" && (
              <motion.div key="admissions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                {filteredAdmissions.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground">
                    <GraduationCap className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No admissions found matching your criteria</p>
                  </div>
                ) : (
                  filteredAdmissions.map((a, i) => {
                    const cfg = statusConfig[a.status];
                    const StatusIcon = cfg.icon;
                    return (
                      <motion.div
                        key={`${a.universityId}-${a.semester}`}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className="p-5 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex flex-col md:flex-row md:items-start gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <h3 className="font-bold text-foreground text-lg">{a.shortName}</h3>
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg.color}`}>
                                <StatusIcon className="w-3 h-3" /> {cfg.label}
                              </span>
                              {a.entryTestRequired && (
                                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-accent text-accent-foreground border border-border">
                                  Entry Test
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{a.universityName}</p>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-3">
                              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {a.city}</span>
                              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {a.semester}</span>
                              <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> Deadline: {new Date(a.deadline).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {a.programs.slice(0, 5).map((p) => (
                                <span key={p} className="px-2 py-0.5 rounded-lg text-xs bg-muted text-muted-foreground">{p}</span>
                              ))}
                              {a.programs.length > 5 && (
                                <span className="px-2 py-0.5 rounded-lg text-xs bg-muted text-muted-foreground">+{a.programs.length - 5} more</span>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2 shrink-0">
                            {a.status !== "closed" && <CountdownBadge deadline={a.deadline} />}
                            <button
                              onClick={() => navigate(a.universityId ? `/university/${a.universityId}` : "/universities")}
                              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium hero-gradient text-primary-foreground hover:opacity-90 transition-all"
                            >
                              View Details <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </motion.div>
            )}

            {/* MERIT LISTS TAB */}
            {activeTab === "merit" && (
              <motion.div key="merit" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                {filteredMerit.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground">
                    <Trophy className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No merit lists found</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-border">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-muted/50">
                          <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">University</th>
                          <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Program</th>
                          <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">List Type</th>
                          <th className="text-right px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Closing Merit %</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredMerit.map((m, i) => (
                          <motion.tr
                            key={`${m.universityId}-${m.program}-${m.listType}-${i}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.03 }}
                            className="border-t border-border hover:bg-accent/30 transition-colors"
                          >
                            <td className="px-5 py-3.5">
                              <p className="font-semibold text-sm text-foreground">{m.shortName}</p>
                            </td>
                            <td className="px-5 py-3.5 text-sm text-muted-foreground">{m.program}</td>
                            <td className="px-5 py-3.5">
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                m.listType === "1st Merit" ? "bg-emerald-100 text-emerald-700" :
                                m.listType === "2nd Merit" ? "bg-blue-100 text-blue-700" :
                                m.listType === "Self-Finance" ? "bg-amber-100 text-amber-700" :
                                "bg-muted text-muted-foreground"
                              }`}>
                                {m.listType}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <span className={`text-sm font-bold ${
                                m.closingMerit >= 90 ? "text-primary" :
                                m.closingMerit >= 80 ? "text-foreground" :
                                "text-muted-foreground"
                              }`}>
                                {m.closingMerit}%
                              </span>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            )}

            {/* SCHOLARSHIPS TAB */}
            {activeTab === "scholarships" && (
              <motion.div key="scholarships" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid gap-4 md:grid-cols-2">
                {filteredScholarships.length === 0 ? (
                  <div className="col-span-full text-center py-16 text-muted-foreground">
                    <Heart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No scholarships found</p>
                  </div>
                ) : (
                  filteredScholarships.map((s, i) => (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="p-5 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-foreground text-base">{s.name}</h3>
                          <p className="text-xs text-muted-foreground">{s.provider}</p>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                          s.type === "Need-Based" ? "bg-blue-100 text-blue-700" :
                          s.type === "Merit-Based" ? "bg-emerald-100 text-emerald-700" :
                          s.type === "Sports" ? "bg-orange-100 text-orange-700" :
                          s.type === "Government" ? "bg-purple-100 text-purple-700" :
                          "bg-primary/10 text-primary"
                        }`}>
                          {s.type}
                        </span>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-start gap-2 text-sm">
                          <Award className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-foreground">{s.coverage}</span>
                        </div>
                        <div className="flex items-start gap-2 text-sm">
                          <BookOpen className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{s.eligibility}</span>
                        </div>
                        <div className="flex items-start gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">
                            Deadline: {new Date(s.deadline).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {s.universities.map((u) => (
                          <span key={u} className="px-2 py-0.5 rounded-lg text-xs bg-muted text-muted-foreground">{u}</span>
                        ))}
                      </div>

                      <CountdownBadge deadline={s.deadline} />
                    </motion.div>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AdmissionsHub;
