import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ArrowRight, Star, MapPin, BookOpen, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroCampus from "@/assets/hero-campus.jpg";

const chips = ["Public", "Private", "Medical", "Engineering", "Business", "Law", "Arts"];

const stats = [
  { value: "250+", label: "Universities" },
  { value: "50K+", label: "Reviews" },
  { value: "1M+", label: "Students" },
  { value: "7", label: "Provinces" },
];

const HeroSection = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/universities?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/universities");
    }
  };

  const handleChipClick = (chip: string) => {
    navigate(`/universities?category=${encodeURIComponent(chip)}`);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroCampus} alt="Pakistani university campus" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Decorative elements */}
      <motion.div
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-20 w-72 h-72 rounded-full bg-primary/5 blur-3xl hidden lg:block"
      />
      <motion.div
        animate={{ y: [15, -15, 15] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-32 right-40 w-48 h-48 rounded-full bg-secondary/10 blur-3xl hidden lg:block"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-badge mb-6 inline-flex">
              <Star className="w-4 h-4" />
              Pakistan's #1 University Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
          >
            Find Your University.{" "}
            <span className="text-gradient-primary">Shape Your</span>{" "}
            <span className="text-gradient-gold">Future.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed"
          >
            Explore, compare & connect with 250+ HEC-recognized universities across Pakistan.
            Reviews, rankings, programs & scholarships — all in one place.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="relative max-w-2xl mb-6"
          >
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search university, city, or program..."
              className="search-input pl-14 pr-36"
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 hero-gradient text-primary-foreground px-6 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              Search <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Smart Finder CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mb-6"
          >
            <button
              onClick={() => navigate("/smart-finder")}
              className="gold-gradient text-foreground px-6 py-3 rounded-xl font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg"
            >
              <Sparkles className="w-4 h-4" /> Find Your Perfect University — Smart Finder
            </button>
          </motion.div>

          {/* Chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-wrap gap-2 mb-12"
          >
            {chips.map((chip) => (
              <span
                key={chip}
                onClick={() => handleChipClick(chip)}
                className="chip cursor-pointer hover:bg-accent transition-colors"
              >
                {chip}
              </span>
            ))}
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="flex flex-wrap gap-8"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Floating cards on right (desktop) */}
        <div className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 space-y-4">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            onClick={() => navigate("/universities")}
            className="glass-card rounded-2xl p-4 w-64 cursor-pointer hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">Explore by Province</div>
                <div className="text-xs text-muted-foreground">7 regions covered</div>
              </div>
            </div>
            <div className="flex gap-1.5 mt-2">
              {["Punjab", "Sindh", "KPK"].map(p => (
                <span key={p} className="text-xs px-2.5 py-1 rounded-full bg-accent text-accent-foreground">{p}</span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            onClick={() => navigate("/universities")}
            className="glass-card rounded-2xl p-4 w-64 cursor-pointer hover:scale-105 transition-transform"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">Trending Programs</div>
                <div className="text-xs text-muted-foreground">Most searched this month</div>
              </div>
            </div>
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {["CS", "MBBS", "AI", "Law"].map(p => (
                <span key={p} className="text-xs px-2.5 py-1 rounded-full bg-accent text-accent-foreground">{p}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
