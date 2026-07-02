import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Star, PlayCircle, RefreshCw, Layers, RotateCcw, Flame, Sparkles, Award, Clock } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// Import generated images
import maggieBowl from "../assets/images/maggie_bowl_1782964325082.jpg";
import maggieSpices from "../assets/images/maggie_spices_1782964338923.jpg";
import maggiePacket from "../assets/images/maggie_packet_1782964350087.jpg";

export function HeroSection() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  return (
    <section id="experience" className="relative h-[1800px] w-full px-6 md:px-16 lg:px-20">
      <div className="h-[942px] flex flex-col justify-center">
        <motion.div
          key={content.heroHeadingLine1 + content.heroHeadingLine2}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, margin: "-100px" }}
          className="max-w-[90%] xl:max-w-[85%]"
        >
          <h1 className="text-6xl md:text-9xl font-medium tracking-tighter mb-8 leading-none">
            <span className="block text-white/50 text-4xl md:text-6xl mb-4 font-light tracking-normal">{content.heroHeadingLine1}</span>
            <span className="text-gradient font-bold tracking-tighter">{content.heroHeadingLine2}</span>
          </h1>
          <p className="text-xl md:text-3xl text-white/70 max-w-2xl font-light leading-relaxed">
            {content.heroSubheading}
          </p>

          <div className="mt-16 flex flex-wrap gap-6 items-center">
            <button 
              onClick={() => document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })}
              className="glass-card px-10 py-5 text-white hover:bg-white/10 hover:scale-105 transition-all flex items-center gap-4 rounded-full text-lg cursor-none"
            >
              <span>{content.heroCTA}</span>
              <ChevronDown className="w-6 h-6 text-maggie-yellow animate-bounce" />
            </button>
            
            <button 
              onClick={() => document.getElementById("variants")?.scrollIntoView({ behavior: "smooth" })}
              className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/5 hover:scale-110 transition-all group cursor-none"
            >
              <PlayCircle className="w-6 h-6 text-white/60 group-hover:text-maggie-yellow transition-colors" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function StorySection() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  return (
    <section id="story" className="relative h-[942px] w-full flex items-center px-6 md:px-16 lg:px-20">
      <motion.div
        key={content.storyHeading}
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ margin: "-200px" }}
        className="w-full md:w-[60%] lg:w-[50%] ml-auto"
      >
        <div className="glass-card p-10 md:p-16 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-maggie-yellow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">{content.storyHeading.split(' ').slice(0, -1).join(' ')}<br/>{content.storyHeading.split(' ').slice(-1)}</h2>
          <p className="text-xl md:text-2xl text-white/60 leading-relaxed font-light">
            {content.storyText}
          </p>
          <div className="mt-8 overflow-hidden rounded-xl border border-white/10">
            <img 
              src={maggieSpices} 
              alt="Raw Spices Layout" 
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function ExplosionSection() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  return (
    <section id="ingredients" className="relative h-[942px] w-full flex items-center px-6 md:px-16 lg:px-20">
      <div className="max-w-3xl w-full">
        <motion.h2 
          key={content.explosionHeading}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ margin: "-200px" }}
          className="text-6xl md:text-8xl font-bold mb-12 text-gradient tracking-tighter"
        >
          {content.explosionHeading.split(' ').slice(0, -1).join(' ')}<br/>{content.explosionHeading.split(' ').slice(-1)}
        </motion.h2>
        
        <div className="space-y-6">
          {content.explosionItems.map((item, i) => (
            <motion.div 
              key={i + content.brandName}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8, ease: "easeOut" }}
              viewport={{ margin: "-100px" }}
              className="glass-card p-8 group hover:bg-white/10 transition-colors cursor-default"
            >
              <h3 className="text-2xl md:text-3xl font-semibold text-maggie-yellow mb-3 tracking-tight">{item.title}</h3>
              <p className="text-lg text-white/60 font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 360 Product Viewer
export function Product360Viewer() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  const [rotation, setRotation] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - startX.current;
    setRotation((prev) => (prev + deltaX * 0.5) % 360);
    startX.current = e.clientX;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // Touch support
  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    startX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.touches[0].clientX - startX.current;
    setRotation((prev) => (prev + deltaX * 0.5) % 360);
    startX.current = e.touches[0].clientX;
  };

  return (
    <section className="relative h-[942px] w-full flex flex-col justify-center items-center px-6 md:px-16 lg:px-20 py-24">
      <motion.div
        key={content.viewerHeading}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center mb-12 max-w-2xl"
      >
        <span className="text-maggie-yellow text-sm font-mono tracking-widest uppercase block mb-3">{content.viewerTag}</span>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight">{content.viewerHeading}</h2>
        <p className="text-white/60 mt-4 text-lg">{content.viewerText}</p>
      </motion.div>

      <div 
        className="relative w-full max-w-xl aspect-square glass-card flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden group select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        {/* Soft Background Lighting */}
        <div className="absolute inset-0 bg-gradient-to-tr from-maggie-yellow/10 via-transparent to-maggie-orange/5" />
        <div className="absolute w-[300px] h-[300px] bg-maggie-yellow/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-maggie-yellow/20 transition-all duration-500" />

        {/* 3D-like Pack container rotating */}
        <motion.div
          style={{ rotateY: rotation }}
          className="relative w-80 h-[440px] transform-gpu preserve-3d"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Front Face */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.8)] border border-white/10">
            <img 
              src={maggiePacket} 
              alt="Product Front" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Golden Highlights Border Glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-maggie-yellow/20 via-transparent to-white/10 pointer-events-none mix-blend-overlay" />
        </motion.div>

        {/* Rotation Helper HUD */}
        <div className="absolute bottom-6 flex items-center gap-2 text-xs font-mono text-white/40 uppercase tracking-widest bg-black/40 px-4 py-2 rounded-full border border-white/5 backdrop-blur">
          <RotateCcw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Interactive 3D Orbit</span>
        </div>
      </div>
    </section>
  );
}

