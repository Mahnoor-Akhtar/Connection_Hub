import { GraduationCap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const footerLinks = [
  {
    title: "Platform",
    links: [
      { label: "Universities", href: "/universities" },
      { label: "Programs", href: "/universities" },
      { label: "Rankings", href: "/universities" },
      { label: "Reviews", href: "/#reviews" },
      { label: "Scholarships", href: "/admissions" },
    ],
  },
  {
    title: "Provinces",
    links: [
      { label: "Punjab", href: "/universities?province=Punjab" },
      { label: "Sindh", href: "/universities?province=Sindh" },
      { label: "KPK", href: "/universities?province=KPK" },
      { label: "Balochistan", href: "/universities?province=Balochistan" },
      { label: "Islamabad", href: "/universities?province=Islamabad" },
      { label: "AJK", href: "/universities?province=AJK" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "Smart Finder", href: "/smart-finder" },
      { label: "Admissions Hub", href: "/admissions" },
      { label: "Community", href: "/community" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign In", href: "/sign-in" },
      { label: "Sign Up", href: "/sign-up" },
    ],
  },
];

const Footer = () => {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (window.location.pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/");
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 300);
      }
    } else {
      navigate(href);
    }
  };

  return (
    <footer id="contact" className="bg-[hsl(160,30%,12%)] dark:bg-[hsl(160,20%,8%)] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">ConnectionHub</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Connecting students to their future — one university at a time.
              Pakistan's most trusted university platform.
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-semibold mb-4 text-sm">{group.title}</h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleClick(e, link.href)}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © 2025 ConnectionHub. All rights reserved.
          </p>
          <p className="text-sm text-white/40">
            Made with ❤️ for Pakistani students
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
