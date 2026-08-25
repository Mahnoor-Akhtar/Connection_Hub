import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Cpu, Stethoscope, Scale, Briefcase, Palette, FlaskConical } from "lucide-react";
import { useNavigate } from "react-router-dom";

const programs = [
  { name: "Computer Science", icon: Cpu, count: 180, growth: "+24%" },
  { name: "MBBS / Medical", icon: Stethoscope, count: 95, growth: "+18%" },
  { name: "Artificial Intelligence", icon: FlaskConical, count: 45, growth: "+62%" },
  { name: "Business / MBA", icon: Briefcase, count: 160, growth: "+12%" },
  { name: "Law / LLB", icon: Scale, count: 65, growth: "+15%" },
  { name: "Design & Arts", icon: Palette, count: 55, growth: "+20%" },
];

const TrendingPrograms = () => {
  const navigate = useNavigate();

  const handleProgramClick = (programName: string) => {
    navigate(`/universities?search=${encodeURIComponent(programName)}`);
  };

  return (
    <section id="programs" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-badge mb-4 inline-flex">
            <BookOpen className="w-4 h-4" />
            Trending Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Most Searched <span className="text-gradient-gold">Programs</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the programs students are most interested in this month
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => handleProgramClick(prog.name)}
              className="stat-card group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <prog.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <span className="text-xs font-semibold text-primary bg-accent px-2.5 py-1 rounded-full">
                  {prog.growth}
                </span>
              </div>
              <h3 className="font-bold text-lg text-foreground mb-1">{prog.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{prog.count} universities offering</p>
              <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Explore <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingPrograms;
