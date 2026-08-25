import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const provinces = [
  { name: "Punjab", universities: 82, color: "from-primary/10 to-primary/5" },
  { name: "Sindh", universities: 53, color: "from-secondary/20 to-secondary/5" },
  { name: "KPK", universities: 38, color: "from-primary/10 to-accent" },
  { name: "Islamabad", universities: 28, color: "from-primary/15 to-primary/5" },
  { name: "Balochistan", universities: 12, color: "from-secondary/15 to-secondary/5" },
  { name: "AJK", universities: 8, color: "from-accent to-muted" },
  { name: "Gilgit-Baltistan", universities: 4, color: "from-primary/10 to-accent" },
];

const ProvinceExplorer = () => {
  const navigate = useNavigate();

  const handleProvinceClick = (provinceName: string) => {
    navigate(`/universities?province=${encodeURIComponent(provinceName)}`);
  };

  return (
    <section id="provinces" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-badge mb-4 inline-flex">
            <MapPin className="w-4 h-4" />
            Explore by Region
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Universities Across <span className="text-gradient-primary">Pakistan</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover institutions in every province and territory
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {provinces.map((province, i) => (
            <motion.div
              key={province.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => handleProvinceClick(province.name)}
              className={`province-card group cursor-pointer ${i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${province.color} opacity-50`} />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className={`font-bold text-foreground mb-1 ${i === 0 ? "text-2xl lg:text-3xl" : "text-xl"}`}>
                  {province.name}
                </h3>
                <p className="text-muted-foreground text-sm">
                  <span className="font-semibold text-primary">{province.universities}</span> universities
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProvinceExplorer;
