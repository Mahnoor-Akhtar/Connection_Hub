import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap, ArrowRight, ArrowLeft, Sparkles, MapPin, Star,
  BookOpen, Wallet, Building2, CheckCircle2, RotateCcw, Trophy,
  Home as HomeIcon, Bus, Heart, ChevronRight, Target, Zap
} from "lucide-react";
import { universities, type University } from "@/data/universities";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fields = [
  "Computer Science", "Engineering", "Business / MBA", "Medical / MBBS",
  "Law", "Economics", "Arts & Design", "Education",
  "Mathematics", "Physics", "Biology", "Pharmacy",
  "Architecture", "Social Sciences", "Any Field"
];

const fieldToPrograms: Record<string, string[]> = {
  "Computer Science": ["CS", "AI", "Software Eng.", "Data Science"],
  "Engineering": ["Engineering", "Civil", "Electrical", "Mechanical", "Chemical", "EE", "Mining", "Textile Eng.", "Nuclear Eng.", "Electronics", "Petroleum"],
  "Business / MBA": ["MBA", "BBA", "Business", "Management Sciences", "Accounting", "Finance", "Accounting & Finance"],
  "Medical / MBBS": ["MBBS", "Medicine", "Nursing", "Pharmacy"],
  "Law": ["Law", "LLB", "LLM"],
  "Economics": ["Economics"],
  "Arts & Design": ["Fine Arts", "Architecture", "Fashion Design", "Communication Design", "Liberal Arts"],
  "Education": ["Education"],
  "Mathematics": ["Mathematics"],
  "Physics": ["Physics"],
  "Biology": ["Biology", "Environmental Science"],
  "Pharmacy": ["Pharmacy"],
  "Architecture": ["Architecture"],
  "Social Sciences": ["Political Science", "History", "Sociology", "Islamic Studies", "Urdu"],
  "Any Field": [],
};

const cityOptions = [
  "Any City", "Lahore", "Karachi", "Islamabad", "Peshawar",
  "Quetta", "Faisalabad", "Multan", "Rawalpindi", "Sialkot",
  "Gujranwala", "Gujrat", "Bahawalpur", "Sargodha", "Sahiwal",
  "Dera Ghazi Khan", "Rahim Yar Khan", "Mianwali", "Jhang", "Okara",
  "Gilgit", "Skardu", "Muzaffarabad", "Mirpur", "Kotli",
  "Jamshoro", "Hyderabad", "Sukkur", "Nawabshah", "Khairpur",
  "Mardan", "Swat", "Swabi", "Mansehra", "Haripur", "Kohat",
  "Bannu", "Dera Ismail Khan", "Chitral", "Taxila", "Wah Cantt",
  "Topi", "Turbat", "Loralai", "Other"
];

const budgetOptions = [
  { label: "Under PKR 50K/year", description: "Government subsidized", max: 50000 },
  { label: "PKR 50K – 150K/year", description: "Affordable mid-range", max: 150000 },
  { label: "PKR 150K – 300K/year", description: "Premium public/private", max: 300000 },
  { label: "PKR 300K+/year", description: "Top-tier private", max: Infinity },
  { label: "No budget limit", description: "Show all options", max: Infinity },
];

type WizardData = {
  examType: string;
  marks: string;
  totalMarks: string;
  field: string;
  city: string;
  budget: number;
  preferences: string[];
};

const initialData: WizardData = {
  examType: "",
  marks: "",
  totalMarks: "",
  field: "",
  city: "Any City",
  budget: -1,
  preferences: [],
};

const TOTAL_STEPS = 5;

