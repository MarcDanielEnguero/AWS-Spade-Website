import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Facebook, Linkedin, Mail, ChevronLeft, ChevronRight } from "lucide-react";

function asset(name: string) {
  // If it's already a full path (starts with /), return as is
  if (name.startsWith('/')) {
    return name;
  }
  // Otherwise, use the .figma path
  return new URL(`../../.figma/image/${name}`, import.meta.url).toString();
}

interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  color: string;
  facebook?: string;
  linkedin?: string;
  email?: string;
}

interface TeamCarouselProps {
  members: TeamMember[];
}

export default function TeamCarousel({ members }: TeamCarouselProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(0);
  const isTransitioning = React.useRef(false);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 20 : -20,
      opacity: 0,
      scale: 0.95,
      rotateY: direction > 0 ? 5 : -5,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -20 : 20,
      opacity: 0,
      scale: 0.95,
      rotateY: direction > 0 ? -5 : 5,
    }),
  };

  const paginate = (newDirection: number) => {
    if (isTransitioning.current) return;
    
    const newIndex = currentIndex + newDirection;
    if (newIndex >= 0 && newIndex < members.length) {
      isTransitioning.current = true;
      setDirection(newDirection);
      setCurrentIndex(newIndex);
      
      setTimeout(() => {
        isTransitioning.current = false;
      }, 250);
    }
  };

  React.useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2;

      if (!isVisible) {
        isTransitioning.current = false;
        return;
      }

      // Check boundaries
      const atStart = currentIndex === 0;
      const atEnd = currentIndex === members.length - 1;
      const scrollingUp = e.deltaY < 0;
      const scrollingDown = e.deltaY > 0;

      // Allow scroll out at boundaries
      if ((atStart && scrollingUp) || (atEnd && scrollingDown)) {
        isTransitioning.current = false;
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      if (isTransitioning.current) return;

      const newDirection = e.deltaY > 0 ? 1 : -1;
      paginate(newDirection);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [currentIndex, members.length]);

  return (
    <div ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Progress indicator */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {members.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              width: currentIndex === i ? 32 : 8,
              backgroundColor: currentIndex === i ? "rgb(238, 141, 11)" : "rgba(255, 255, 255, 0.3)",
            }}
            transition={{ duration: 0.3 }}
            className="h-1.5 rounded-full"
          />
        ))}
      </div>

      {/* Carousel container - stacked cards */}
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden" style={{ perspective: '1000px' }}>
        {/* Show next 2 cards in stack behind */}
        {[2, 1].map((offset) => {
          const stackIndex = currentIndex + offset;
          if (stackIndex >= members.length) return null;
          
          return (
            <div
              key={`stack-${stackIndex}`}
              className="absolute w-full h-full flex items-center justify-center px-4 pointer-events-none"
              style={{
                transform: `translateY(${offset * 20}px) scale(${1 - offset * 0.05})`,
                opacity: 0.3,
                zIndex: 10 - offset,
              }}
            >
              <div className="w-full max-w-2xl">
                <div className="relative overflow-hidden rounded-3xl">
                  <div className={`absolute inset-0 bg-gradient-to-br ${members[stackIndex].color} pointer-events-none z-10 opacity-50`} />
                  <div className="relative h-[500px] w-full overflow-hidden">
                    <img
                      src={asset(members[stackIndex].image)}
                      alt={members[stackIndex].name}
                      className="h-full w-full object-contain bg-gradient-to-b from-black/20 to-black/60 grayscale"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Active card */}
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 0.2,
              ease: [0.32, 0.72, 0, 1],
            }}
            className="absolute w-full h-full flex items-center justify-center px-4"
            style={{ zIndex: 20 }}
          >
            <div className="w-full max-w-2xl">
              <div className="relative overflow-hidden rounded-3xl">
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${members[currentIndex].color} pointer-events-none z-10`} />

                {/* Large image section */}
                <div className="relative h-[500px] w-full overflow-hidden">
                  <img
                    src={asset(members[currentIndex].image)}
                    alt={members[currentIndex].name}
                    className="h-full w-full object-contain bg-gradient-to-b from-black/20 to-black/60"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                  {/* Content overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div>
                      <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                        {members[currentIndex].name}
                      </h3>
                      <p className="mt-2 text-base md:text-lg font-semibold text-[#ee8d0b]">
                        {members[currentIndex].role}
                      </p>
                      <p className="mt-4 text-sm md:text-base leading-7 text-white/80">
                        {members[currentIndex].bio}
                      </p>

                      {/* Social media icons */}
                      {(members[currentIndex].facebook || members[currentIndex].linkedin || members[currentIndex].email) && (
                        <div className="mt-6 flex items-center gap-3">
                          {members[currentIndex].facebook && (
                            <motion.a
                              href={members[currentIndex].facebook}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.15, y: -3 }}
                              whileTap={{ scale: 0.95 }}
                              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm text-white hover:bg-[#ee8d0b] hover:text-black transition-all duration-300 ring-1 ring-white/20"
                              aria-label="Facebook"
                            >
                              <Facebook className="h-5 w-5" />
                            </motion.a>
                          )}
                          {members[currentIndex].linkedin && (
                            <motion.a
                              href={members[currentIndex].linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.15, y: -3 }}
                              whileTap={{ scale: 0.95 }}
                              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm text-white hover:bg-[#ee8d0b] hover:text-black transition-all duration-300 ring-1 ring-white/20"
                              aria-label="LinkedIn"
                            >
                              <Linkedin className="h-5 w-5" />
                            </motion.a>
                          )}
                          {members[currentIndex].email && (
                            <motion.a
                              href={`mailto:${members[currentIndex].email}`}
                              whileHover={{ scale: 1.15, y: -3 }}
                              whileTap={{ scale: 0.95 }}
                              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm text-white hover:bg-[#ee8d0b] hover:text-black transition-all duration-300 ring-1 ring-white/20"
                              aria-label="Email"
                            >
                              <Mail className="h-5 w-5" />
                            </motion.a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows */}
        {currentIndex > 0 && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(-1)}
            className="absolute left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-[#ee8d0b] transition-all duration-300 ring-1 ring-white/20"
            aria-label="Previous member"
          >
            <ChevronLeft className="h-6 w-6" />
          </motion.button>
        )}
        {currentIndex < members.length - 1 && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(1)}
            className="absolute right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-[#ee8d0b] transition-all duration-300 ring-1 ring-white/20"
            aria-label="Next member"
          >
            <ChevronRight className="h-6 w-6" />
          </motion.button>
        )}
      </div>

      {/* Scroll hint */}
      <motion.div
        animate={{
          opacity: [0.5, 1, 0.5],
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
      >
        <div className="text-sm text-white/60">
          {currentIndex < members.length - 1 ? "Scroll to see next member" : "Scroll to continue"}
        </div>
        <div className="mt-2 flex justify-center">
          <div className="h-8 w-5 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-[#ee8d0b]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
