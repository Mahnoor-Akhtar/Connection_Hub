import { motion } from "framer-motion";
import { MapPin, Phone, Mail, BookOpen, Users, Building2, ExternalLink, Info } from "lucide-react";
import { type SubCampus } from "@/data/subCampuses";

interface SubCampusesProps {
  mainCampusName: string;
  subCampuses: SubCampus[];
  mainContactEmail: string;
  mainWebsite: string;
}

const SubCampuses = ({ mainCampusName, subCampuses, mainContactEmail, mainWebsite }: SubCampusesProps) => {
  return (
    <div className="space-y-6">
      {/* Info banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-primary/5 border border-primary/20 rounded-2xl p-5 flex items-start gap-3"
      >
        <Info className="w-5 h-5 text-primary mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-medium text-foreground mb-1">
            Sub-campuses of {mainCampusName}
          </p>
          <p className="text-xs text-muted-foreground">
            For complete course details, fee structures, and admission requirements, please contact the main campus at{" "}
            <a href={`mailto:${mainContactEmail}`} className="text-primary hover:underline">{mainContactEmail}</a>
            {" "}or visit{" "}
            <a href={mainWebsite} target="_blank" rel="noreferrer" className="text-primary hover:underline inline-flex items-center gap-0.5">
              the official website <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>
      </motion.div>

      {/* Sub-campus cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {subCampuses.map((campus, i) => (
          <motion.div
            key={campus.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-2xl border border-border/30 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 overflow-hidden"
          >
            {/* Campus header */}
            <div className="hero-gradient px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-primary-foreground">{campus.name}</h3>
                  <p className="text-xs text-primary-foreground/70 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {campus.city}, {campus.province}
                  </p>
                </div>
              </div>
            </div>

            {/* Campus body */}
            <div className="p-5 space-y-4">
              {/* Address & contact */}
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-xs text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary" />
                  <span>{campus.address}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Phone className="w-3.5 h-3.5 shrink-0 text-primary" />
                  <span>{campus.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Mail className="w-3.5 h-3.5 shrink-0 text-primary" />
                  <a href={`mailto:${campus.email}`} className="hover:text-primary transition-colors">{campus.email}</a>
                </div>
              </div>

              {/* Stats row */}
              {(campus.established || campus.students) && (
                <div className="flex gap-3">
                  {campus.established && (
                    <div className="flex-1 text-center p-2 rounded-lg bg-accent/30">
                      <p className="text-xs text-muted-foreground">Est.</p>
                      <p className="text-sm font-bold text-foreground">{campus.established}</p>
                    </div>
                  )}
                  {campus.students && (
                    <div className="flex-1 text-center p-2 rounded-lg bg-accent/30">
                      <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Users className="w-3 h-3" /> Students</p>
                      <p className="text-sm font-bold text-foreground">{campus.students.toLocaleString()}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Programs */}
              <div>
                <p className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-primary" /> Available Programs
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {campus.programs.map((prog) => (
                    <span key={prog} className="text-[11px] px-2.5 py-1 rounded-full bg-accent text-accent-foreground">
                      {prog}
                    </span>
                  ))}
                </div>
              </div>

              {/* Note */}
              {campus.note && (
                <p className="text-[11px] text-muted-foreground italic bg-accent/20 rounded-lg p-2">
                  ℹ️ {campus.note}
                </p>
              )}

              {/* Contact main campus CTA */}
              <div className="pt-2 border-t border-border/30">
                <a
                  href={`mailto:${mainContactEmail}?subject=Inquiry about ${campus.name}`}
                  className="text-xs text-primary hover:underline font-medium flex items-center gap-1"
                >
                  <Mail className="w-3 h-3" /> Contact main campus for full details
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SubCampuses;
