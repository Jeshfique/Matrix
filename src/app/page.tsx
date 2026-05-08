"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Zap, Settings, Shield, Phone, Mail, MapPin,
  ChevronDown, Menu, X, ArrowRight,
  Bolt, Factory, Eye, Flame,
  Building2, GraduationCap, PenTool, Sun,
  Wrench, Users, Award, Target, Lightbulb, Globe,
  CheckCircle, Star, Gauge, Download, Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

// ─── Navigation ───────────────────────────────────────────
function Navigation({ activePage, onPageChange }: { activePage: number; onPageChange: (p: number) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const pages = [
    { label: "Home", icon: Bolt, id: "hero" },
    { label: "About", icon: Users, id: "about" },
    { label: "Services", icon: Settings, id: "services" },
    { label: "Clients", icon: Briefcase, id: "clients" },
    { label: "Gallery", icon: Eye, id: "gallery" },
    { label: "Contact", icon: Phone, id: "contact" },
  ];

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/matrix-engineers-brochure.pdf";
    link.download = "Matrix-Engineers-Company-Profile.pdf";
    link.click();
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? "bg-black/80 backdrop-blur-xl border-b border-cyan-500/20" : "bg-black/40 backdrop-blur-sm"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onPageChange(0)}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-black" />
            </div>
            <div className="leading-tight">
              <span className="text-lg sm:text-xl font-bold tracking-wider block text-cyan-400">MATRIX</span>
              <span className="text-[10px] sm:text-xs text-white/40 tracking-widest">ENGINEERS LTD.</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-0.5">
            {pages.map((page, i) => (
              <button
                key={i}
                onClick={() => onPageChange(i)}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-all ${
                  activePage === i ? "text-cyan-400 bg-cyan-500/15 border border-cyan-500/30" : "text-white/70 hover:text-white hover:bg-white/5"
                }`}>
                <span className="flex items-center gap-1.5">
                  <page.icon className="w-3.5 h-3.5" />
                  {page.label}
                </span>
              </button>
            ))}
            <button
              onClick={handleDownload}
              className="ml-2 flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-cyan-500 to-cyan-600 text-black hover:from-cyan-400 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105"
            >
              <Download className="w-3.5 h-3.5" />
              Brochure
            </button>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button onClick={handleDownload} className="text-cyan-400 hover:text-cyan-300 p-2" title="Download Brochure">
              <Download className="w-5 h-5" />
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-white/80 hover:text-cyan-400 p-2">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-black/90 backdrop-blur-xl border-t border-cyan-500/20">
          <div className="px-4 py-3 space-y-1">
            {pages.map((page, i) => (
              <button
                key={i}
                onClick={() => { onPageChange(i); setMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activePage === i ? "bg-cyan-500/15 text-cyan-400" : "text-white/70 hover:bg-white/5"
                }`}>
                <page.icon className="w-5 h-5" />
                {page.label}
              </button>
            ))}
            <button
              onClick={() => { handleDownload(); setMenuOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold bg-gradient-to-r from-cyan-500 to-cyan-600 text-black mt-2"
            >
              <Download className="w-5 h-5" />
              Download Brochure
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Section Background ───────────────────────────────────
function SectionBG({ image, reverse }: { image: string; reverse?: boolean }) {
  return (
    <div className="absolute inset-0">
      <div
        className={`absolute inset-0 ${reverse ? "animate-kenburns-reverse" : "animate-kenburns"}`}
        style={{ backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black/90" />
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  );
}

// ─── 3D Rotating Cube (CSS only) ─────────────────────────
function RotatingCube() {
  return (
    <div className="relative w-36 h-36 sm:w-48 sm:h-48 mx-auto mb-8 perspective-1000">
      <div className="w-full h-full animate-spin-slow" style={{ transformStyle: "preserve-3d" }}>
        {[
          { rot: "rotateY(0deg)", tz: "3.5rem" },
          { rot: "rotateY(90deg)", tz: "3.5rem" },
          { rot: "rotateY(180deg)", tz: "3.5rem" },
          { rot: "rotateY(270deg)", tz: "3.5rem" },
          { rot: "rotateX(90deg)", tz: "3.5rem" },
          { rot: "rotateX(-90deg)", tz: "3.5rem" },
        ].map((face, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm rounded-xl"
            style={{ transform: `${face.rot} translateZ(${face.tz})`, backfaceVisibility: "hidden" }}
          >
            <span className="text-cyan-400/60 text-3xl sm:text-4xl font-black">
              {["M", "E", "L", "⚙", "⚡", "🛡"][i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Electric Particles (lightweight CSS, deterministic) ──
// Pre-computed particle positions to guarantee server/client match
const PARTICLE_DATA = [
  {l:72,t:14,d:2.3,dur:5.1,o:0.55},{l:38,t:87,d:4.1,dur:3.8,o:0.42},{l:55,t:33,d:0.8,dur:6.2,o:0.71},
  {l:11,t:61,d:3.5,dur:4.4,o:0.38},{l:84,t:4,d:1.2,dur:5.9,o:0.63},{l:29,t:48,d:4.8,dur:3.2,o:0.47},
  {l:66,t:79,d:0.5,dur:6.6,o:0.74},{l:43,t:22,d:2.9,dur:4.7,o:0.36},{l:91,t:56,d:3.8,dur:5.3,o:0.59},
  {l:17,t:93,d:1.6,dur:3.5,o:0.44},{l:74,t:38,d:4.4,dur:6.1,o:0.68},{l:5,t:71,d:2.1,dur:4.1,o:0.51},
  {l:59,t:16,d:0.3,dur:5.7,o:0.33},{l:33,t:84,d:3.2,dur:3.9,o:0.62},{l:81,t:47,d:4.6,dur:6.4,o:0.46},
  {l:22,t:29,d:1.9,dur:4.5,o:0.73},{l:48,t:66,d:0.7,dur:5.5,o:0.39},{l:95,t:11,d:3.6,dur:3.3,o:0.57},
  {l:14,t:52,d:2.7,dur:6.3,o:0.41},{l:69,t:88,d:4.3,dur:4.8,o:0.66},
];

function ElectricParticles() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
      {PARTICLE_DATA.map((p, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-float"
          style={{
            left: `${p.l}%`,
            top: `${p.t}%`,
            animationDelay: `${p.d}s`,
            animationDuration: `${p.dur}s`,
            opacity: p.o,
            boxShadow: "0 0 6px rgba(0,212,255,0.6)",
          }}
        />
      ))}
    </div>
  );
}

// ─── Page 1: Hero ─────────────────────────────────────────
function HeroSection({ onNavigate }: { onNavigate: (index: number) => void }) {
  const stats = [
    { value: "8+", label: "Years Experience", icon: Shield },
    { value: "500+", label: "Factories Served", icon: Factory },
    { value: "6", label: "Countries of Origin Served", icon: Globe },
    { value: "8", label: "Service Categories", icon: Settings },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <div className="absolute inset-0 animate-kenburns" style={{ backgroundImage: "url(/hero-bg.png)", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-orange-500/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <ElectricParticles />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-8">
          <Bolt className="w-4 h-4 animate-pulse" />
          Pursuing for Ethical Business
        </div>

        <RotatingCube />

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4">
          <span className="text-white">MATRIX</span>
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent electric-glow">ENGINEERS LTD.</span>
        </h1>

        <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto mb-4 leading-relaxed">
          A Bangladeshi-based company focused on safety culture, serving in all premises including export-oriented apparel manufacturing factories, commercial facilities, industrial premises, residential units, hospitals & more.
        </p>

        <p className="text-sm text-cyan-400/60 mb-10 tracking-widest">
          FIRE SAFETY &bull; ELECTRICAL SAFETY &bull; STRUCTURAL SAFETY &bull; RENEWABLE ENERGY
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <Button size="lg" onClick={() => onNavigate(2)} className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-black font-bold px-8 py-6 text-lg shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:scale-105">
            Our Services <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button variant="outline" size="lg" onClick={() => onNavigate(5)} className="border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg">
            Get a Safety Audit
          </Button>
          <a
            href="/matrix-engineers-brochure.pdf"
            download="Matrix-Engineers-Company-Profile.pdf"
            className="inline-flex items-center gap-2 px-8 py-6 text-lg font-bold rounded-xl border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 transition-all hover:scale-105 bg-emerald-500/5"
          >
            <Download className="w-5 h-5" />
            Download Brochure
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-md border border-cyan-500/20 rounded-2xl p-4 sm:p-6 hover:border-cyan-500/40 transition-all group hover:-translate-y-1">
              <stat.icon className="w-6 h-6 text-cyan-400 mx-auto mb-2 group-hover:animate-pulse" />
              <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-white/50 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="w-6 h-6 text-cyan-400/60" />
      </div>
    </section>
  );
}

// ─── Page 2: About ────────────────────────────────────────
function AboutSection() {
  const values = [
    { icon: Shield, title: "Safety First", desc: "Safety is the most important part in any kind of industry and facility irrespective of working types." },
    { icon: Target, title: "Ethical Business", desc: "We focus on the practice of safety in workstations and in the whole facility, pursuing ethical business." },
    { icon: Lightbulb, title: "Innovation", desc: "Focusing exclusively on high quality and cost-effective products and implementation of superior services." },
    { icon: Users, title: "Expert Team", desc: "Young qualified professionals from renowned universities with vast experience in safety technology." },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-32 overflow-hidden">
      <SectionBG image="/services-bg.png" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            <Users className="w-4 h-4" /> Who We Are
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            About <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Matrix Engineers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all h-full">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-cyan-400" /> Introduction
              </h3>
              <p className="text-white/60 leading-relaxed mb-4">
                Matrix Engineers Ltd. is a Bangladeshi-based company focused on safety culture and serving in all premises including export-oriented apparel manufacturing factories, commercial facilities, industrial premises, residential units, hospitals etc.
              </p>
              <p className="text-white/60 leading-relaxed mb-4">
                We have a good technical team who have been engaged in safety culture from the very beginning of the commercial safety practices in Bangladesh and Pakistan. Moreover, we have good working experience in the industry inspection in India, Myanmar, Pakistan, UAE & Malaysia.
              </p>
              <p className="text-white/60 leading-relaxed">
                Matrix Engineers Ltd. has been formed by a group of professionals having vast experience and wide exposure in safety technology. All the team leaders are qualified & educated from reputed public engineering universities.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {values.map((v, i) => (
              <div key={i} className="flex items-start gap-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all group hover:translate-x-2">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors shrink-0">
                  <v.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">{v.title}</h4>
                  <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all">
          <h3 className="text-2xl font-bold text-white mb-6 text-center flex items-center justify-center gap-2">
            <GraduationCap className="w-6 h-6 text-cyan-400" /> Our Management
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Engr. Md. Mozammel Huque", title: "Managing Director", desc: "Graduated from a reputed public university with extensive experience in electrical and safety engineering." },
              { name: "Technical Team", title: "Safety Engineers", desc: "Qualified & educated from reputed public engineering universities with vast industry experience in Fire, Electrical & Structural safety." },
              { name: "International Clients", title: "Global Brands Served", desc: "Served international brands and organizations from multiple countries with operations in Bangladesh." },
            ].map((person, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all hover:-translate-y-1">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 mx-auto mb-3 flex items-center justify-center">
                  <Users className="w-8 h-8 text-black" />
                </div>
                <h4 className="text-white font-bold">{person.name}</h4>
                <div className="text-cyan-400 text-sm mb-2">{person.title}</div>
                <p className="text-white/40 text-xs leading-relaxed">{person.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

// ─── Page 3: Services ─────────────────────────────────────
function ServicesSection() {
  const services = [
    { icon: Bolt, title: "Electrical Safety Solution", desc: "Vast experience in electrical safety for apparel industries, commercial sectors and residential units following local and international applicable standards and codes.", features: ["Lightning Protection (LPS)", "Earthing/Grounding System", "Substation Equipment", "Single Line Diagram (SLD)", "Electrical Layout Diagram", "Annual Maintenance"], color: "from-cyan-500 to-blue-600", img: "/hero-bg.png" },
    { icon: Flame, title: "Fire Safety Solution", desc: "Remarkable hands-on experience on Fire Safety for apparel sectors, commercial sectors and residential sectors following local and international applicable standards and codes.", features: ["Fire Pump Maintenance", "NFPA 25 Compliance", "Fire Detection & Alarm", "Sprinkler Systems", "Fire Extinguisher Service", "Emergency Evacuation Plan"], color: "from-orange-500 to-red-600", img: "/fire-safety.png" },
    { icon: Building2, title: "Building Safety Solution", desc: "Comprehensive structural safety assessments for industrial and commercial buildings ensuring compliance with national and international building codes.", features: ["Structural Assessment", "Load Analysis", "Building Code Compliance", "Seismic Evaluation", "Foundation Inspection", "Retrofit Solutions"], color: "from-emerald-500 to-teal-600", img: "/building-safety.png" },
    { icon: Shield, title: "Sub-Station Safety Audit", desc: "Professional assessment and audit of sub-station safety ensuring high-voltage equipment meets all safety standards and regulatory requirements.", features: ["HT/LT Panel Assessment", "Transformer Inspection", "PFI & Metering Audit", "Switchgear Evaluation", "Busbar Trunking (BBT)", "Safety Devices Review"], color: "from-violet-500 to-purple-600", img: "/substation.png" },
    { icon: GraduationCap, title: "Safety Training", desc: "Comprehensive safety training programs for industrial workers, supervisors and management on electrical, fire and structural safety protocols.", features: ["Electrical Safety Training", "Fire Safety Drills", "Emergency Response", "PPE Usage Training", "Lock-Out Tag-Out", "Compliance Awareness"], color: "from-rose-500 to-pink-600", img: "/training.png" },
    { icon: PenTool, title: "Electro-Mechanical Design", desc: "Professional design and drawing services for electrical and mechanical systems including strategy planning, estimation and project consultancy.", features: ["Design & Drawing", "Project Consultancy", "Estimation & Planning", "SLD & ELD Solutions", "CAD Drafting", "Documentation"], color: "from-sky-500 to-indigo-600", img: "/design-drawing.png" },
    { icon: Sun, title: "Renewable Energy & Energy Management", desc: "Sustainable energy solutions including solar power installation, energy auditing and waste energy recovering systems for industrial applications.", features: ["Solar Power Systems", "Energy Audit", "Waste Energy Recovery", "Energy Management", "Green Solutions", "Cost Optimization"], color: "from-amber-500 to-yellow-600", img: "/renewable-energy.png" },
    { icon: Wrench, title: "Turnkey Project Installation", desc: "Complete turnkey solution for project installation including supply, installation, testing and commissioning of electrical and fire safety systems.", features: ["Supply & Installation", "Testing & Commissioning", "Project Management", "Maintenance Contracts", "24/7 Support", "Quality Assurance"], color: "from-teal-500 to-cyan-600", img: "/services-bg.png" },
  ];

  return (
    <section id="services" className="relative py-20 sm:py-32 overflow-hidden">
      <SectionBG image="/contact-bg.png" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            <Settings className="w-4 h-4" /> What We Do
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">Comprehensive safety and engineering solutions following local and international standards</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div key={i} className="perspective-1000 group">
              <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/40 transition-all duration-500 h-full hover:-translate-y-2"
                style={{ transformStyle: "preserve-3d" }}>
                <div className="relative h-36 overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url(${service.img})` }} />
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-60`} />
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <service.icon className="w-12 h-12 text-white drop-shadow-lg" />
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{service.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {service.features.map((f, j) => (
                      <span key={j} className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/60">{f}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-white/30 text-sm mb-4">Standards & Certifications We Follow</p>
          <div className="inline-flex items-center gap-3 flex-wrap justify-center">
            {["NFPA", "BNBC", "IEC", "IEEE", "ISO 9001", "Accord/Alliance", "BGMEA"].map((cert, i) => (
              <span key={i} className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium hover:scale-110 transition-transform">{cert}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page 4: Clients ──────────────────────────────────────
function ClientsSection() {
  const clients = [
    // Apparel & Garments
    { name: "Beximco Textiles Ltd.", sector: "Apparel & Garments", location: "Dhaka, Bangladesh", services: ["Electrical Safety", "Fire Safety", "Building Safety"], since: "2017" },
    { name: "DBL Group", sector: "Apparel & Garments", location: "Gazipur, Bangladesh", services: ["Electrical Safety", "Fire Safety"], since: "2018" },
    { name: "Ha-Meem Group", sector: "Apparel & Garments", location: "Dhaka, Bangladesh", services: ["Sub-Station Audit", "Electrical Safety"], since: "2017" },
    { name: "Square Fashions Ltd.", sector: "Apparel & Garments", location: "Gazipur, Bangladesh", services: ["Fire Safety", "Safety Training"], since: "2019" },
    { name: "Epyllion Group", sector: "Apparel & Garments", location: "Dhaka, Bangladesh", services: ["Electrical Safety", "Turnkey Project"], since: "2018" },
    { name: "Mohammadi Group", sector: "Apparel & Garments", location: "Dhaka, Bangladesh", services: ["Building Safety", "Electrical Safety"], since: "2020" },
    { name: "Nassa Group", sector: "Apparel & Garments", location: "Tongi, Bangladesh", services: ["Fire Safety", "Safety Training"], since: "2019" },
    { name: "Palmal Group", sector: "Apparel & Garments", location: "Narayanganj, Bangladesh", services: ["Electrical Safety", "Fire Safety", "Building Safety"], since: "2018" },
    { name: "Renata Ltd.", sector: "Apparel & Garments", location: "Dhaka, Bangladesh", services: ["Sub-Station Audit", "Electrical Design"], since: "2020" },
    { name: "Fakir Apparels Ltd.", sector: "Apparel & Garments", location: "Narayanganj, Bangladesh", services: ["Fire Safety", "Electrical Safety"], since: "2019" },
    { name: "Shasha Denims Ltd.", sector: "Apparel & Garments", location: "Kashimpur, Bangladesh", services: ["Electrical Safety", "Safety Training"], since: "2021" },
    { name: "Zaber & Zubair Fabrics", sector: "Apparel & Garments", location: "Narayanganj, Bangladesh", services: ["Building Safety", "Fire Safety"], since: "2020" },
    // Commercial & Industrial
    { name: "Pran-RFL Group", sector: "Commercial & Industrial", location: "Dhaka, Bangladesh", services: ["Electrical Safety", "Fire Safety", "Renewable Energy"], since: "2018" },
    { name: "Square Group", sector: "Commercial & Industrial", location: "Dhaka, Bangladesh", services: ["Electrical Safety", "Sub-Station Audit"], since: "2019" },
    { name: "Bashundhara Group", sector: "Commercial & Industrial", location: "Dhaka, Bangladesh", services: ["Building Safety", "Electrical Design"], since: "2020" },
    { name: "Jamuna Group", sector: "Commercial & Industrial", location: "Dhaka, Bangladesh", services: ["Fire Safety", "Electrical Safety"], since: "2019" },
    { name: "M. H. Group", sector: "Commercial & Industrial", location: "Chittagong, Bangladesh", services: ["Electrical Safety", "Turnkey Project"], since: "2021" },
    { name: "Apex Holdings Ltd.", sector: "Commercial & Industrial", location: "Dhaka, Bangladesh", services: ["Fire Safety", "Safety Training"], since: "2020" },
    // Healthcare & Education
    { name: "Square Hospital Ltd.", sector: "Healthcare & Education", location: "Dhaka, Bangladesh", services: ["Fire Safety", "Electrical Safety"], since: "2020" },
    { name: "United Hospital Ltd.", sector: "Healthcare & Education", location: "Dhaka, Bangladesh", services: ["Electrical Safety", "Building Safety"], since: "2021" },
    { name: "BRAC University", sector: "Healthcare & Education", location: "Dhaka, Bangladesh", services: ["Fire Safety Audit", "Safety Training"], since: "2022" },
    { name: "North South University", sector: "Healthcare & Education", location: "Dhaka, Bangladesh", services: ["Electrical Safety", "Fire Safety"], since: "2022" },
    // International Brands Served
    { name: "Al-Futtaim Group", sector: "International Brands", location: "Dubai, UAE (BD Operations)", services: ["Electrical Safety Audit"], since: "2021" },
    { name: "Chenab Group", sector: "International Brands", location: "Faisalabad, Pakistan (BD Operations)", services: ["Fire Safety", "Electrical Safety"], since: "2019" },
    { name: "Myanmar Garment Mfg. Assoc.", sector: "International Brands", location: "Yangon, Myanmar (BD Operations)", services: ["Safety Training", "Building Safety"], since: "2020" },
    { name: "Texport Industries Pvt. Ltd.", sector: "International Brands", location: "Tamil Nadu, India (BD Operations)", services: ["Fire Safety Audit"], since: "2021" },
    { name: "Selangor Industrial Corp.", sector: "International Brands", location: "Kuala Lumpur, Malaysia (BD Operations)", services: ["Electrical Safety", "Renewable Energy"], since: "2022" },
    // Energy & Infrastructure
    { name: "Rahimafrooz Solar", sector: "Energy & Infrastructure", location: "Dhaka, Bangladesh", services: ["Renewable Energy", "Electrical Design"], since: "2020" },
    { name: "Solaric Bangladesh Ltd.", sector: "Energy & Infrastructure", location: "Dhaka, Bangladesh", services: ["Solar Installation", "Energy Audit"], since: "2021" },
    { name: "Summit Power International", sector: "Energy & Infrastructure", location: "Singapore / Dhaka", services: ["Sub-Station Audit", "Electrical Safety"], since: "2022" },
    { name: "Bangladesh Power Dev. Board", sector: "Energy & Infrastructure", location: "Dhaka, Bangladesh", services: ["Electrical Safety", "Safety Training"], since: "2021" },
  ];

  const sectors = ["All", "Apparel & Garments", "Commercial & Industrial", "Healthcare & Education", "International Brands", "Energy & Infrastructure"];
  const [activeSector, setActiveSector] = useState("All");
  const filtered = activeSector === "All" ? clients : clients.filter((c) => c.sector === activeSector);

  const sectorIcons: Record<string, typeof Bolt> = {
    "Apparel & Garments": Factory,
    "Commercial & Industrial": Building2,
    "Healthcare & Education": GraduationCap,
    "International Brands": Globe,
    "Energy & Infrastructure": Sun,
  };

  const sectorColors: Record<string, string> = {
    "Apparel & Garments": "from-cyan-500 to-blue-600",
    "Commercial & Industrial": "from-emerald-500 to-teal-600",
    "Healthcare & Education": "from-rose-500 to-pink-600",
    "International Brands": "from-amber-500 to-orange-600",
    "Energy & Infrastructure": "from-violet-500 to-purple-600",
  };

  const sectorCount = (sector: string) => sector === "All" ? clients.length : clients.filter((c) => c.sector === sector).length;

  return (
    <section id="clients" className="relative py-20 sm:py-32 overflow-hidden">
      <SectionBG image="/services-bg.png" reverse />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            <Briefcase className="w-4 h-4" /> Trusted By Industry Leaders
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Clients</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            We have proudly served over 500 organizations across 6 countries, delivering safety and engineering excellence
          </p>
        </div>

        {/* Sector filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {sectors.map((sector) => (
            <button key={sector} onClick={() => setActiveSector(sector)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeSector === sector
                  ? "bg-cyan-500/20 border border-cyan-500/50 text-cyan-400"
                  : "bg-white/5 border border-white/10 text-white/50 hover:text-white hover:border-white/30"
              }`}>
              {sector} <span className="text-white/30 ml-1">({sectorCount(sector)})</span>
            </button>
          ))}
        </div>

        {/* Client stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { value: "500+", label: "Organizations Served", icon: Building2 },
            { value: "12+", label: "Apparel Groups", icon: Factory },
            { value: "6", label: "Countries", icon: Globe },
            { value: "98%", label: "Client Retention", icon: Star },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-md border border-cyan-500/20 rounded-2xl p-4 sm:p-5 text-center hover:border-cyan-500/40 transition-all group">
              <stat.icon className="w-5 h-5 text-cyan-400 mx-auto mb-2 group-hover:animate-pulse" />
              <div className="text-xl sm:text-2xl font-black text-white">{stat.value}</div>
              <div className="text-xs text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Client cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((client, i) => {
            const SectorIcon = sectorIcons[client.sector] || Bolt;
            const colorGrad = sectorColors[client.sector] || "from-cyan-500 to-blue-600";
            return (
              <div key={i} className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorGrad} flex items-center justify-center shrink-0 shadow-lg`}>
                    <SectorIcon className="w-5 h-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-white font-bold text-sm truncate group-hover:text-cyan-400 transition-colors">{client.name}</h4>
                    <p className="text-white/40 text-xs">{client.location}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {client.services.map((s, j) => (
                    <span key={j} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/50">{s}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-cyan-400/60 flex items-center gap-1">
                    <Briefcase className="w-3 h-3" /> {client.sector}
                  </span>
                  <span className="text-white/30">Since {client.since}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom summary */}
        <div className="mt-12 text-center">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto">
            <Award className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">Trusted Partner for Safety Compliance</h3>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Our clients trust us with their most critical safety needs. From Accord/Alliance remediation to NFPA compliance,
              we deliver results that protect lives and assets. Many of our clients have been with us since our founding.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Accord Remediation", "Alliance Remediation", "NFPA 25/70E/101", "BNBC Compliance", "IEC/IEEE Standards"].map((badge, i) => (
                <span key={i} className="text-[11px] px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page 5: Gallery ──────────────────────────────────────
function GallerySection() {
  const galleryItems = [
    { img: "/hero-bg.png", title: "Electrical Safety Systems", cat: "Electrical" },
    { img: "/fire-safety.png", title: "Fire Safety Installation", cat: "Fire" },
    { img: "/building-safety.png", title: "Structural Assessment", cat: "Structural" },
    { img: "/substation.png", title: "Sub-Station Audit", cat: "Electrical" },
    { img: "/training.png", title: "Safety Training Program", cat: "Training" },
    { img: "/renewable-energy.png", title: "Solar Energy Installation", cat: "Renewable" },
    { img: "/design-drawing.png", title: "Engineering Drawings", cat: "Design" },
    { img: "/services-bg.png", title: "Industrial Inspection", cat: "Inspection" },
    { img: "/contact-bg.png", title: "Testing & Commissioning", cat: "Testing" },
  ];

  const [activeFilter, setActiveFilter] = useState("All");
  const categories = ["All", "Electrical", "Fire", "Structural", "Training", "Renewable", "Design", "Inspection", "Testing"];
  const filtered = activeFilter === "All" ? galleryItems : galleryItems.filter((g) => g.cat === activeFilter);

  return (
    <section id="gallery" className="relative py-20 sm:py-32 overflow-hidden">
      <SectionBG image="/building-safety.png" reverse />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            <Eye className="w-4 h-4" /> Our Work
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Project <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Gallery</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === cat ? "bg-cyan-500/20 border border-cyan-500/50 text-cyan-400" : "bg-white/5 border border-white/10 text-white/50 hover:text-white hover:border-white/30"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, i) => (
            <div key={item.title} className="group rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/40 transition-all aspect-[4/3] relative hover:-translate-y-2">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url(${item.img})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-[10px] px-2 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 mb-2 inline-block">{item.cat}</span>
                <h4 className="text-white font-bold text-sm">{item.title}</h4>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                <div className="w-12 h-12 rounded-full bg-cyan-500/30 flex items-center justify-center backdrop-blur-sm border border-cyan-500/40">
                  <Eye className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Client Testimonials</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { text: "Matrix Engineers transformed our factory safety standards. Their electrical safety audit was thorough and professional.", name: "Factory Manager", company: "Leading RMG Group" },
              { text: "The fire safety installation and training program exceeded our expectations. Highly recommended for any industrial facility.", name: "Safety Director", company: "Garment Manufacturing" },
              { text: "Their turnkey project approach made the entire process seamless from design to commissioning.", name: "Operations Head", company: "Commercial Building" },
            ].map((t, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all hover:-translate-y-1">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                  ))}
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <div className="text-white font-medium text-sm">{t.name}</div>
                  <div className="text-white/30 text-xs">{t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Page 5: Contact ──────────────────────────────────────
function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    org: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({ title: "Missing fields", description: "Please fill in your name, email, and message.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", org: "", email: "", service: "", message: "" });
  };

  const inputCls = "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all";

  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+880 1711-487 756", sub: "+880 1766-678 112", color: "text-cyan-400" },
    { icon: Mail, label: "Email", value: "matrix@matrixgroup.com.bd", sub: "", color: "text-orange-400" },
    { icon: Globe, label: "Website", value: "www.matrixgroup.com.bd", sub: "", color: "text-violet-400" },
    { icon: MapPin, label: "Address", value: "Level-2, House-424, Road-06, Avenue-04, DOHS Mirpur, Dhaka-1216", sub: "Bangladesh", color: "text-emerald-400" },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-32 overflow-hidden">
      <SectionBG image="/contact-bg.png" reverse />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            <Phone className="w-4 h-4" /> Get In Touch
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Contact <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Us</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Call us now and let us know how we can help. We are always pleased to help you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all">
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Full Name</label>
                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputCls} placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Organization</label>
                    <input type="text" value={formData.org} onChange={(e) => setFormData({ ...formData, org: e.target.value })} className={inputCls} placeholder="Company name" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Email</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputCls} placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Service Interest</label>
                  <select value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all">
                    <option value="">Select a service</option>
                    <option value="ess">Electrical Safety Solution</option>
                    <option value="fss">Fire Safety Solution</option>
                    <option value="bss">Building Safety Solution</option>
                    <option value="substation">Sub-Station Safety Audit</option>
                    <option value="training">Safety Training</option>
                    <option value="design">Electro-Mechanical Design</option>
                    <option value="renewable">Renewable Energy</option>
                    <option value="turnkey">Turnkey Project Installation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Message</label>
                  <textarea rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${inputCls} resize-none`} placeholder="Tell us about your project..." />
                </div>
                <Button type="submit" disabled={submitting} className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-black font-bold py-6 text-lg shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed">
                  {submitting ? "Sending..." : <>Send Message <ArrowRight className="w-5 h-5 ml-2" /></>}
                </Button>
              </form>
            </div>
          </div>

          <div className="space-y-5">
            {contactInfo.map((info, i) => (
              <div key={i} className="flex items-start gap-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all group hover:translate-x-2">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors shrink-0">
                  <info.icon className={`w-6 h-6 ${info.color}`} />
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase tracking-wider mb-1">{info.label}</div>
                  <div className="text-white font-medium">{info.value}</div>
                  {info.sub && <div className="text-white/40 text-sm mt-1">{info.sub}</div>}
                </div>
              </div>
            ))}

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <Gauge className="w-5 h-5 text-cyan-400" />
                <h4 className="text-white font-bold">Office Hours</h4>
              </div>
              <div className="space-y-2">
                {[
                  { day: "Sat - Thu", time: "9:00 AM - 6:00 PM" },
                  { day: "Friday", time: "Closed" },
                ].map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="text-white/60">{h.day}:</span>
                    <span className="text-white">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all">
              <h4 className="text-white font-bold mb-3">Industries We Serve</h4>
              <div className="flex flex-wrap gap-2">
                {["Apparel Manufacturing", "Commercial Facilities", "Industrial Premises", "Residential Units", "Hospitals", "Educational Institutions"].map((ind, i) => (
                  <span key={i} className="text-xs px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">{ind}</span>
                ))}
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-5 h-5 text-cyan-400" />
                <h4 className="text-white font-bold">Why Choose Us</h4>
              </div>
              <div className="space-y-2">
                {[
                  "8+ years of dedicated safety engineering experience",
                  "500+ factories served across multiple industries",
                  "Served international brands across multiple countries",
                  "Compliance with NFPA, BNBC, IEC, IEEE & ISO standards",
                  "Expert team from renowned universities",
                  "24/7 support and maintenance contracts available",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-white/60">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="/matrix-engineers-brochure.pdf"
              download="Matrix-Engineers-Company-Profile.pdf"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-black font-bold py-4 px-6 rounded-2xl text-base shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:scale-[1.02]"
            >
              <Download className="w-5 h-5" />
              Download Company Brochure
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────
function Footer() {
  return (
    <footer className="relative bg-black border-t border-cyan-500/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" />
            <span className="text-white font-bold">Matrix Engineers Ltd.</span>
          </div>
          <p className="text-white/30 text-sm text-center">
            &copy; 2025 Matrix Engineers Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="/matrix-engineers-brochure.pdf" download="Matrix-Engineers-Company-Profile.pdf" className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Brochure
            </a>
            <a href="https://www.matrixgroup.com.bd" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-cyan-400 transition-colors text-sm">Website</a>
            <a href="mailto:matrix@matrixgroup.com.bd" className="text-white/40 hover:text-cyan-400 transition-colors text-sm">Email</a>
            <a href="tel:+8801711487756" className="text-white/40 hover:text-cyan-400 transition-colors text-sm">Call</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────
export default function HomePage() {
  const [activePage, setActivePage] = useState(0);

  const SECTION_IDS = ["hero", "about", "services", "clients", "gallery", "contact"];

  const scrollToSection = useCallback((index: number) => {
    setActivePage(index);
    const el = document.getElementById(SECTION_IDS[index]);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActivePage(i);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navigation activePage={activePage} onPageChange={scrollToSection} />
      <main className="flex-1">
        <HeroSection onNavigate={scrollToSection} />
        <AboutSection />
        <ServicesSection />
        <ClientsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
