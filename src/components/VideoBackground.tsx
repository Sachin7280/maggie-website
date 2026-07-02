import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useEffect, RefObject } from "react";

export function VideoBackground({ containerRef }: { containerRef?: RefObject<HTMLDivElement | null> }) {
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    container: containerRef
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.4, 0.6], [0.8, 0.8, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.4, 0.6, 1], [0, 0.8, 0.8]);
  
  // Add an interactive cinematic zoom/scale effect on scroll
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const video1Src = "https://res.cloudinary.com/djsurxemd/video/upload/v1782962913/Maggi_noodles_packet_unfolds_spices_202607020857_kaxajt.mp4";
  const video2Src = "https://res.cloudinary.com/djsurxemd/video/upload/v1782962903/Maggi_noodles_packet_unfolds_spices_202607020857_1_suy7ro.mp4";

  useEffect(() => {
    // Ensure both videos start playing automatically and loop flawlessly
    const playVideos = () => {
      if (video1Ref.current) {
        video1Ref.current.play().catch(() => {});
      }
      if (video2Ref.current) {
        video2Ref.current.play().catch(() => {});
      }
    };

    playVideos();

    // Trigger play again on user interaction to bypass mobile browser auto-play block policies
    window.addEventListener("touchstart", playVideos);
    window.addEventListener("click", playVideos);

    return () => {
      window.removeEventListener("touchstart", playVideos);
      window.removeEventListener("click", playVideos);
    };
  }, []);

  return (
    <div className="sticky top-0 w-full h-[942px] z-0 pointer-events-none bg-black overflow-hidden mb-[-942px]">
      {/* Premium Vignette & Dark Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/30 to-[#050505]/80 z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)] z-10" />
      
      <motion.div style={{ scale }} className="absolute inset-0 w-full h-full">
        <motion.video
          ref={video1Ref}
          src={video1Src}
          style={{ opacity: opacity1 }}
          className="absolute inset-0 w-full h-full object-cover"
          playsInline
          muted
          loop
          autoPlay
          preload="auto"
        />
        <motion.video
          ref={video2Ref}
          src={video2Src}
          style={{ opacity: opacity2 }}
          className="absolute inset-0 w-full h-full object-cover"
          playsInline
          muted
          loop
          autoPlay
          preload="auto"
        />
      </motion.div>
    </div>
  );
}