// Exploded View Section
export function ExplodedView() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  const [exploded, setExploded] = useState(true);

  return (
    <section className="relative h-[942px] w-full flex flex-col justify-center px-6 md:px-16 lg:px-20 py-24 overflow-hidden">
      <div className="max-w-[90%] xl:max-w-[85%] mx-auto w-full mb-16">
        <span className="text-maggie-yellow text-sm font-mono tracking-widest uppercase block mb-3">{content.explodedTag}</span>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">{content.explodedHeading}</h2>
        <p className="text-white/60 mt-4 text-xl font-light">{content.explodedSubheading}</p>
        
        <div className="mt-8 flex gap-4">
          <button
            onClick={() => setExploded(true)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 cursor-none ${
              exploded ? "bg-maggie-yellow text-black" : "glass-card text-white hover:bg-white/10"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Exploded View</span>
          </button>
          <button
            onClick={() => setExploded(false)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-none ${
              !exploded ? "bg-maggie-yellow text-black" : "glass-card text-white hover:bg-white/10"
            }`}
          >
            <span>Assembled View</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Layer Stack Visualization */}
        <div className="relative h-[500px] flex items-center justify-center">
          {/* Layer 1 */}
          <motion.div
            animate={{ 
              y: exploded ? -180 : 0,
              opacity: exploded ? 0.9 : 0.4,
              scale: exploded ? 1.1 : 1
            }}
            transition={{ type: "spring", stiffness: 60, damping: 15 }}
            className="absolute z-40 bg-white/5 backdrop-blur border border-white/10 px-6 py-4 rounded-xl text-maggie-yellow font-mono text-sm tracking-wider shadow-2xl flex items-center gap-3"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>01 / {content.explodedLayers[0]}</span>
          </motion.div>

          {/* Layer 2 */}
          <motion.div
            animate={{ 
              y: exploded ? -90 : 0,
              opacity: exploded ? 0.95 : 0.4,
              scale: exploded ? 1.05 : 1
            }}
            transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.05 }}
            className="absolute z-30 bg-white/5 backdrop-blur border border-white/10 px-6 py-4 rounded-xl text-green-400 font-mono text-sm tracking-wider shadow-2xl flex items-center gap-3"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
            <span>02 / {content.explodedLayers[1]}</span>
          </motion.div>

          {/* Layer 3 */}
          <motion.div
            animate={{ 
              y: exploded ? 0 : 0,
              scale: exploded ? 1 : 0.95,
              rotate: exploded ? -5 : 0
            }}
            transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.1 }}
            className="absolute z-20 w-64 h-64 rounded-2xl overflow-hidden border border-maggie-yellow/30 shadow-[0_20px_50px_rgba(254,203,0,0.15)] bg-black"
          >
            <img src={maggieBowl} alt="Product Core" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
            <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur text-maggie-yellow font-mono text-xs">
              03 / {content.explodedLayers[2]}
            </div>
          </motion.div>

          {/* Layer 4 */}
          <motion.div
            animate={{ 
              y: exploded ? 90 : 0,
              opacity: exploded ? 0.95 : 0.4,
              scale: exploded ? 1.05 : 1
            }}
            transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.15 }}
            className="absolute z-10 bg-white/5 backdrop-blur border border-white/10 px-6 py-4 rounded-xl text-maggie-orange font-mono text-sm tracking-wider shadow-2xl flex items-center gap-3"
          >
            <Flame className="w-4 h-4 text-maggie-orange animate-bounce" />
            <span>04 / {content.explodedLayers[3]}</span>
          </motion.div>

          {/* Layer 5 */}
          <motion.div
            animate={{ 
              y: exploded ? 180 : 0,
              opacity: exploded ? 0.8 : 0.3,
              scale: exploded ? 1.1 : 1
            }}
            transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.2 }}
            className="absolute z-0 bg-white/5 backdrop-blur border border-white/10 px-6 py-4 rounded-xl text-white/60 font-mono text-sm tracking-wider shadow-2xl"
          >
            <span>05 / {content.explodedLayers[4]}</span>
          </motion.div>
        </div>

        {/* Detail Descriptions */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {exploded ? (
              <motion.div
                key="exploded-info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="glass-card p-8 border-maggie-yellow/20">
                  <span className="text-maggie-yellow font-mono text-xs uppercase tracking-widest">Active State</span>
                  <h3 className="text-3xl font-bold mt-2">{content.explodedActiveTitle}</h3>
                  <p className="text-white/60 mt-4 leading-relaxed font-light text-lg">
                    {content.explodedActiveDesc}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-6">
                    <span className="text-maggie-orange text-xs font-mono">STATUS</span>
                    <p className="text-2xl font-bold mt-1">Excellent</p>
                  </div>
                  <div className="glass-card p-6">
                    <span className="text-green-400 text-xs font-mono">QUALITY</span>
                    <p className="text-2xl font-bold mt-1">100% Pure</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="assembled-info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="glass-card p-8 border-white/10">
                  <span className="text-white/40 font-mono text-xs uppercase tracking-widest">Active State</span>
                  <h3 className="text-3xl font-bold mt-2">{content.explodedReadyTitle}</h3>
                  <p className="text-white/60 mt-4 leading-relaxed font-light text-lg">
                    {content.explodedReadyDesc}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-6">
                    <span className="text-maggie-yellow text-xs font-mono">READY</span>
                    <p className="text-2xl font-bold mt-1">Instant</p>
                  </div>
                  <div className="glass-card p-6">
                    <span className="text-white/40 text-xs font-mono">USE CASE</span>
                    <p className="text-2xl font-bold mt-1">Universal</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function InternalTechSection() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  return (
    <section id="tech" className="relative h-[942px] w-full flex flex-col justify-center items-end px-6 md:px-16 lg:px-20">
      <motion.div 
        key={content.techHeading}
        initial={{ opacity: 0, filter: "blur(20px)", scale: 0.9 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ margin: "-200px" }}
        className="max-w-5xl w-full text-right"
      >
        <h2 className="text-6xl md:text-8xl font-medium mb-12 tracking-tighter">{content.techHeading.split(' ').slice(0, -1).join(' ')}<br/>{content.techHeading.split(' ').slice(-1)}</h2>
        <div className="grid grid-cols-2 gap-6">
          {content.techItems.map((label, i) => (
            <motion.div 
              key={i + content.brandName} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="glass-card p-8 md:p-12 flex flex-col items-center justify-center aspect-square hover:bg-white/10 hover:scale-105 transition-all cursor-crosshair group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-maggie-yellow/0 group-hover:bg-maggie-yellow/5 transition-colors duration-500" />
              <span className="text-4xl md:text-5xl font-light text-maggie-yellow mb-4">0{i+1}</span>
              <span className="text-xl md:text-2xl font-medium tracking-tight">{label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// Interactive Color/Flavor Variants Customizer
export function ProductVariants() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  const [activeVariant, setActiveVariant] = useState(0);

  const variants = content.variants.map((v, i) => ({
    ...v,
    color: i === 0 ? "#fecb00" : i === 1 ? "#ef4444" : i === 2 ? "#22c55e" : "#f97316",
    accent: i === 0 ? "from-maggie-yellow to-yellow-600" : i === 1 ? "from-red-500 to-red-800" : i === 2 ? "from-green-400 to-emerald-700" : "from-orange-400 to-orange-700"
  }));

  return (
    <section id="variants" className="relative h-[942px] w-full flex flex-col justify-center px-6 md:px-16 lg:px-20 py-24">
      <div className="mb-16">
        <span className="text-maggie-yellow text-sm font-mono tracking-widest uppercase block mb-3">{content.variantsTag}</span>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight">{content.variantsHeading}</h2>
        <p className="text-white/60 mt-4 text-lg">{content.variantsSubheading}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-[90%] xl:max-w-[85%] mx-auto w-full items-center">
        {/* Left: Tab selection */}
        <div className="space-y-4">
          {variants.map((variant, i) => (
            <button
              key={i}
              onClick={() => setActiveVariant(i)}
              className={`w-full text-left p-6 rounded-2xl border transition-all duration-500 flex justify-between items-center cursor-none ${
                activeVariant === i
                  ? "bg-white/5 border-maggie-yellow/30 shadow-[0_10px_30px_rgba(254,203,0,0.05)]"
                  : "bg-transparent border-white/5 hover:border-white/10"
              }`}
            >
              <div>
                <h3 className="text-xl md:text-2xl font-semibold transition-colors" style={{ color: activeVariant === i ? variant.color : 'white' }}>
                  {variant.name}
                </h3>
                <p className="text-white/50 text-sm mt-1">{variant.desc}</p>
              </div>
              <div 
                className="w-4 h-4 rounded-full border-2 transition-transform duration-500" 
                style={{ 
                  borderColor: variant.color, 
                  backgroundColor: activeVariant === i ? variant.color : 'transparent',
                  transform: activeVariant === i ? 'scale(1.2)' : 'scale(1)'
                }} 
              />
            </button>
          ))}
        </div>

        {/* Right: Dynamic customizer view */}
        <div className="relative glass-card p-10 flex flex-col justify-between overflow-hidden aspect-[4/3] group">
          {/* Accent radial glow changing with flavor */}
          <div 
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[120px] pointer-events-none transition-all duration-1000"
            style={{ backgroundColor: variants[activeVariant].color, opacity: 0.2 }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeVariant + content.brandName}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="h-full flex flex-col justify-between z-10"
            >
              <div>
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest">Selected Edition</span>
                <h3 className="text-4xl font-bold mt-2 text-white">
                  {variants[activeVariant].name}
                </h3>
                <p className="text-white/60 mt-4 font-light text-lg">
                  {variants[activeVariant].desc}
                </p>
              </div>

              {/* Showcase cooked preview of selected noodle */}
              <div className="my-6 rounded-xl overflow-hidden border border-white/10 h-32 relative">
                <img 
                  src={maggieBowl} 
                  alt="Variant preview" 
                  className="w-full h-full object-cover opacity-60 filter saturate-[1.2]" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                <span className="absolute bottom-3 left-3 bg-black/60 px-2.5 py-1 rounded text-xs font-mono text-white/70 border border-white/5">
                  Dynamic Preview
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6">
                <div>
                  <span className="text-white/40 text-xs font-mono block">RATING</span>
                  <span className="text-xl font-bold mt-1 text-white">{variants[activeVariant].calories}</span>
                </div>
                <div>
                  <span className="text-white/40 text-xs font-mono block">GRADE</span>
                  <span className="text-xl font-bold mt-1 text-maggie-yellow">{variants[activeVariant].spicyLevel}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// Performance Infographics section
export function PerformanceStats() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  return (
    <section className="relative h-[942px] w-full flex flex-col justify-center px-6 md:px-16 lg:px-20 py-24 bg-gradient-to-b from-transparent to-black/30">
      <div className="text-center mb-16">
        <span className="text-maggie-yellow text-sm font-mono tracking-widest uppercase block mb-3">{content.statsTag}</span>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight">{content.statsHeading}</h2>
        <p className="text-white/60 mt-4 text-xl">{content.statsSubheading}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-[90%] xl:max-w-[85%] mx-auto w-full">
        {content.stats.map((stat, i) => {
          const icons = [Clock, Star, Award, Flame];
          const Icon = icons[i] || Star;
          return (
            <motion.div
              key={i + content.brandName}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="glass-card p-8 hover:bg-white/10 transition-all flex flex-col justify-between aspect-square group cursor-none"
            >
              <div className="flex justify-between items-start">
                <Icon className="w-8 h-8 text-maggie-yellow group-hover:scale-110 transition-transform duration-300" />
                <span className="text-xs font-mono text-white/30">0{i+1}</span>
              </div>

              <div className="my-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl md:text-6xl font-bold text-gradient">{stat.value}</span>
                  <span className="text-2xl font-semibold text-white/80">{stat.suffix}</span>
                </div>
                <h3 className="text-lg font-medium text-white/80 mt-2">{stat.label}</h3>
              </div>

              <p className="text-white/40 text-sm font-light leading-relaxed">{stat.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export function ReviewsSection() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  return (
    <section id="reviews" className="relative h-[942px] w-full flex flex-col justify-center px-6 md:px-16 lg:px-20 overflow-hidden">
      <motion.h2 
        key={content.reviewsHeading}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-6xl md:text-8xl font-bold mb-16 text-center text-gradient tracking-tighter"
      >
        {content.reviewsHeading}
      </motion.h2>
      
      <div className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {content.reviews.map((review, i) => (
          <motion.div 
            key={i + content.brandName}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.15, duration: 0.8 }}
            viewport={{ margin: "-100px" }}
            className="glass-card p-10 md:p-12 min-w-[350px] md:min-w-[500px] snap-center shrink-0 hover:bg-white/10 transition-colors"
          >
            <div className="flex text-maggie-yellow mb-6">
              {[...Array(5)].map((_, j) => <Star key={j} className="w-6 h-6 fill-current" />)}
            </div>
            <p className="text-2xl md:text-3xl text-white/90 mb-8 italic font-light leading-relaxed">"{review.text}"</p>
            <p className="text-sm md:text-base text-white/50 uppercase tracking-[0.2em] font-medium">{review.author}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function CTASection() {
  const { activeTheme } = useTheme();
  const content = activeTheme.content;
  return (
    <section className="relative h-[942px] w-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-t from-black via-black/80 to-transparent">
      <motion.div
        key={content.ctaHeading}
        initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h2 className="text-7xl md:text-9xl font-bold mb-6 text-gradient tracking-tighter">
          {content.ctaHeading}
        </h2>
        <p className="text-3xl md:text-5xl text-white/60 mb-16 font-light">
          {content.ctaSubheading}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="bg-maggie-yellow text-black font-semibold px-12 py-5 rounded-full hover:scale-105 hover:bg-maggie-orange transition-all text-xl w-full sm:w-auto shadow-[0_0_40px_rgba(254,203,0,0.3)] cursor-none">
            {content.ctaButton}
          </button>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass-card px-12 py-5 text-white hover:bg-white/10 transition-all rounded-full text-xl flex items-center justify-center gap-3 w-full sm:w-auto cursor-none"
          >
            <RefreshCw className="w-5 h-5" />
            <span>{content.ctaSecondary}</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
