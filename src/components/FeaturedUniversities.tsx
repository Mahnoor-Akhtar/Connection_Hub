import { motion } from "framer-motion";
import { Star, MapPin, ArrowRight, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const universities = [
  { name: "LUMS", city: "Lahore", category: "Private", rating: 4.8, reviews: 3200, rank: "W1", trending: true, programs: ["CS", "MBA", "Economics"], detailUrl: "/university/lums" },
  { name: "NUST", city: "Islamabad", category: "Public", rating: 4.7, reviews: 4100, rank: "W1", trending: true, programs: ["Engineering", "CS", "Business"], detailUrl: "/university/nust" },
  { name: "FAST-NUCES", city: "Multiple Cities", category: "Private", rating: 4.5, reviews: 2800, rank: "W1", trending: false, programs: ["CS", "AI", "Software Eng."], detailUrl: "/university/fast" },
  { name: "Aga Khan University", city: "Karachi", category: "Private", rating: 4.9, reviews: 1500, rank: "W1", trending: false, programs: ["MBBS", "Nursing", "Research"], detailUrl: "/university/aku" },
  { name: "COMSATS", city: "Multiple Cities", category: "Public", rating: 4.3, reviews: 3600, rank: "W1", trending: true, programs: ["CS", "Telecom", "Business"], detailUrl: "/university/comsats" },
  { name: "UET Lahore", city: "Lahore", category: "Public", rating: 4.4, reviews: 2900, rank: "W1", trending: false, programs: ["Civil", "Electrical", "Mechanical"], detailUrl: "/university/uet-lahore" },
];

const FeaturedUniversities = () => {
  const navigate = useNavigate();
  return (
    <section id="universities" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-badge mb-4 inline-flex">
            <TrendingUp className="w-4 h-4" />
            Featured Universities
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Top-Ranked <span className="text-gradient-primary">Universities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore Pakistan's highest-rated universities, verified by thousands of student reviews
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni, i) => (
            <motion.div
              key={uni.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="university-card group"
            >
              {/* Color bar */}
              <div className="h-1.5 hero-gradient" />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center text-primary-foreground font-bold text-lg">
                      {uni.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                        {uni.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5" />
                        {uni.city}
                      </div>
                    </div>
                  </div>
                  {uni.trending && (
                    <span className="text-xs px-2.5 py-1 rounded-full gold-gradient text-gold-foreground font-medium">
                      Trending
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-secondary text-secondary" />
                    <span className="font-semibold text-foreground">{uni.rating}</span>
                    <span className="text-sm text-muted-foreground">({uni.reviews.toLocaleString()})</span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-accent text-accent-foreground font-medium">
                    HEC {uni.rank}
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                    {uni.category}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {uni.programs.map((p) => (
                    <span key={p} className="text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground">
                      {p}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => navigate(uni.detailUrl)}
                  className="w-full py-2.5 rounded-xl border border-primary/20 text-primary font-medium text-sm flex items-center justify-center gap-2 hover:bg-accent transition-all duration-300 group/btn"
                >
                  View Details
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button onClick={() => navigate("/universities")} className="hero-gradient text-primary-foreground px-8 py-3.5 rounded-xl font-medium flex items-center gap-2 mx-auto hover:opacity-90 transition-opacity">
            Browse All Universities <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedUniversities;
