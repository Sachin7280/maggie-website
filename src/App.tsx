import { useEffect, useState, useRef, useLayoutEffect, RefObject } from "react";
import { Maximize, Linkedin } from "lucide-react";
import { useTheme } from "./context/ThemeContext";
import { themes } from "./themes";
import { Loader } from "./components/Loader";
import { VideoBackground } from "./components/VideoBackground";
import { CustomCursor } from "./components/CustomCursor";
import { Header } from "./components/Header";
import { 
  HeroSection, 
  StorySection, 
  ExplosionSection, 
  Product360Viewer,
  ExplodedView,
  InternalTechSection,
  ProductVariants,
  PerformanceStats,
  ReviewsSection,
  CTASection
} from "./components/Sections";

// Auto-scroll Component
const AutoScrollEngine = ({ artboardRef }: { artboardRef: RefObject<HTMLDivElement | null> }) => {
  const { themeIndex } = useTheme();
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const artboard = artboardRef.current;
    if (!artboard) return;

    // Reset scroll to top on theme change
    artboard.scrollTo({ top: 0, behavior: "instant" });

    let isScrolling = true;
    
    const runScroll = async () => {
      const sections = Array.from(artboard.querySelectorAll("section"));
      if (sections.length === 0) return;

      for (let i = 0; i < sections.length; i++) {
        if (!isScrolling) break;
        
        const section = sections[i] as HTMLElement;
        section.scrollIntoView({ behavior: "smooth", block: "center" });

        // Wait for scroll to finish + 1s pause
        await new Promise((resolve) => {
          scrollTimeout.current = setTimeout(resolve, 2000); // 1s for scroll transition + 1s pause
        });
      }

      if (isScrolling) {
        // Return to top
        artboard.scrollTo({ top: 0, behavior: "smooth" });
        await new Promise((resolve) => {
          scrollTimeout.current = setTimeout(resolve, 2000);
        });
        runScroll();
      }
    };

    // Initial delay before starting
    const startTimeout = setTimeout(() => {
      runScroll();
    }, 1000);

    return () => {
      isScrolling = false;
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      clearTimeout(startTimeout);
    };
  }, [themeIndex, artboardRef]);

  return null;
};

export default function App() {
  const { activeTheme, setThemeIndex, themeIndex } = useTheme();
  const [loading, setLoading] = useState(true);
  const [scale, setScale] = useState(1);
  const artboardRef = useRef<HTMLDivElement>(null);

  // Scaling Engine
  useLayoutEffect(() => {
    const handleResize = () => {
      const newScale = Math.min(
        1,
        Math.min(
          (window.innerWidth - 32) / 1747,
          (window.innerHeight - 32) / 1094
        )
      );
      setScale(newScale);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((e) => {
        console.error(`Error attempting to enable full-screen mode: ${e.message} (${e.name})`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div 
      className={`h-screen w-screen overflow-hidden flex items-center justify-center transition-colors duration-1000 ease-in-out ${activeTheme.outerBg}`}
    >
      <CustomCursor />
      
      {loading && <Loader onComplete={() => setLoading(false)} />}

      <div 
        className="flex-shrink-0 flex flex-col items-center justify-between"
        style={{
          width: "1747px",
          height: "1094px",
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Top Title Banner & Controls */}
        <div className="w-full h-[96px] flex items-center justify-between px-12">
          <div className="w-48">
             <button 
                onClick={toggleFullscreen}
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all cursor-none"
             >
                <Maximize className="w-5 h-5 text-black/60" />
             </button>
          </div>

          <h1 className="font-cursive text-4xl text-black/80 leading-none">
            Type "Code" For Full Guide
          </h1>

          <div className="w-48 flex justify-end">
             <button
               onClick={() => setThemeIndex((themeIndex + 1) % themes.length)}
               className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-lg font-medium hover:scale-110 active:scale-95 transition-all cursor-none"
             >
               {themeIndex + 1}
             </button>
          </div>
        </div>

        {/* The 1747x942 Elevated Artboard */}
        <div 
          ref={artboardRef}
          className="w-[1747px] h-[942px] bg-[#050505] rounded-2xl overflow-y-auto overflow-x-hidden relative selection:bg-maggie-yellow selection:text-black scrollbar-hide shadow-artboard"
          style={{
            boxShadow: "0 40px 90px -20px rgba(0,0,0,.45), 0 20px 40px -15px rgba(0,0,0,.30), 0 0 0 1px rgba(0,0,0,.08), inset 0 1px 2px rgba(255,255,255,.25)",
            msOverflowStyle: 'none',
            scrollbarWidth: 'none'
          }}
        >
          {!loading && (
            <>
              <AutoScrollEngine artboardRef={artboardRef} />
              <Header containerRef={artboardRef} />
              <VideoBackground containerRef={artboardRef} />
              <main className="relative z-10 text-white">
                <HeroSection />
                <StorySection />
                <ExplosionSection />
                <Product360Viewer />
                <ExplodedView />
                <InternalTechSection />
                <ProductVariants />
                <PerformanceStats />
                <ReviewsSection />
                <CTASection />
                
                <footer className="w-full py-12 text-center text-white/30 text-sm glass-card mt-24 rounded-none border-x-0 border-b-0">
                  <p>&copy; {new Date().getFullYear()} {activeTheme.content.footerText}</p>
                </footer>
              </main>
            </>
          )}
        </div>

        {/* Signature Branded Footer */}
        <div className="w-full h-[56px] flex items-center justify-center">
          <a 
            href="https://linkedin.com/in/letssachin" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 group transition-transform duration-300 hover:scale-105 cursor-none"
          >
            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
              <Linkedin className="w-4 h-4 text-white fill-current" />
            </div>
            <span className="text-black font-bold tracking-widest uppercase text-xs">
              @letssachin
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
