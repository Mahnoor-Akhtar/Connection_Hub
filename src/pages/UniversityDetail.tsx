import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import {
  Star, MapPin, ArrowLeft, Globe, Phone, Mail, Calendar, Users, BookOpen,
  Award, Building2, GraduationCap, Microscope, Home, Bus, Coffee, Trophy,
  Shield, Clock, CheckCircle2, ExternalLink, Heart,
  Briefcase, TrendingUp, Landmark, FlaskConical, Network
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { type UniversityProfile } from "@/data/universityProfiles";
import { getUniversityProfile } from "@/data/profileGenerator";
import { subCampusData } from "@/data/subCampuses";
import SubCampuses from "@/components/SubCampuses";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const UniversityDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const uni = id ? getUniversityProfile(id) : null;
  const campusInfo = id ? subCampusData[id] : undefined;

  if (!uni) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 text-center">
          <Building2 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">University not found</h1>
          <p className="text-muted-foreground mb-6">The university profile you're looking for doesn't exist yet.</p>
          <button onClick={() => navigate("/universities")} className="px-6 py-3 rounded-xl hero-gradient text-primary-foreground font-medium">
            Browse All Universities
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-28 pb-12 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-primary-foreground/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-primary-foreground/10 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.button
            onClick={() => navigate("/universities")}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Universities
          </motion.button>

          <div className="flex flex-col lg:flex-row items-start gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-24 h-24 lg:w-28 lg:h-28 rounded-2xl bg-primary-foreground flex items-center justify-center shadow-2xl"
            >
              <span className="text-4xl lg:text-5xl font-bold text-primary">{uni.shortName.charAt(0)}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex-1"
            >
              <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-primary-foreground mb-2">
                {uni.name}
              </h1>
              <p className="text-xl text-primary-foreground/80 font-medium mb-4">{uni.shortName}</p>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="flex items-center gap-1.5 text-primary-foreground/90 text-sm">
                  <MapPin className="w-4 h-4" /> {uni.city}, {uni.province}
                </span>
                <span className="flex items-center gap-1.5 text-primary-foreground/90 text-sm">
                  <Calendar className="w-4 h-4" /> Est. {uni.established}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold gold-gradient text-foreground">
                  HEC {uni.hecRank}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-foreground/20 text-primary-foreground">
                  {uni.type}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`w-5 h-5 ${s <= Math.floor(uni.rating) ? "fill-secondary text-secondary" : "text-primary-foreground/30"}`} />
                  ))}
                </div>
                <span className="text-primary-foreground font-bold text-lg">{uni.rating}</span>
                <span className="text-primary-foreground/70 text-sm">({uni.totalReviews.toLocaleString()} reviews)</span>
              </div>
            </motion.div>
          </div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8"
          >
            {[
              { icon: BookOpen, label: "Programs", value: uni.stats.programs },
              { icon: Users, label: "Faculty", value: uni.stats.faculty },
              { icon: GraduationCap, label: "Students", value: uni.stats.students.toLocaleString() },
              { icon: Microscope, label: "Research Papers", value: uni.stats.researchPapers.toLocaleString() },
              { icon: Briefcase, label: "Alumni", value: `${(uni.stats.alumni / 1000).toFixed(0)}K+` },
            ].map((stat) => (
              <div key={stat.label} className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <stat.icon className="w-5 h-5 text-secondary mx-auto mb-1" />
                <p className="text-2xl font-bold text-primary-foreground">{stat.value}</p>
                <p className="text-xs text-primary-foreground/70">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4 flex flex-wrap gap-6 text-sm">
          <a href={uni.website} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <Globe className="w-4 h-4" /> {uni.website.replace("https://", "").replace("http://", "")}
            <ExternalLink className="w-3 h-3" />
          </a>
          <span className="flex items-center gap-2 text-muted-foreground"><Phone className="w-4 h-4" /> {uni.phone}</span>
          <span className="flex items-center gap-2 text-muted-foreground"><Mail className="w-4 h-4" /> {uni.email}</span>
          <span className="flex items-center gap-2 text-muted-foreground"><MapPin className="w-4 h-4" /> {uni.address}</span>
        </div>
      </section>

      {/* Main Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted/50 p-1.5 rounded-xl mb-8">
              {[
                { value: "overview", label: "Overview", icon: Building2 },
                { value: "programs", label: "Programs", icon: BookOpen },
                { value: "admissions", label: "Admissions", icon: GraduationCap },
                { value: "campus", label: "Campus Life", icon: Home },
                { value: "research", label: "Research", icon: FlaskConical },
                { value: "reviews", label: "Reviews", icon: Star },
                { value: "alumni", label: "Alumni", icon: Users },
                ...(campusInfo ? [{ value: "sub-campuses", label: "Sub-Campuses", icon: Network }] : []),
              ].map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value} className="flex items-center gap-1.5 text-xs sm:text-sm px-3 py-2 rounded-lg data-[state=active]:hero-gradient data-[state=active]:text-primary-foreground">
                  <tab.icon className="w-3.5 h-3.5" /> {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* OVERVIEW */}
            <TabsContent value="overview">
              <div className="grid lg:grid-cols-3 gap-8">
                <motion.div {...fadeUp} className="lg:col-span-2 space-y-8">
                  <div className="bg-card rounded-2xl p-8 border border-border/30 shadow-sm">
                    <h2 className="text-2xl font-bold mb-4 text-foreground">About {uni.shortName}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">{uni.about}</p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-accent/50">
                        <h4 className="font-semibold text-sm text-accent-foreground mb-1">Vision</h4>
                        <p className="text-xs text-muted-foreground">{uni.vision}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-accent/50">
                        <h4 className="font-semibold text-sm text-accent-foreground mb-1">Mission</h4>
                        <p className="text-xs text-muted-foreground">{uni.mission}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-card rounded-2xl p-8 border border-border/30 shadow-sm">
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-foreground"><Award className="w-6 h-6 text-secondary" /> Key Achievements</h2>
                    <div className="space-y-3">
                      {uni.achievements.map((a, i) => (
                        <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-start gap-3 p-3 rounded-xl hover:bg-accent/30 transition-colors">
                          <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                          <span className="text-sm text-muted-foreground">{a}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
                <motion.div {...fadeUp} className="space-y-6">
                  <div className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                    <h3 className="font-bold mb-4 text-foreground">Rankings</h3>
                    <div className="space-y-3">
                      {Object.entries(uni.rankings).map(([key, val]) => (
                        <div key={key} className="flex items-center gap-3 p-3 rounded-xl bg-accent/30">
                          <Trophy className="w-5 h-5 text-secondary shrink-0" />
                          <div><p className="text-xs text-muted-foreground uppercase">{key}</p><p className="text-sm font-semibold text-foreground">{val}</p></div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                    <h3 className="font-bold mb-3 text-foreground">Quick Facts</h3>
                    <div className="space-y-2 text-sm">
                      {[
                        ["Vice Chancellor", uni.vc],
                        ["Accreditation", uni.accreditation],
                        ["Type", uni.type],
                        ["Schools", `${uni.schools.length} Schools, ${uni.stats.programs} Programs`],
                      ].map(([label, value]) => (
                        <div key={label} className="flex justify-between py-2 border-b border-border/50 last:border-0">
                          <span className="text-muted-foreground">{label}</span>
                          <span className="font-medium text-foreground text-right text-xs max-w-[180px]">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </TabsContent>

            {/* PROGRAMS */}
            <TabsContent value="programs">
              <div className="space-y-6">
                {uni.schools.map((school, si) => (
                  <motion.div key={school.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: si * 0.1 }} className="bg-card rounded-2xl border border-border/30 shadow-sm overflow-hidden">
                    <div className="p-6 hero-gradient">
                      <h3 className="text-lg font-bold text-primary-foreground flex items-center gap-2"><Landmark className="w-5 h-5" /> {school.name}</h3>
                      <p className="text-primary-foreground/70 text-sm mt-1">{school.programs.length} Programs Offered</p>
                    </div>
                    <div className="p-6">
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {school.programs.map((prog) => (
                          <div key={prog.name} className="p-4 rounded-xl border border-border/30 hover:border-primary/30 hover:bg-accent/20 transition-all duration-300 group cursor-pointer">
                            <h4 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors mb-2">{prog.name}</h4>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {prog.duration}</span>
                              {prog.credits > 0 && <span>{prog.credits} credits</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* ADMISSIONS */}
            <TabsContent value="admissions">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <motion.div {...fadeUp} className="bg-card rounded-2xl p-6 border border-primary/30 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-foreground">Admission Status</h2>
                      <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-primary/10 text-primary">{uni.admissions.status}</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div className="p-3 rounded-xl bg-accent/30"><p className="text-muted-foreground text-xs">Deadline</p><p className="font-semibold text-foreground">{uni.admissions.deadline}</p></div>
                      <div className="p-3 rounded-xl bg-accent/30"><p className="text-muted-foreground text-xs">Entry Test</p><p className="font-semibold text-foreground">{uni.admissions.entryTest}</p></div>
                    </div>
                  </motion.div>
                  <motion.div {...fadeUp} className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                    <h2 className="text-xl font-bold mb-4 text-foreground">Fee Structure</h2>
                    <div className="space-y-3">
                      {Object.entries(uni.admissions.feeStructure).map(([key, val]) => (
                        <div key={key} className="flex justify-between py-3 border-b border-border/50 last:border-0">
                          <span className="text-sm text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                          <span className="text-sm font-semibold text-foreground">{val}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                  <motion.div {...fadeUp} className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                    <h2 className="text-xl font-bold mb-4 text-foreground">Required Documents</h2>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {uni.admissions.documents.map((doc) => (
                        <div key={doc} className="flex items-center gap-2 p-2 text-sm text-muted-foreground"><CheckCircle2 className="w-4 h-4 text-primary shrink-0" />{doc}</div>
                      ))}
                    </div>
                  </motion.div>
                </div>
                <div className="space-y-6">
                  <div className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                    <h3 className="font-bold mb-4 text-foreground flex items-center gap-2"><TrendingUp className="w-5 h-5 text-primary" /> Merit History</h3>
                    <div className="space-y-3">
                      {uni.admissions.meritHistory.map((m) => (
                        <div key={m.year} className="flex justify-between items-center p-3 rounded-xl bg-accent/30">
                          <span className="font-medium text-sm text-foreground">{m.year}</span>
                          <span className="text-sm font-bold text-primary">{m.aggregate}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                    <h3 className="font-bold mb-4 text-foreground flex items-center gap-2"><Heart className="w-5 h-5 text-destructive" /> Scholarships</h3>
                    <div className="space-y-3">
                      {uni.admissions.scholarships.map((s) => (
                        <div key={s.name} className="p-3 rounded-xl border border-border/30">
                          <p className="font-semibold text-sm text-foreground">{s.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">{s.type} — {s.coverage}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* CAMPUS LIFE */}
            <TabsContent value="campus">
              <div className="grid lg:grid-cols-2 gap-8">
                <motion.div {...fadeUp} className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-foreground"><Home className="w-5 h-5 text-primary" /> Hostels</h2>
                  {(["boys", "girls"] as const).map((type) => {
                    const h = uni.campusLife.hostel[type];
                    return (
                      <div key={type} className="p-4 rounded-xl bg-accent/20 mb-3 last:mb-0">
                        <h4 className="font-semibold text-sm capitalize text-foreground mb-2">{type} Hostel</h4>
                        <p className="text-xs text-muted-foreground mb-2">Capacity: {h.capacity} | Fee: {h.fee}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {h.amenities.map((a) => (<span key={a} className="text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground">{a}</span>))}
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
                <motion.div {...fadeUp} className="space-y-6">
                  <div className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                    <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-foreground"><Bus className="w-5 h-5 text-primary" /> Transport</h2>
                    <p className="text-sm text-muted-foreground">{uni.campusLife.transport}</p>
                  </div>
                  <div className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                    <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-foreground"><Coffee className="w-5 h-5 text-primary" /> Dining</h2>
                    <div className="flex flex-wrap gap-2">{uni.campusLife.dining.map((d) => (<span key={d} className="text-xs px-3 py-1.5 rounded-full bg-accent text-accent-foreground">{d}</span>))}</div>
                  </div>
                </motion.div>
                <motion.div {...fadeUp} className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-foreground"><Trophy className="w-5 h-5 text-secondary" /> Sports</h2>
                  <div className="grid grid-cols-2 gap-2">{uni.campusLife.sports.map((s) => (<div key={s} className="flex items-center gap-2 p-2 text-sm text-muted-foreground"><Shield className="w-3.5 h-3.5 text-primary" /> {s}</div>))}</div>
                </motion.div>
                <motion.div {...fadeUp} className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-foreground"><Users className="w-5 h-5 text-primary" /> Societies & Clubs</h2>
                  <div className="flex flex-wrap gap-2">{uni.campusLife.societies.map((s) => (<span key={s} className="text-xs px-3 py-1.5 rounded-full border border-border/50 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer">{s}</span>))}</div>
                </motion.div>
                <motion.div {...fadeUp} className="lg:col-span-2 bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-foreground"><Calendar className="w-5 h-5 text-primary" /> Major Events</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {uni.campusLife.events.map((e) => (<div key={e.name} className="p-4 rounded-xl bg-accent/20 hover:bg-accent/40 transition-colors"><h4 className="font-semibold text-sm text-foreground mb-1">{e.name}</h4><p className="text-xs text-muted-foreground">{e.description}</p></div>))}
                  </div>
                </motion.div>
              </div>
            </TabsContent>

            {/* RESEARCH */}
            <TabsContent value="research">
              <div className="space-y-8">
                <motion.div {...fadeUp} className="grid sm:grid-cols-3 gap-4">
                  <div className="stat-card text-center"><p className="text-3xl font-bold text-primary">{uni.research.stats.totalPublications.toLocaleString()}</p><p className="text-sm text-muted-foreground">Total Publications</p></div>
                  <div className="stat-card text-center"><p className="text-3xl font-bold text-primary">{uni.research.stats.internationalCollaborations}+</p><p className="text-sm text-muted-foreground">International Collaborations</p></div>
                  <div className="stat-card text-center"><p className="text-lg font-bold text-primary">{uni.research.stats.hIndex}</p><p className="text-sm text-muted-foreground">Faculty H-Index</p></div>
                </motion.div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {uni.research.centers.map((center, i) => (
                    <motion.div key={center.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300">
                      <FlaskConical className="w-8 h-8 text-primary mb-3" />
                      <h3 className="font-bold text-sm text-foreground mb-2">{center.name}</h3>
                      <p className="text-xs text-muted-foreground">{center.focus}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* REVIEWS */}
            <TabsContent value="reviews">
              <div className="space-y-6">
                <motion.div {...fadeUp} className="bg-card rounded-2xl p-8 border border-border/30 shadow-sm text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (<Star key={s} className={`w-8 h-8 ${s <= Math.floor(uni.rating) ? "fill-secondary text-secondary" : "text-border"}`} />))}
                  </div>
                  <p className="text-4xl font-bold text-foreground">{uni.rating} / 5.0</p>
                  <p className="text-muted-foreground">Based on {uni.totalReviews.toLocaleString()} student reviews</p>
                </motion.div>
                <div className="space-y-4">
                  {uni.reviews.map((review, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div><p className="font-bold text-foreground">{review.author}</p><p className="text-xs text-muted-foreground">{review.program} • {review.year}</p></div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (<Star key={s} className={`w-4 h-4 ${s <= Math.floor(review.rating) ? "fill-secondary text-secondary" : "text-border"}`} />))}
                          <span className="ml-1 text-sm font-semibold text-foreground">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{review.text}</p>
                      <div className="flex gap-4 text-xs">
                        <span className="text-primary">✓ Pros: {review.pros}</span>
                        <span className="text-destructive">✗ Cons: {review.cons}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* ALUMNI */}
            <TabsContent value="alumni">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {uni.notableAlumni.map((alum, i) => (
                  <motion.div key={alum.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card rounded-2xl p-6 border border-border/30 shadow-sm hover:shadow-lg transition-all duration-300">
                    <div className="w-14 h-14 rounded-full hero-gradient flex items-center justify-center text-primary-foreground font-bold text-xl mb-4">{alum.name.charAt(0)}</div>
                    <h3 className="font-bold text-foreground mb-1">{alum.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{alum.role}</p>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-accent text-accent-foreground">Class of {alum.year}</span>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* SUB-CAMPUSES */}
            {campusInfo && (
              <TabsContent value="sub-campuses">
                <SubCampuses
                  mainCampusName={campusInfo.mainCampusName}
                  subCampuses={campusInfo.subCampuses}
                  mainContactEmail={uni.email}
                  mainWebsite={uni.website}
                />
              </TabsContent>
            )}
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default UniversityDetail;
