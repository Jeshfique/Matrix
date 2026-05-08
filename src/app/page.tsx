"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import {
  Zap, Settings, Shield, Phone, Mail, MapPin,
  ChevronDown, Menu, X, ArrowRight, Cpu, Gauge,
  Bolt, CircuitBoard, Factory, Eye, Flame,
  Building2, GraduationCap, PenTool, Sun,
  Recycle, ClipboardCheck, Wrench, Users,
  Award, Target, Lightbulb, Globe, CheckCircle,
  Star, ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ElectricCanvas = dynamic(() => import("@/components/3d/ElectricCanvas"), { ssr: false });

// ─── Navigation ───────────────────────────────────────────
function Navigation({ activePage, onPageChange }: { activePage: number; onPageChange: (p: number) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const pages = [
    { label: "Home", icon: Bolt },
    { label: "About", icon: Users },
    { label: "Services", icon: Settings },
    { label: "Gallery", icon: Eye },
    { label: "Contact", icon: Phone },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/80 backdrop-blur-xl border-b border-cyan-500/20" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <motion.div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onPageChange(0)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-black" />
            </div>
            <div className="leading-tight">
              <span className="text-lg sm:text-xl font-bold tracking-wider block">
                <span className="text-cyan-400">MATRIX</span>
              </span>
              <span className="text-[10px] sm:text-xs text-white/40 tracking-widest">ENGINEERS LTD.</span>
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center gap-1">
            {pages.map((page, i) => (
              <motion.button
                key={i}
                onClick={() => onPageChange(i)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activePage === i ? "text-cyan-400" : "text-white/70 hover:text-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {activePage === i && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute inset-0 rounded-full bg-cyan-500/15 border border-cyan-500/30"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <page.icon className="w-3.5 h-3.5" />
                  {page.label}
                </span>
              </motion.button>
            ))}
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-white/80 hover:text-cyan-400 p-2">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/90 backdrop-blur-xl border-t border-cyan-500/20"
          >
            <div className="px-4 py-3 space-y-1">
              {pages.map((page, i) => (
                <button
                  key={i}
                  onClick={() => { onPageChange(i); setMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activePage === i ? "bg-cyan-500/15 text-cyan-400" : "text-white/70 hover:bg-white/5"
                  }`}
                >
                  <page.icon className="w-5 h-5" />
                  {page.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── 3D Rotating Element ──────────────────────────────────
function RotatingElement() {
  return (
    <div className="relative w-40 h-40 sm:w-56 sm:h-56 mx-auto mb-8 perspective-1000">
      <motion.div
        animate={{ rotateY: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {[
          { rotate: "rotateY(0deg)", translate: "translateZ(4.5rem)" },
          { rotate: "rotateY(90deg)", translate: "translateZ(4.5rem)" },
          { rotate: "rotateY(180deg)", translate: "translateZ(4.5rem)" },
          { rotate: "rotateY(270deg)", translate: "translateZ(4.5rem)" },
          { rotate: "rotateX(90deg)", translate: "translateZ(4.5rem)" },
          { rotate: "rotateX(-90deg)", translate: "translateZ(4.5rem)" },
        ].map((face, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm rounded-xl"
            style={{ transform: `${face.rotate} ${face.translate}`, backfaceVisibility: "hidden" }}
          >
            <div className="text-cyan-400/60 text-3xl sm:text-4xl font-black">
              {["M", "E", "L", "⚙", "⚡", "🛡"][i]}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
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

// ─── Page 1: Hero ─────────────────────────────────────────
function HeroSection({ isActive }: { isActive: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const stats = [
    { value: "8+", label: "Years Experience", icon: Shield },
    { value: "500+", label: "Factories Served", icon: Factory },
    { value: "6", label: "Countries Covered", icon: Globe },
    { value: "24/7", label: "Emergency Support", icon: Eye },
  ];

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 animate-kenburns" style={{ backgroundImage: "url(/hero-bg.png)", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-orange-500/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute inset-0 z-[6] pointer-events-none opacity-[0.04]"
          style={{ backgroundImage: `linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)`, backgroundSize: "60px 60px" }}
        />
      </div>

      {isActive && <ElectricCanvas />}

      <motion.div style={{ y, opacity }} className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={isActive ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.3 }}>
          <motion.div initial={{ scale: 0 }} animate={isActive ? { scale: 1 } : {}} transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-8">
            <Bolt className="w-4 h-4 animate-pulse" />
            Pursuing for Ethical Business
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={isActive ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.2, delay: 0.4 }}>
          <RotatingElement />
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={isActive ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.6 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4">
          <span className="text-white">MATRIX</span>
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent electric-glow">ENGINEERS LTD.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={isActive ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.8 }}
          className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto mb-4 leading-relaxed">
          A Bangladeshi-based company on safety culture, serving in all premises including export-oriented apparel manufacturing factories, commercial facilities, industrial premises, residential units, hospitals & more.
        </motion.p>

        <motion.p initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.9 }}
          className="text-sm text-cyan-400/60 mb-10 tracking-widest">
          FIRE SAFETY • ELECTRICAL SAFETY • STRUCTURAL SAFETY • RENEWABLE ENERGY
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isActive ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-black font-bold px-8 py-6 text-lg shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:scale-105">
            Our Services <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button variant="outline" size="lg" className="border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg">
            Get a Safety Audit
          </Button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isActive ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 1.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={isActive ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.3 + i * 0.15 }} whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/5 backdrop-blur-md border border-cyan-500/20 rounded-2xl p-4 sm:p-6 hover:border-cyan-500/40 transition-all group">
              <stat.icon className="w-6 h-6 text-cyan-400 mx-auto mb-2 group-hover:animate-pulse" />
              <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-white/50 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <ChevronDown className="w-6 h-6 text-cyan-400/60" />
      </motion.div>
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
    <section className="relative py-20 sm:py-32 overflow-hidden">
      <SectionBG image="/services-bg.png" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            <Users className="w-4 h-4" /> Who We Are
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            About <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Matrix Engineers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Introduction */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all h-full">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-cyan-400" /> Introduction
              </h3>
              <p className="text-white/60 leading-relaxed mb-4">
                Matrix Engineers Ltd. is a Bangladeshi-based company on safety culture and serving in all premises including export-oriented apparel manufacturing factories, commercial facilities, industrial premises, residential units, hospitals etc.
              </p>
              <p className="text-white/60 leading-relaxed mb-4">
                We have a good technical team who have been engaged in safety culture from the very beginning of the commercial safety practices in Bangladesh and Pakistan. Moreover, we have good working experience in the industry inspection in India, Myanmar, Pakistan, UAE & Malaysia.
              </p>
              <p className="text-white/60 leading-relaxed">
                Matrix Engineers Ltd. has been formed by a group of professionals having vast experience and wide exposure in safety technology. All the team leaders are qualified & educated from reputed public engineering universities.
              </p>
            </div>
          </motion.div>

          {/* Mission, Vision, Values */}
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4">
            {values.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }} whileHover={{ x: 8 }}
                className="flex items-start gap-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors shrink-0">
                  <v.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">{v.title}</h4>
                  <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Management */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all">
          <h3 className="text-2xl font-bold text-white mb-6 text-center flex items-center justify-center gap-2">
            <GraduationCap className="w-6 h-6 text-cyan-400" /> Our Management
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Engr. Md. Mozammel Huque", title: "Managing Director", desc: "Graduated from a reputed public university with extensive experience in electrical and safety engineering." },
              { name: "Technical Team", title: "Safety Engineers", desc: "Qualified & educated from reputed public engineering universities with vast industry experience in Fire, Electrical & Structural safety." },
              { name: "International Experience", title: "Multi-Country Operations", desc: "Working experience in industry inspection across Bangladesh, India, Myanmar, Pakistan, UAE & Malaysia." },
            ].map((person, i) => (
              <motion.div key={i} whileHover={{ y: -5 }}
                className="text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 mx-auto mb-3 flex items-center justify-center">
                  <Users className="w-8 h-8 text-black" />
                </div>
                <h4 className="text-white font-bold">{person.name}</h4>
                <div className="text-cyan-400 text-sm mb-2">{person.title}</div>
                <p className="text-white/40 text-xs leading-relaxed">{person.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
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
    <section className="relative py-20 sm:py-32 overflow-hidden">
      <SectionBG image="/contact-bg.png" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20">
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            <Settings className="w-4 h-4" /> What We Do
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">Comprehensive safety and engineering solutions following local and international standards</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }} whileHover={{ y: -8, rotateY: 3 }} className="perspective-1000">
              <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/40 transition-all duration-500 group h-full"
                style={{ transformStyle: "preserve-3d" }}>
                {/* Service image */}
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
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.5 }} className="mt-12 text-center">
          <p className="text-white/30 text-sm mb-4">Standards & Certifications We Follow</p>
          <div className="inline-flex items-center gap-3 flex-wrap justify-center">
            {["NFPA", "BNBC", "IEC", "IEEE", "ISO 9001", "Accord/Alliance", "BGMEA"].map((cert, i) => (
              <motion.span key={i} whileHover={{ scale: 1.1, rotateZ: 2 }}
                className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium">
                {cert}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page 4: Gallery ──────────────────────────────────────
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
    <section className="relative py-20 sm:py-32 overflow-hidden">
      <SectionBG image="/building-safety.png" reverse />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-center mb-12">
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            <Eye className="w-4 h-4" /> Our Work
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Project <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Gallery</span>
          </h2>
        </motion.div>

        {/* Filter */}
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

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div key={item.title} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }} whileHover={{ y: -8, scale: 1.02 }}>
                <div className="relative group rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/40 transition-all aspect-[4/3]">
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
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Testimonials */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Client Testimonials</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { text: "Matrix Engineers transformed our factory safety standards. Their electrical safety audit was thorough and professional.", name: "Factory Manager", company: "Leading RMG Group" },
              { text: "The fire safety installation and training program exceeded our expectations. Highly recommended for any industrial facility.", name: "Safety Director", company: "Garment Manufacturing" },
              { text: "Their turnkey project approach made the entire process seamless from design to commissioning.", name: "Operations Head", company: "Commercial Building" },
            ].map((t, i) => (
              <motion.div key={i} whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all">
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
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page 5: Contact ──────────────────────────────────────
function ContactSection() {
  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+880 1711-487 756", sub: "+880 1766-678 112", color: "text-cyan-400" },
    { icon: Mail, label: "Email", value: "matrix@matrixgroup.com.bd", sub: "", color: "text-orange-400" },
    { icon: MapPin, label: "Address", value: "Level-2, House-424, Road-06, Avenue-04, DOHS Mirpur, Dhaka-1216", sub: "Bangladesh", color: "text-emerald-400" },
  ];

  const industries = ["Apparel Manufacturing", "Commercial Facilities", "Industrial Premises", "Residential Units", "Hospitals", "Educational Institutions"];

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden flex items-center">
      <SectionBG image="/contact-bg.png" reverse />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            <Phone className="w-4 h-4" /> Get In Touch
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Contact <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Us</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Call us now and let us know how we can help. We are always pleased to help you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Organization</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all" placeholder="Company name" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Service Interest</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all">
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
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all resize-none" placeholder="Tell us about your project..." />
                </div>
                <Button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-black font-bold py-6 text-lg shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:scale-[1.02]">
                  Send Message <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-5">
            {contactInfo.map((info, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }} whileHover={{ x: 10, scale: 1.02 }}
                className="flex items-start gap-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors shrink-0">
                  <info.icon className={`w-6 h-6 ${info.color}`} />
                </div>
                <div>
                  <div className="text-sm text-white/40 mb-1">{info.label}</div>
                  <div className="text-white font-medium">{info.value}</div>
                  {info.sub && <div className="text-white/50 text-sm mt-0.5">{info.sub}</div>}
                </div>
              </motion.div>
            ))}

            {/* Industries We Serve */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all">
              <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                <Factory className="w-5 h-5 text-cyan-400" /> Industries We Serve
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {industries.map((ind, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-white/60">
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    {ind}
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-1 overflow-hidden">
              <div className="relative w-full h-52 rounded-xl overflow-hidden bg-gradient-to-br from-cyan-900/30 to-black/50">
                <div className="absolute inset-0 opacity-20"
                  style={{ backgroundImage: `linear-gradient(rgba(0,212,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.4) 1px, transparent 1px)`, backgroundSize: "30px 30px" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                    <MapPin className="w-10 h-10 text-cyan-400" />
                  </motion.div>
                  <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-xl animate-pulse" />
                </div>
                <div className="absolute bottom-3 left-3 text-xs text-white/40 bg-black/50 px-2 py-1 rounded">DOHS Mirpur, Dhaka-1216</div>
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all">
              <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                <Gauge className="w-5 h-5 text-cyan-400" /> Office Hours
              </h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="text-white/40">Sat - Thu</div>
                <div className="text-white/80">9:00 AM - 6:00 PM</div>
                <div className="text-white/40">Friday</div>
                <div className="text-white/50">Closed</div>
                <div className="text-white/40">Emergency</div>
                <div className="text-cyan-400 font-medium">24/7 Available</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────
function Footer() {
  return (
    <footer className="relative bg-black border-t border-cyan-500/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <div className="leading-tight">
                <span className="text-lg font-bold text-cyan-400 block">MATRIX</span>
                <span className="text-[9px] text-white/30 tracking-widest">ENGINEERS LTD.</span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">Pursuing for Ethical Business. Serving safety culture across Bangladesh and beyond.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <div className="space-y-2 text-sm">
              {["Electrical Safety", "Fire Safety", "Building Safety", "Sub-Station Audit", "Safety Training", "Renewable Energy"].map((s) => (
                <div key={s} className="text-white/40 hover:text-cyan-400 cursor-pointer transition-colors">{s}</div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm">
              {["About Us", "Our Team", "Gallery", "Testimonials", "Careers", "Contact"].map((l) => (
                <div key={l} className="text-white/40 hover:text-cyan-400 cursor-pointer transition-colors">{l}</div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Standards</h4>
            <div className="flex flex-wrap gap-2">
              {["NFPA", "BNBC", "IEC", "IEEE", "Accord", "Alliance", "ISO 9001"].map((c) => (
                <span key={c} className="text-xs px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">{c}</span>
              ))}
            </div>
            <div className="mt-4 text-white/30 text-xs">Level-2, House-424, Road-06<br />Avenue-04, DOHS Mirpur<br />Dhaka-1216, Bangladesh</div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© {new Date().getFullYear()} Matrix Engineers Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4 text-white/30 text-sm">
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────
export default function HomePage() {
  const [activePage, setActivePage] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollToSection = useCallback((index: number) => {
    setActivePage(index);
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sectionRefs.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setActivePage(idx);
          }
        });
      },
      { threshold: 0.2 }
    );
    sectionRefs.current.forEach((ref) => { if (ref) observer.observe(ref); });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navigation activePage={activePage} onPageChange={scrollToSection} />
      <main className="flex-1">
        <div ref={(el) => { sectionRefs.current[0] = el; }}><HeroSection isActive={activePage === 0} /></div>
        <div ref={(el) => { sectionRefs.current[1] = el; }}><AboutSection /></div>
        <div ref={(el) => { sectionRefs.current[2] = el; }}><ServicesSection /></div>
        <div ref={(el) => { sectionRefs.current[3] = el; }}><GallerySection /></div>
        <div ref={(el) => { sectionRefs.current[4] = el; }}><ContactSection /></div>
      </main>
      <Footer />
    </div>
  );
}
