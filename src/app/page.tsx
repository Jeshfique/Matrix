"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import {
  Zap, Settings, Shield, Phone, Mail, MapPin,
  ChevronDown, Menu, X, ArrowRight, Cpu, Gauge,
  Bolt, CircuitBoard, Factory, Eye,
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
    { label: "Services", icon: Settings },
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
            <span className="text-xl sm:text-2xl font-bold tracking-wider">
              <span className="text-cyan-400">MA</span>
              <span className="text-white">TRIX</span>
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-1">
            {pages.map((page, i) => (
              <motion.button
                key={i}
                onClick={() => onPageChange(i)}
                className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors ${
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
                <span className="relative z-10 flex items-center gap-2">
                  <page.icon className="w-4 h-4" />
                  {page.label}
                </span>
              </motion.button>
            ))}
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white/80 hover:text-cyan-400 p-2">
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
            className="md:hidden bg-black/90 backdrop-blur-xl border-t border-cyan-500/20"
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
    <div className="relative w-48 h-48 sm:w-64 sm:h-64 mx-auto mb-8 perspective-1000">
      <motion.div
        animate={{ rotateY: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Cube faces */}
        {[
          { rotate: "rotateY(0deg)", translate: "translateZ(5rem)" },
          { rotate: "rotateY(90deg)", translate: "translateZ(5rem)" },
          { rotate: "rotateY(180deg)", translate: "translateZ(5rem)" },
          { rotate: "rotateY(270deg)", translate: "translateZ(5rem)" },
          { rotate: "rotateX(90deg)", translate: "translateZ(5rem)" },
          { rotate: "rotateX(-90deg)", translate: "translateZ(5rem)" },
        ].map((face, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm rounded-xl"
            style={{
              transform: `${face.rotate} ${face.translate}`,
              backfaceVisibility: "hidden",
            }}
          >
            <div className="text-cyan-400/60 text-4xl sm:text-5xl font-black">
              {["M", "A", "T", "R", "I", "X"][i]}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Page 1: Hero Section ─────────────────────────────────
function HeroSection({ isActive }: { isActive: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const stats = [
    { value: "25+", label: "Years Experience", icon: Shield },
    { value: "500+", label: "Projects Delivered", icon: Factory },
    { value: "99.9%", label: "Uptime Guarantee", icon: Gauge },
    { value: "24/7", label: "Support Available", icon: Eye },
  ];

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video-style animated background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 animate-kenburns"
          style={{
            backgroundImage: "url(/hero-bg.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-orange-500/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute inset-0 z-[6] pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Electric particle canvas */}
      {isActive && <ElectricCanvas />}

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isActive ? { scale: 1 } : {}}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-8"
          >
            <Bolt className="w-4 h-4 animate-pulse" />
            Powering the Future of Electrical Engineering
          </motion.div>
        </motion.div>

        {/* 3D Rotating cube */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isActive ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <RotatingElement />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6"
        >
          <span className="text-white">MATRIX</span>
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent electric-glow">
            ENGINEERING
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Leading innovator in electrical engineering solutions. From high-voltage power systems
          to cutting-edge automation, we deliver excellence that powers industries worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-black font-bold px-8 py-6 text-lg shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:scale-105"
          >
            Explore Our Services
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg"
          >
            Get a Quote
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isActive ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.3 + i * 0.15 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/5 backdrop-blur-md border border-cyan-500/20 rounded-2xl p-4 sm:p-6 hover:border-cyan-500/40 transition-all group"
            >
              <stat.icon className="w-6 h-6 text-cyan-400 mx-auto mb-2 group-hover:animate-pulse" />
              <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-white/50 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <ChevronDown className="w-6 h-6 text-cyan-400/60" />
      </motion.div>
    </section>
  );
}

// ─── Page 2: Services Section ──────────────────────────────
function ServicesSection() {
  const services = [
    {
      icon: Bolt, title: "Power Systems",
      description: "High-voltage transmission, distribution networks, and substation design with cutting-edge technology for maximum efficiency.",
      features: ["Grid Design", "Load Analysis", "Fault Protection"],
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: Cpu, title: "Automation & Control",
      description: "SCADA systems, PLC programming, and industrial automation solutions that optimize your operational performance.",
      features: ["SCADA Integration", "PLC Programming", "HMI Design"],
      color: "from-orange-500 to-amber-600",
    },
    {
      icon: CircuitBoard, title: "Circuit Design",
      description: "Custom PCB design, embedded systems development, and electronic circuit engineering for specialized applications.",
      features: ["PCB Layout", "Firmware", "Prototyping"],
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: Shield, title: "Safety & Compliance",
      description: "Comprehensive electrical safety audits, regulatory compliance, and risk assessment for industrial environments.",
      features: ["Safety Audits", "Code Compliance", "Risk Assessment"],
      color: "from-rose-500 to-pink-600",
    },
    {
      icon: Gauge, title: "Energy Management",
      description: "Smart grid solutions, energy monitoring systems, and sustainable power optimization for reduced operational costs.",
      features: ["Smart Grid", "Energy Audit", "IoT Monitoring"],
      color: "from-violet-500 to-purple-600",
    },
    {
      icon: Factory, title: "Industrial Solutions",
      description: "Complete electrical infrastructure for manufacturing plants, data centers, and commercial facilities.",
      features: ["Plant Design", "Motor Control", "Lighting Systems"],
      color: "from-sky-500 to-indigo-600",
    },
  ];

  return (
    <section className="relative min-h-screen py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 animate-kenburns"
          style={{
            backgroundImage: "url(/services-bg.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black/90" />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6"
          >
            <Settings className="w-4 h-4" />
            What We Do
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Comprehensive electrical engineering solutions tailored to power your success
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10, rotateY: 5, rotateX: -2 }}
              className="perspective-1000"
            >
              <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/40 transition-all duration-500 overflow-hidden h-full group"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, j) => (
                    <span key={j} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60">
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                  <ArrowRight className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3D floating elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-6 flex-wrap justify-center">
            {["ISO 9001", "IEC 61439", "IEEE Standards", "OSHA Certified"].map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.7 + i * 0.1 }}
                whileHover={{ scale: 1.1, rotateZ: 3 }}
                className="px-5 py-2.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium"
              >
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page 3: Contact Section ──────────────────────────────
function ContactSection() {
  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+1 (555) 234-5678", color: "text-cyan-400" },
    { icon: Mail, label: "Email", value: "info@matrixeng.com", color: "text-orange-400" },
    { icon: MapPin, label: "Address", value: "1000 Circuit Drive, Tech City, CA 94000", color: "text-emerald-400" },
  ];

  return (
    <section className="relative min-h-screen py-20 sm:py-32 overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 animate-kenburns-reverse"
          style={{
            backgroundImage: "url(/contact-bg.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/85 to-black/90" />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6"
          >
            <Phone className="w-4 h-4" />
            Get In Touch
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
            Let&apos;s <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Ready to power your next project? Reach out and let&apos;s discuss how we can help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Service Interest</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all">
                    <option value="">Select a service</option>
                    <option value="power">Power Systems</option>
                    <option value="automation">Automation & Control</option>
                    <option value="circuit">Circuit Design</option>
                    <option value="safety">Safety & Compliance</option>
                    <option value="energy">Energy Management</option>
                    <option value="industrial">Industrial Solutions</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 outline-none transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-black font-bold py-6 text-lg shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:scale-[1.02]"
                >
                  Send Message
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
                className="flex items-center gap-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors shrink-0">
                  <info.icon className={`w-6 h-6 ${info.color}`} />
                </div>
                <div>
                  <div className="text-sm text-white/40 mb-1">{info.label}</div>
                  <div className="text-white font-medium">{info.value}</div>
                </div>
              </motion.div>
            ))}

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-1 overflow-hidden"
            >
              <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden bg-gradient-to-br from-cyan-900/30 to-black/50">
                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(0,212,255,0.4) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0,212,255,0.4) 1px, transparent 1px)
                    `,
                    backgroundSize: "30px 30px",
                  }}
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <MapPin className="w-10 h-10 text-cyan-400" />
                  </motion.div>
                  <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-xl animate-pulse" />
                </div>
                <div className="absolute bottom-3 left-3 text-xs text-white/40 bg-black/50 px-2 py-1 rounded">
                  Tech City, CA
                </div>
              </div>
            </motion.div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 hover:border-cyan-500/30 transition-all"
            >
              <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                <Gauge className="w-5 h-5 text-cyan-400" />
                Office Hours
              </h4>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="text-white/40">Mon - Fri</div>
                <div className="text-white/80">8:00 AM - 6:00 PM</div>
                <div className="text-white/40">Saturday</div>
                <div className="text-white/80">9:00 AM - 2:00 PM</div>
                <div className="text-white/40">Emergency</div>
                <div className="text-cyan-400 font-medium">24/7 Available</div>
              </div>
            </motion.div>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-cyan-400">MA</span><span className="text-white">TRIX</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              Powering innovation in electrical engineering since 1996. Delivering excellence across power systems, automation, and industrial solutions.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["About Us", "Services", "Projects", "Careers", "Contact"].map((link) => (
                <div key={link} className="text-white/40 hover:text-cyan-400 text-sm cursor-pointer transition-colors">{link}</div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Certifications</h4>
            <div className="flex flex-wrap gap-2">
              {["ISO 9001", "ISO 14001", "IEC 61439", "IEEE Standards", "OSHA"].map((cert) => (
                <span key={cert} className="text-xs px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">{cert}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© 2024 Matrix Engineering. All rights reserved.</p>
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
      { threshold: 0.3 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navigation activePage={activePage} onPageChange={scrollToSection} />

      <main className="flex-1">
        <div ref={(el) => { sectionRefs.current[0] = el; }}>
          <HeroSection isActive={activePage === 0} />
        </div>
        <div ref={(el) => { sectionRefs.current[1] = el; }}>
          <ServicesSection />
        </div>
        <div ref={(el) => { sectionRefs.current[2] = el; }}>
          <ContactSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
