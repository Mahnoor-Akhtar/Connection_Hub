import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Search, SlidersHorizontal, Star, MapPin, ArrowRight, X, GitCompareArrows,
  GraduationCap, Building2, Home as HomeIcon, Bus, Heart, TrendingUp,
  ChevronDown, LayoutGrid, List, ArrowUpDown
} from "lucide-react";
import {
  universities as allUniversities,
  provinces, categories, hecRanks, feeRanges,
  type University,
} from "@/data/universities";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type SortKey = "rating" | "reviews" | "name" | "established" | "feeLow" | "feeHigh";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "rating", label: "Highest Rating" },
  { key: "reviews", label: "Most Reviews" },
  { key: "name", label: "Name (A-Z)" },
  { key: "established", label: "Oldest First" },
  { key: "feeLow", label: "Fee: Low → High" },
  { key: "feeHigh", label: "Fee: High → Low" },
];

const Universities = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [province, setProvince] = useState(searchParams.get("province") || "All Provinces");
  const [category, setCategory] = useState(searchParams.get("category") || "All Categories");
  const [hecRank, setHecRank] = useState("All Rankings");
  const [feeIdx, setFeeIdx] = useState(0);
  const [sortBy, setSortBy] = useState<SortKey>("rating");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(true);
  const [compareList, setCompareList] = useState<University[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const [quickFilters, setQuickFilters] = useState<Set<string>>(new Set());

  // Sync URL params on mount
  useEffect(() => {
    const p = searchParams.get("province");
    if (p && provinces.includes(p)) setProvince(p);
    const s = searchParams.get("search");
    if (s) setSearch(s);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const fee = feeRanges[feeIdx];
    const result = allUniversities.filter((u) => {
      if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.shortName.toLowerCase().includes(search.toLowerCase()) && !u.city.toLowerCase().includes(search.toLowerCase()) && !u.programs.some(p => p.toLowerCase().includes(search.toLowerCase())))
        return false;
      if (province !== "All Provinces" && u.province !== province) return false;
      if (category !== "All Categories" && u.category !== category) return false;
      if (hecRank !== "All Rankings" && u.hecRank !== hecRank) return false;
      if (feeIdx > 0 && (u.feeMin > fee.max || u.feeMax < fee.min)) return false;
      if (quickFilters.has("Hostel") && !u.hostel) return false;
      if (quickFilters.has("Transport") && !u.transport) return false;
      if (quickFilters.has("Scholarship") && !u.scholarship) return false;
      if (quickFilters.has("Trending") && !u.trending) return false;
      return true;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case "rating": return b.rating - a.rating;
        case "reviews": return b.reviews - a.reviews;
        case "name": return a.name.localeCompare(b.name);
        case "established": return a.established - b.established;
        case "feeLow": return a.feeMin - b.feeMin;
        case "feeHigh": return b.feeMax - a.feeMax;
        default: return 0;
      }
    });
    return result;
  }, [search, province, category, hecRank, feeIdx, sortBy, quickFilters]);

  const toggleCompare = (uni: University) => {
    setCompareList((prev) =>
      prev.find((u) => u.id === uni.id)
        ? prev.filter((u) => u.id !== uni.id)
        : prev.length < 4 ? [...prev, uni] : prev
    );
  };

  const isCompared = (id: string) => compareList.some((u) => u.id === id);

  const clearFilters = () => {
    setSearch("");
    setProvince("All Provinces");
    setCategory("All Categories");
    setHecRank("All Rankings");
    setFeeIdx(0);
    setQuickFilters(new Set());
  };

  const toggleQuickFilter = (tag: string) => {
    setQuickFilters((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  };

  const hasActiveFilters = province !== "All Provinces" || category !== "All Categories" || hecRank !== "All Rankings" || feeIdx > 0 || search || quickFilters.size > 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-12 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 rounded-full bg-primary-foreground/20 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Explore All Universities
            </h1>
            <p className="text-primary-foreground/70 text-lg mb-8">
              Search, filter, and compare {allUniversities.length}+ universities across Pakistan
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, city, or program..."
                className="search-input pl-14 pr-12"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-accent transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {hasActiveFilters && (
                  <span className="w-2 h-2 rounded-full bg-primary" />
                )}
              </button>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{filtered.length}</span> universities found
              </p>
              {hasActiveFilters && (
                <button onClick={clearFilters} className="text-xs text-primary hover:underline">
                  Clear all
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {/* Sort */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="appearance-none pl-3 pr-8 py-2 rounded-xl border border-border text-sm bg-card cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  {sortOptions.map((o) => (
                    <option key={o.key} value={o.key}>{o.label}</option>
                  ))}
                </select>
                <ArrowUpDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
              </div>

              {/* View Toggle */}
              <div className="flex rounded-xl border border-border overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-accent"} transition-colors`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-accent"} transition-colors`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Compare Button */}
              {compareList.length > 0 && (
                <button
                  onClick={() => setShowCompare(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl hero-gradient text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <GitCompareArrows className="w-4 h-4" />
                  Compare ({compareList.length})
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-8">
            {/* Filters Panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.aside
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 280 }}
                  exit={{ opacity: 0, width: 0 }}
                  className="shrink-0 overflow-hidden"
                >
                  <div className="w-[280px] space-y-5 sticky top-24">
                    {/* Province */}
                    <FilterSection label="Province">
                      <select value={province} onChange={(e) => setProvince(e.target.value)} className="filter-select">
                        {provinces.map((p) => <option key={p}>{p}</option>)}
                      </select>
                    </FilterSection>

                    {/* Category */}
                    <FilterSection label="Category">
                      <select value={category} onChange={(e) => setCategory(e.target.value)} className="filter-select">
                        {categories.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </FilterSection>

                    {/* HEC Ranking */}
                    <FilterSection label="HEC Ranking">
                      <select value={hecRank} onChange={(e) => setHecRank(e.target.value)} className="filter-select">
                        {hecRanks.map((r) => <option key={r}>{r}</option>)}
                      </select>
                    </FilterSection>

                    {/* Fee Range */}
                    <FilterSection label="Fee Range">
                      <select value={feeIdx} onChange={(e) => setFeeIdx(Number(e.target.value))} className="filter-select">
                        {feeRanges.map((f, i) => <option key={i} value={i}>{f.label}</option>)}
                      </select>
                    </FilterSection>

                    {/* Quick Filters */}
                    <FilterSection label="Quick Filters">
                      <div className="flex flex-wrap gap-2">
                        {["Hostel", "Transport", "Scholarship", "Trending"].map((tag) => (
                          <button
                            key={tag}
                            onClick={() => toggleQuickFilter(tag)}
                            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                              quickFilters.has(tag)
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border/50 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </FilterSection>
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>

            {/* University Cards */}
            <div className="flex-1 min-w-0">
              {filtered.length === 0 ? (
                <div className="text-center py-20">
                  <Building2 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No universities found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your filters or search query</p>
                  <button onClick={clearFilters} className="px-6 py-2 rounded-xl hero-gradient text-primary-foreground text-sm font-medium">
                    Clear Filters
                  </button>
                </div>
              ) : viewMode === "grid" ? (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filtered.map((uni, i) => (
                    <motion.div
                      key={uni.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.4) }}
                      className="university-card group"
                    >
                      <div className="h-1.5 hero-gradient" />
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl hero-gradient flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0">
                              {uni.shortName.charAt(0)}
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors truncate">
                                {uni.shortName}
                              </h3>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="w-3 h-3 shrink-0" /> {uni.city}
                              </div>
                            </div>
                          </div>
                          {uni.trending && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full gold-gradient text-foreground font-medium shrink-0">
                              Trending
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 mb-3 flex-wrap">
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-secondary text-secondary" />
                            <span className="font-semibold text-sm text-foreground">{uni.rating}</span>
                            <span className="text-xs text-muted-foreground">({uni.reviews.toLocaleString()})</span>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-medium">
                            HEC {uni.hecRank}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                            {uni.category}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {uni.programs.slice(0, 4).map((p) => (
                            <span key={p} className="text-[10px] px-2 py-0.5 rounded-lg bg-muted text-muted-foreground">{p}</span>
                          ))}
                          {uni.programs.length > 4 && (
                            <span className="text-[10px] px-2 py-0.5 rounded-lg bg-muted text-muted-foreground">+{uni.programs.length - 4}</span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
                          <span>{uni.feeRange}</span>
                          <span>•</span>
                          <span>Est. {uni.established}</span>
                          {uni.hostel && <><span>•</span><HomeIcon className="w-3 h-3" /></>}
                          {uni.transport && <Bus className="w-3 h-3" />}
                          {uni.scholarship && <Heart className="w-3 h-3" />}
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => navigate(uni.detailUrl || `/university/${uni.id}`)}
                            className="flex-1 py-2 rounded-xl border border-primary/20 text-primary font-medium text-xs flex items-center justify-center gap-1.5 hover:bg-accent transition-all group/btn"
                          >
                            View Details <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                          </button>
                          <button
                            onClick={() => toggleCompare(uni)}
                            className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all ${
                              isCompared(uni.id)
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border text-muted-foreground hover:border-primary/30 hover:text-primary"
                            }`}
                          >
                            <GitCompareArrows className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                /* List View */
                <div className="space-y-3">
                  {filtered.map((uni, i) => (
                    <motion.div
                      key={uni.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
                      className="bg-card rounded-xl border border-border/30 p-4 hover:shadow-lg transition-all duration-300 flex items-center gap-4"
                    >
                      <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0">
                        {uni.shortName.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-sm text-foreground truncate">{uni.name}</h3>
                          {uni.trending && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full gold-gradient text-foreground font-medium shrink-0">Trending</span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {uni.city}</span>
                          <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-secondary text-secondary" /> {uni.rating} ({uni.reviews.toLocaleString()})</span>
                          <span className="px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-medium">HEC {uni.hecRank}</span>
                          <span>{uni.category}</span>
                          <span>{uni.feeRange}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => navigate(uni.detailUrl || `/university/${uni.id}`)}
                          className="px-4 py-2 rounded-xl border border-primary/20 text-primary font-medium text-xs hover:bg-accent transition-all"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => toggleCompare(uni)}
                          className={`p-2 rounded-xl border transition-all ${
                            isCompared(uni.id)
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border text-muted-foreground hover:text-primary"
                          }`}
                        >
                          <GitCompareArrows className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Modal */}
      <AnimatePresence>
        {showCompare && compareList.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowCompare(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl shadow-2xl border border-border w-full max-w-5xl max-h-[85vh] overflow-auto"
            >
              <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between z-10">
                <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <GitCompareArrows className="w-5 h-5 text-primary" /> Compare Universities
                </h2>
                <button onClick={() => setShowCompare(false)} className="p-2 rounded-xl hover:bg-accent transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th className="text-left py-3 px-4 text-muted-foreground font-medium w-40">Parameter</th>
                      {compareList.map((uni) => (
                        <th key={uni.id} className="text-center py-3 px-4 min-w-[180px]">
                          <div className="flex flex-col items-center gap-2">
                            <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center text-primary-foreground font-bold">
                              {uni.shortName.charAt(0)}
                            </div>
                            <span className="font-bold text-foreground">{uni.shortName}</span>
                            <button
                              onClick={() => toggleCompare(uni)}
                              className="text-[10px] text-destructive hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: "City", get: (u: University) => u.city },
                      { label: "Province", get: (u: University) => u.province },
                      { label: "Category", get: (u: University) => u.category },
                      { label: "HEC Ranking", get: (u: University) => u.hecRank },
                      { label: "Rating", get: (u: University) => `${u.rating} ⭐ (${u.reviews.toLocaleString()})` },
                      { label: "Fee Range", get: (u: University) => u.feeRange },
                      { label: "Established", get: (u: University) => String(u.established) },
                      { label: "Students", get: (u: University) => u.students.toLocaleString() },
                      { label: "Hostel", get: (u: University) => u.hostel ? "✅ Yes" : "❌ No" },
                      { label: "Transport", get: (u: University) => u.transport ? "✅ Yes" : "❌ No" },
                      { label: "Scholarships", get: (u: University) => u.scholarship ? "✅ Yes" : "❌ No" },
                      { label: "Top Programs", get: (u: University) => u.programs.slice(0, 3).join(", ") },
                    ].map((row, i) => (
                      <tr key={row.label} className={i % 2 === 0 ? "bg-muted/30" : ""}>
                        <td className="py-3 px-4 font-medium text-muted-foreground">{row.label}</td>
                        {compareList.map((uni) => (
                          <td key={uni.id} className="py-3 px-4 text-center text-foreground">
                            {row.get(uni)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Compare Bar */}
      <AnimatePresence>
        {compareList.length > 0 && !showCompare && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 glass-card rounded-2xl px-6 py-3 flex items-center gap-4 shadow-2xl"
          >
            <div className="flex items-center gap-2">
              {compareList.map((u) => (
                <div key={u.id} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-xs font-medium text-accent-foreground">
                  {u.shortName}
                  <button onClick={() => toggleCompare(u)} className="hover:text-destructive">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowCompare(true)}
              className="hero-gradient text-primary-foreground px-5 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Compare Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

const FilterSection = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="bg-card rounded-xl p-4 border border-border/30">
    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">{label}</label>
    {children}
  </div>
);

export default Universities;
