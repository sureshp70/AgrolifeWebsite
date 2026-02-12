"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FAQItem from "../components/layout/FAQItem";
import { 
  Menu, X, ChevronLeft, ChevronRight, CheckCircle2, 
  Microscope, Bean, Truck, Phone, Mail, MapPin, 
  Facebook, Instagram, Twitter, Youtube, ArrowRight, PlayCircle
} from "lucide-react";
function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const currentProgress = window.scrollY;
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      if (scrollHeight) {
        setScrollProgress(Number((currentProgress / scrollHeight).toFixed(2)) * 100);
      }
    };

    window.addEventListener("scroll", updateScrollProgress);
    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[100] pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-emerald-600 via-yellow-500 to-emerald-600 origin-left"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}
function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) setIsVisible(true);
      else setIsVisible(false);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-4 bg-emerald-900 text-yellow-500 rounded-full shadow-2xl border border-emerald-800 hover:bg-yellow-500 hover:text-emerald-900 transition-all group"
        >
          <ChevronRight className="-rotate-90 group-hover:-translate-y-1 transition-transform" size={24} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
// --- 1. PreLoader Component ---
function PreLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div 
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#062c1e] text-white"
        >
          <div className="relative flex items-center justify-center">
            {/* Pulsing Outer Ring */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute h-32 w-32 rounded-full border border-yellow-500/30"
            />
            
            {/* Rotating Progress Circle */}
            <svg className="h-24 w-24 rotate-[-90deg]">
              <motion.circle
                cx="48"
                cy="48"
                r="45"
                stroke="#ffb703"
                strokeWidth="2"
                fill="transparent"
                initial={{ strokeDasharray: "0 283" }}
                animate={{ strokeDasharray: "283 283" }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
              />
            </svg>

            {/* Center Icon */}
            <motion.div 
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute"
            >
              <Bean size={40} className="text-yellow-500" />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-10 text-center"
          >
            <h2 className="text-xl font-light tracking-[0.4em] uppercase">
              Agro<span className="font-bold">Life</span>
            </h2>
            <p className="text-[10px] mt-2 tracking-[0.2em] text-emerald-400 uppercase">
              Cultivating Innovation
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// --- 2. Logo Ticker (Side Scroller) ---
function LogoTicker() {
  const partners = ["GreenTech", "OrganicCert", "FarmerPride", "EcoHarvest", "PureSoil", "AgriGlobal"];
  return (
    <div className="py-12 bg-white border-y border-slate-100 overflow-hidden">
      <div className="container mx-auto px-6 mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Trusted by Industry Leaders</p>
      </div>
      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div 
          animate={{ x: "-50%" }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex flex-none gap-20 pr-20"
        >
          {[...partners, ...partners].map((item, i) => (
            <div key={i} className="text-3xl font-black text-slate-200 hover:text-emerald-600 transition-colors cursor-default whitespace-nowrap">
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// --- 3. Main Home Component ---
export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      badge: "Innovation",
      title: <>Modern Agriculture <span className="text-yellow-500">Solutions</span></>,
      desc: "Advanced drones aur automated irrigation ke saath apni paidawar ko naye mukam par le jayein. Kheti ab hogi smart aur profitable.",
      img: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1600&q=80"
    },
    {
      badge: "100% Organic",
      title: <>Pure Earth, <span className="text-yellow-500">Healthy Life</span></>,
      desc: "Shuddh mitti se ugi tazi sabziyan aur anaaj, bina kisi chemical ke upyog ke. Hamara organic model kisan aur grahak dono ke liye behtar hai.",
      img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      <PreLoader />
      <ScrollProgress /> {/* New Top Progress Bar */}
      <ScrollToTop />    {/* New Bottom-Right Button */}
      
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        
        {/* --- Navigation --- */}
        <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md">
          <div className="container mx-auto flex items-center justify-between px-6 py-4">
            <div className="text-2xl font-bold text-emerald-900">
              Agro<span className="text-yellow-500">Life</span>
            </div>

            <nav className="hidden items-center space-x-8 lg:flex">
              {["Home", "About", "Process", "FAQ", "Contact"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="font-semibold text-emerald-900 hover:text-yellow-600 transition-colors">
                  {item}
                </a>
              ))}
              <div className="flex gap-4 pl-4 border-l border-slate-200">
                <button className="rounded-full border-2 border-emerald-800 px-6 py-2 font-bold text-emerald-800 hover:bg-emerald-50 transition-all">Login</button>
                <button className="rounded-full bg-emerald-800 px-6 py-2 font-bold text-white shadow-lg hover:bg-emerald-700 hover:-translate-y-1 transition-all">Register</button>
              </div>
            </nav>

            <button className="lg:hidden text-emerald-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-white border-t overflow-hidden"
              >
                <div className="flex flex-col p-6 space-y-4">
                  {["Home", "About", "Process", "FAQ", "Contact","login"].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">{item}</a>
                  ))}
                  <div className="pt-4 flex flex-col gap-3">
                    <button className="w-full rounded-xl border border-emerald-800 py-3 text-emerald-800 font-bold">Login</button>
                    <button className="w-full rounded-xl bg-emerald-800 py-3 text-white font-bold">Register</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* --- Hero Slider --- */}
      <section id="home" className="relative min-h-[100svh] w-full overflow-hidden bg-emerald-900 flex flex-col">
  {/* Background Layer */}
  <AnimatePresence mode="wait">
    <motion.div
      key={currentSlide}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 z-0"
      style={{ 
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.8) 100%), url(${slides[currentSlide].img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    />
  </AnimatePresence>

  {/* Content Layer */}
  <div className="container relative z-10 mx-auto flex flex-1 flex-col justify-center px-6 pt-20 pb-32">
    <motion.div 
      key={`text-${currentSlide}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl text-center md:text-left"
    >
      <span className="inline-block rounded-full bg-yellow-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-900">
        {slides[currentSlide].badge}
      </span>
      
      <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white md:text-7xl">
        {slides[currentSlide].title}
      </h1>
      
      <p className="mt-4 text-base leading-relaxed text-slate-200 md:text-xl">
        {slides[currentSlide].desc}
      </p>

      {/* Buttons: Stacked on mobile, side-by-side on desktop */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
        <button className="flex h-14 items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 font-bold text-white shadow-lg active:scale-95 transition-transform">
          Learn More <ArrowRight size={20} />
        </button>
        <button className="flex h-14 items-center justify-center gap-2 rounded-full border-2 border-white/50 bg-white/10 px-8 font-bold text-white backdrop-blur-md active:scale-95 transition-transform">
          <PlayCircle size={20} /> Watch Video
        </button>
      </div>
    </motion.div>
  </div>

  {/* Navigation Arrows: Fixed at bottom with better spacing */}
  <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-6 md:justify-end md:pr-12">
    <button 
      onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)} 
      className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xl border border-white/10 hover:bg-yellow-500 hover:text-emerald-900 transition-all"
      aria-label="Previous slide"
    >
      <ChevronLeft size={28} />
    </button>
    <button 
      onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)} 
      className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xl border border-white/10 hover:bg-yellow-500 hover:text-emerald-900 transition-all"
      aria-label="Next slide"
    >
      <ChevronRight size={28} />
    </button>
  </div>
</section>

        {/* --- Side Scroller Section --- */}
        <LogoTicker />

        {/* --- About Section --- */}
        <section id="about" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col items-center gap-16 lg:flex-row">
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -50 }}
                viewport={{ once: true }}
                className="relative flex-1"
              >
                <div className="overflow-hidden rounded-2xl rounded-tr-[120px] shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80" 
                    alt="Farming" 
                    className="w-full transition-transform hover:scale-105 duration-700"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 rounded-2xl bg-yellow-500 p-8 text-center shadow-xl">
                  <div className="text-4xl font-black text-emerald-900">25+</div>
                  <div className="text-sm font-bold uppercase text-emerald-800">Years Trust</div>
                </div>
              </motion.div>

              <div className="flex-1">
                <span className="font-bold uppercase tracking-widest text-emerald-600">Our Heritage</span>
                <h2 className="mt-4 text-4xl font-bold text-emerald-900 md:text-5xl">Cultivating Excellence Through <span className="text-yellow-500">Innovation</span></h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-600">
                  At AgroLife, we bridge the gap between traditional farming wisdom and modern agricultural technology. We ensure every harvest is healthier and every farm is more productive.
                </p>
                
                <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {["Certified Organic Seeds", "Precision Soil Analysis", "Smart Irrigation Tech", "24/7 Expert Support"].map((feat) => (
                    <div key={feat} className="flex items-center gap-3 font-semibold text-emerald-900">
                      <CheckCircle2 className="text-yellow-500" size={20} /> {feat}
                    </div>
                  ))}
                </div>
                <button className="mt-10 rounded-xl bg-emerald-800 px-8 py-4 font-bold text-white shadow-lg transition-all hover:bg-emerald-700">
                  Read Our Story
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* --- Process Section --- */}
        <section id="process" className="bg-emerald-900 py-24 text-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold md:text-5xl">Our Working Process</h2>
            <p className="mt-4 text-emerald-400">Simple steps for better harvest</p>
            
            <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
              {[
                { icon: Microscope, title: "Soil Testing", desc: "Mitti ki jaanch karke sahi fasal chunein." },
                { icon: Bean, title: "Growth", desc: "Organic fertilizers ka natural use." },
                { icon: Truck, title: "Direct Market", desc: "Fasal seedhe market tak pahunchayein." }
              ].map((step, idx) => (
                <motion.div 
                  key={idx}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 30 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="flex flex-col items-center"
                >
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-yellow-500 text-emerald-900 shadow-lg">
                    <step.icon size={36} />
                  </div>
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                  <p className="mt-4 text-emerald-100 opacity-80">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- FAQ Section --- */}
        <section id="faq" className="py-24 bg-slate-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <span className="font-bold uppercase tracking-widest text-emerald-600">Common Inquiries</span>
              <h2 className="mt-4 text-4xl font-bold text-emerald-900 md:text-5xl">Frequently Asked <span className="text-yellow-500">Questions</span></h2>
              <div className="mt-4 h-1 w-24 bg-yellow-500 mx-auto rounded-full" />
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                { q: "How do I know if my soil is healthy for organic farming?", a: "We provide a comprehensive soil diagnostic service. Our experts analyze pH levels, nutrient density, and microbial activity to provide a customized roadmap for your transition." },
                { q: "Are your seeds certified and non-GMO?", a: "Yes, all seeds provided by AgroLife are 100% certified organic and non-GMO, sourced from regulated heritage farms to ensure high yield." },
                { q: "Do you offer drone-based irrigation support?", a: "Absolutely. We use high-tech drones for precision spraying and irrigation, saving up to 40% water while ensuring every plant gets exact nutrients." }
              ].map((faq, index) => (
                <FAQItem key={index} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </div>
        </section>

        {/* --- Contact Us Section --- */}
        <section id="contact" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row bg-white rounded-[40px] overflow-hidden shadow-2xl border border-slate-100">
              <div className="lg:w-1/3 bg-emerald-900 p-12 text-white flex flex-col justify-between">
                <div>
                  <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Contact Info</span>
                  <h2 className="text-4xl font-bold mt-4 leading-tight">Let's Start a <span className="text-yellow-500">Green Project</span> Together</h2>
                </div>
                <div className="space-y-8 my-12">
                  <div className="flex items-center gap-6">
                    <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center text-yellow-500"><Phone size={24} /></div>
                    <div><p className="text-sm text-emerald-300">Call Us Directly</p><h4 className="text-xl font-bold text-white">+91 98765 43210</h4></div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center text-yellow-500"><Mail size={24} /></div>
                    <div><p className="text-sm text-emerald-300">Send an Email</p><h4 className="text-xl font-bold text-white">support@agrolife.com</h4></div>
                  </div>
                </div>
                <div className="flex gap-4">
                  {[Facebook, Instagram, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-yellow-500 hover:text-emerald-900 transition-all"><Icon size={18} /></a>
                  ))}
                </div>
              </div>
              <div className="lg:w-2/3 p-12">
                <h3 className="text-2xl font-bold text-emerald-900 mb-2">Send Us a Message</h3>
                <div className="h-1 w-12 bg-yellow-500 rounded-full mb-10" />
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Full Name" className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500" />
                    <input type="email" placeholder="Email Address" className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500" />
                  </div>
                  <input type="text" placeholder="Subject" className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500" />
                  <textarea rows={5} placeholder="How can we help your farm grow?" className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"></textarea>
                  <button className="w-full bg-emerald-800 text-white font-bold py-5 rounded-xl shadow-lg hover:bg-emerald-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
                    Submit Message <ArrowRight size={20} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* --- Footer --- */}
        <footer className="bg-slate-900 pt-20 pb-10 text-slate-300">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
              <div className="col-span-1 md:col-span-1">
                <div className="text-3xl font-bold text-white">Agro<span className="text-yellow-500">Life</span></div>
                <p className="mt-6 leading-relaxed">Leading organic revolution in India since 1995. Grow more, naturally and sustainably.</p>
                <div className="mt-8 flex gap-4">
                  {[Facebook, Instagram, Twitter, Youtube].map((Icon, idx) => (
                    <a key={idx} href="#" className="rounded-lg bg-slate-800 p-3 hover:bg-yellow-500 hover:text-emerald-900 transition-all"><Icon size={20} /></a>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Quick Links</h4>
                <ul className="mt-6 space-y-4">
                  {["Home", "About", "Services", "Projects"].map(l => (
                    <li key={l}><a href="#" className="hover:text-yellow-500 transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Support</h4>
                <ul className="mt-6 space-y-4">
                  {["FAQ", "Privacy Policy", "Terms", "Contact"].map(l => (
                    <li key={l}><a href="#" className="hover:text-yellow-500 transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Contact Us</h4>
                <ul className="mt-6 space-y-6">
                  <li className="flex gap-4"><MapPin className="text-yellow-500" size={20} /> Punjab, India</li>
                  <li className="flex gap-4"><Phone className="text-yellow-500" size={20} /> +91 98765 43210</li>
                  <li className="flex gap-4"><Mail className="text-yellow-500" size={20} /> support@agrolife.com</li>
                </ul>
              </div>
            </div>
            <div className="mt-20 border-t border-slate-800 pt-10 text-center text-sm opacity-50">
              © 2026 AgroLife Innovations | Designed for Farmers.
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}