const SmartFinder = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<WizardData>(initialData);
  const [showResults, setShowResults] = useState(false);

  const percentage = useMemo(() => {
    const m = parseFloat(data.marks);
    const t = parseFloat(data.totalMarks);
    if (!m || !t || t === 0) return 0;
    return Math.round((m / t) * 100);
  }, [data.marks, data.totalMarks]);

  const recommendations = useMemo(() => {
    if (!showResults) return [];

    let matches = [...universities];

    // Filter by field
    if (data.field && data.field !== "Any Field") {
      const programKeys = fieldToPrograms[data.field] || [];
      if (programKeys.length > 0) {
        matches = matches.filter((u) =>
          u.programs.some((p) => programKeys.some((pk) => p.toLowerCase().includes(pk.toLowerCase())))
        );
      }
    }

    // Filter by city
    if (data.city && data.city !== "Any City" && data.city !== "Other") {
      matches = matches.filter((u) =>
        u.city.toLowerCase().includes(data.city.toLowerCase()) || u.city === "Multiple Cities"
      );
    }

    // Filter by budget
    if (data.budget >= 0 && budgetOptions[data.budget]?.max !== Infinity) {
      const maxBudget = budgetOptions[data.budget].max;
      matches = matches.filter((u) => u.feeMin <= maxBudget);
    }

    // Filter by preferences
    if (data.preferences.includes("hostel")) matches = matches.filter((u) => u.hostel);
    if (data.preferences.includes("transport")) matches = matches.filter((u) => u.transport);
    if (data.preferences.includes("scholarship")) matches = matches.filter((u) => u.scholarship);

    // Score-based sorting
    matches.sort((a, b) => {
      let scoreA = a.rating * 20;
      let scoreB = b.rating * 20;
      if (a.hecRank === "W1") scoreA += 30; else if (a.hecRank === "W2") scoreA += 20; else if (a.hecRank === "W3") scoreA += 10;
      if (b.hecRank === "W1") scoreB += 30; else if (b.hecRank === "W2") scoreB += 20; else if (b.hecRank === "W3") scoreB += 10;
      if (a.scholarship) scoreA += 10;
      if (b.scholarship) scoreB += 10;
      return scoreB - scoreA;
    });

    // Eligibility tag
    return matches.slice(0, 8).map((u) => {
      let eligibility: "high" | "medium" | "low" = "medium";
      if (percentage >= 80 && (u.hecRank === "W1" || u.hecRank === "W2")) eligibility = "high";
      else if (percentage >= 70) eligibility = percentage >= 75 && u.hecRank !== "W1" ? "high" : "medium";
      else if (percentage < 60) eligibility = u.hecRank === "W1" ? "low" : "medium";
      return { ...u, eligibility };
    });
  }, [showResults, data, percentage]);

  const canProceed = () => {
    switch (step) {
      case 0: return data.examType && data.marks && data.totalMarks && percentage > 0 && percentage <= 100;
      case 1: return !!data.field;
      case 2: return !!data.city;
      case 3: return data.budget >= 0;
      case 4: return true;
      default: return false;
    }
  };

  const next = () => {
    if (step < TOTAL_STEPS - 1) setStep(step + 1);
    else { setShowResults(true); }
  };

  const prev = () => {
    if (showResults) { setShowResults(false); return; }
    if (step > 0) setStep(step - 1);
  };

  const reset = () => {
    setData(initialData);
    setStep(0);
    setShowResults(false);
  };

  const togglePref = (p: string) => {
    setData((d) => ({
      ...d,
      preferences: d.preferences.includes(p) ? d.preferences.filter((x) => x !== p) : [...d.preferences, p],
    }));
  };

  const progressPercent = showResults ? 100 : ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-8 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-64 h-64 rounded-full bg-primary-foreground/20 blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-primary-foreground/10 blur-3xl animate-float-delayed" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" /> Smart University Finder
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-3">
              Find Your Perfect University
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-xl mx-auto">
              Answer a few questions and we'll recommend the best universities matched to your profile
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span>{showResults ? "Results" : `Step ${step + 1} of ${TOTAL_STEPS}`}</span>
            <span>{Math.round(progressPercent)}% complete</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full hero-gradient rounded-full"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Wizard Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <AnimatePresence mode="wait">
            {!showResults ? (
              <motion.div
                key={`step-${step}`}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
              >
                {/* Step 0: Marks */}
                {step === 0 && (
                  <StepCard
                    icon={GraduationCap}
                    title="What are your marks?"
                    subtitle="Enter your most recent exam results so we can gauge eligibility"
                  >
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Exam Type</label>
                        <div className="flex flex-wrap gap-2">
                          {["FSc / F.A.", "A-Levels", "Matric", "O-Levels", "DAE"].map((t) => (
                            <button
                              key={t}
                              onClick={() => setData({ ...data, examType: t })}
                              className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-300 ${
                                data.examType === t
                                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                                  : "border-border text-muted-foreground hover:border-primary/30 hover:bg-accent"
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">Marks Obtained</label>
                          <input
                            type="number"
                            value={data.marks}
                            onChange={(e) => setData({ ...data, marks: e.target.value })}
                            placeholder="e.g. 920"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-lg"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">Total Marks</label>
                          <input
                            type="number"
                            value={data.totalMarks}
                            onChange={(e) => setData({ ...data, totalMarks: e.target.value })}
                            placeholder="e.g. 1100"
                            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-lg"
                          />
                        </div>
                      </div>

                      {percentage > 0 && percentage <= 100 && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-3 p-4 rounded-xl bg-accent/50"
                        >
                          <div className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold text-primary-foreground ${
                            percentage >= 80 ? "hero-gradient" : percentage >= 60 ? "gold-gradient" : "bg-muted"
                          }`}>
                            {percentage}%
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">
                              {percentage >= 80 ? "Excellent!" : percentage >= 70 ? "Good score!" : percentage >= 60 ? "Decent score" : "You have options!"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {percentage >= 80
                                ? "You're eligible for top-tier universities"
                                : percentage >= 70
                                ? "You qualify for most universities"
                                : percentage >= 60
                                ? "Several great universities match your profile"
                                : "We'll find the best universities for your score"}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </StepCard>
                )}

                {/* Step 1: Field */}
                {step === 1 && (
                  <StepCard
                    icon={BookOpen}
                    title="What do you want to study?"
                    subtitle="Choose your preferred field of study"
                  >
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {fields.map((f) => (
                        <button
                          key={f}
                          onClick={() => setData({ ...data, field: f })}
                          className={`px-4 py-3 rounded-xl text-sm font-medium border text-left transition-all duration-300 ${
                            data.field === f
                              ? "border-primary bg-primary text-primary-foreground shadow-md"
                              : "border-border text-muted-foreground hover:border-primary/30 hover:bg-accent"
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </StepCard>
                )}

                {/* Step 2: City */}
                {step === 2 && (
                  <StepCard
                    icon={MapPin}
                    title="Where would you like to study?"
                    subtitle="Choose your preferred city or location"
                  >
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {cityOptions.map((c) => (
                        <button
                          key={c}
                          onClick={() => setData({ ...data, city: c })}
                          className={`px-4 py-3 rounded-xl text-sm font-medium border text-left transition-all duration-300 ${
                            data.city === c
                              ? "border-primary bg-primary text-primary-foreground shadow-md"
                              : "border-border text-muted-foreground hover:border-primary/30 hover:bg-accent"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </StepCard>
                )}

                {/* Step 3: Budget */}
                {step === 3 && (
                  <StepCard
                    icon={Wallet}
                    title="What's your annual budget?"
                    subtitle="This helps us find universities within your range"
                  >
                    <div className="space-y-3">
                      {budgetOptions.map((b, i) => (
                        <button
                          key={i}
                          onClick={() => setData({ ...data, budget: i })}
                          className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border text-left transition-all duration-300 ${
                            data.budget === i
                              ? "border-primary bg-primary/5 shadow-md"
                              : "border-border hover:border-primary/30 hover:bg-accent/30"
                          }`}
                        >
                          <div>
                            <p className={`font-semibold text-sm ${data.budget === i ? "text-primary" : "text-foreground"}`}>
                              {b.label}
                            </p>
                            <p className="text-xs text-muted-foreground">{b.description}</p>
                          </div>
                          {data.budget === i && <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />}
                        </button>
                      ))}
                    </div>
                  </StepCard>
                )}

                {/* Step 4: Preferences */}
                {step === 4 && (
                  <StepCard
                    icon={Target}
                    title="Any specific preferences?"
                    subtitle="Optional — select what matters to you (you can skip this)"
                  >
                    <div className="grid sm:grid-cols-2 gap-3">
                      {[
                        { key: "hostel", icon: HomeIcon, label: "Hostel Required", desc: "On-campus accommodation" },
                        { key: "transport", icon: Bus, label: "Transport Available", desc: "University shuttle service" },
                        { key: "scholarship", icon: Heart, label: "Scholarships", desc: "Financial aid available" },
                        { key: "topRanked", icon: Trophy, label: "Top Ranked Only", desc: "HEC W1 category only" },
                      ].map((pref) => (
                        <button
                          key={pref.key}
                          onClick={() => togglePref(pref.key)}
                          className={`flex items-center gap-3 px-4 py-4 rounded-xl border text-left transition-all duration-300 ${
                            data.preferences.includes(pref.key)
                              ? "border-primary bg-primary/5 shadow-md"
                              : "border-border hover:border-primary/30 hover:bg-accent/30"
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            data.preferences.includes(pref.key) ? "hero-gradient text-primary-foreground" : "bg-muted text-muted-foreground"
                          }`}>
                            <pref.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-foreground">{pref.label}</p>
                            <p className="text-xs text-muted-foreground">{pref.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </StepCard>
                )}

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8">
                  <button
                    onClick={prev}
                    disabled={step === 0}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={next}
                    disabled={!canProceed()}
                    className="flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-medium hero-gradient text-primary-foreground hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg"
                  >
                    {step === TOTAL_STEPS - 1 ? (
                      <>Find Universities <Sparkles className="w-4 h-4" /></>
                    ) : (
                      <>Next <ArrowRight className="w-4 h-4" /></>
                    )}
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Results */
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Summary */}
                <div className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                      <Zap className="w-5 h-5 text-secondary" /> Your Profile
                    </h2>
                    <button onClick={reset} className="flex items-center gap-1.5 text-xs text-primary hover:underline">
                      <RotateCcw className="w-3.5 h-3.5" /> Start Over
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {[
                      { label: "Score", value: `${percentage}%` },
                      { label: "Exam", value: data.examType },
                      { label: "Field", value: data.field },
                      { label: "City", value: data.city },
                      { label: "Budget", value: data.budget >= 0 ? budgetOptions[data.budget].label.split("/")[0] : "Any" },
                    ].map((item) => (
                      <div key={item.label} className="p-3 rounded-xl bg-accent/30 text-center">
                        <p className="text-xs text-muted-foreground">{item.label}</p>
                        <p className="font-semibold text-sm text-foreground truncate">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Results Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground">
                    {recommendations.length > 0
                      ? `${recommendations.length} Universities Recommended`
                      : "No exact matches found"}
                  </h2>
                  <button onClick={prev} className="text-sm text-primary hover:underline flex items-center gap-1">
                    <ArrowLeft className="w-4 h-4" /> Adjust Filters
                  </button>
                </div>

                {recommendations.length === 0 ? (
                  <div className="text-center py-16 bg-card rounded-2xl border border-border/30">
                    <Building2 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">Try broadening your preferences or budget range</p>
                    <button onClick={reset} className="px-6 py-2.5 rounded-xl hero-gradient text-primary-foreground text-sm font-medium">
                      Start Over
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {recommendations.map((uni, i) => (
                      <motion.div
                        key={uni.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="bg-card rounded-2xl border border-border/30 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
                      >
                        <div className="flex flex-col sm:flex-row">
                          {/* Rank Badge */}
                          <div className="sm:w-20 flex items-center justify-center py-4 sm:py-0 hero-gradient">
                            <span className="text-2xl font-bold text-primary-foreground">#{i + 1}</span>
                          </div>

                          <div className="flex-1 p-5">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0">
                                  {uni.shortName.charAt(0)}
                                </div>
                                <div>
                                  <h3 className="font-bold text-foreground">{uni.shortName}</h3>
                                  <p className="text-xs text-muted-foreground">{uni.name}</p>
                                </div>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                uni.eligibility === "high"
                                  ? "bg-primary/10 text-primary"
                                  : uni.eligibility === "medium"
                                  ? "gold-gradient text-foreground"
                                  : "bg-destructive/10 text-destructive"
                              }`}>
                                {uni.eligibility === "high" ? "High Match" : uni.eligibility === "medium" ? "Good Match" : "Competitive"}
                              </span>
                            </div>

                            <div className="flex items-center gap-4 mb-3 flex-wrap text-sm">
                              <span className="flex items-center gap-1 text-muted-foreground">
                                <MapPin className="w-3.5 h-3.5" /> {uni.city}
                              </span>
                              <span className="flex items-center gap-1 text-muted-foreground">
                                <Star className="w-3.5 h-3.5 fill-secondary text-secondary" /> {uni.rating} ({uni.reviews.toLocaleString()})
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                                HEC {uni.hecRank}
                              </span>
                              <span className="text-xs text-muted-foreground">{uni.category} • {uni.feeRange}</span>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-4">
                              {uni.programs.slice(0, 5).map((p) => (
                                <span key={p} className="text-[10px] px-2 py-0.5 rounded-lg bg-muted text-muted-foreground">{p}</span>
                              ))}
                            </div>

                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => uni.detailUrl ? navigate(uni.detailUrl) : navigate("/universities")}
                                className="px-5 py-2 rounded-xl border border-primary/20 text-primary text-xs font-medium hover:bg-accent transition-all flex items-center gap-1.5"
                              >
                                View Details <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                              <div className="flex gap-2 text-xs text-muted-foreground">
                                {uni.hostel && <span className="flex items-center gap-1"><HomeIcon className="w-3 h-3" /> Hostel</span>}
                                {uni.scholarship && <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> Scholarships</span>}
                                {uni.transport && <span className="flex items-center gap-1"><Bus className="w-3 h-3" /> Transport</span>}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                <div className="text-center mt-10">
                  <button
                    onClick={() => navigate("/universities")}
                    className="px-8 py-3 rounded-xl border border-primary/20 text-primary font-medium text-sm hover:bg-accent transition-all"
                  >
                    Browse All Universities →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const StepCard = ({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) => (
  <div className="bg-card rounded-2xl p-8 border border-border/30 shadow-sm">
    <div className="flex items-center gap-3 mb-2">
      <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center">
        <Icon className="w-5 h-5 text-primary-foreground" />
      </div>
      <div>
        <h2 className="text-xl font-bold text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
    <div className="mt-6">{children}</div>
  </div>
);

export default SmartFinder;
