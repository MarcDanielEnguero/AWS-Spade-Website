import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";

function asset(name: string) {
  return new URL(`../../.figma/image/${name}`, import.meta.url).toString();
}

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [showDayOne, setShowDayOne] = React.useState(false);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    // Show "Day One" screen after loading
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
      setShowDayOne(true);
    }, 1800);

    // Hide "Day One" screen
    const dayOneTimer = setTimeout(() => {
      setShowDayOne(false);
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(loadingTimer);
      clearTimeout(dayOneTimer);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#191919]"
          >
            {/* Animated background blobs */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ee8d0b]/30 blur-[120px]"
              />
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute left-1/3 top-1/3 h-64 w-64 rounded-full bg-white/10 blur-[100px]"
              />
            </div>

            {/* Loading content */}
            <div className="relative z-10 flex flex-col items-center gap-8">
              {/* Logo animation - larger and borderless */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 20,
                  duration: 0.8,
                }}
                className="relative"
              >
                {/* Rotating glow effect */}
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -inset-8 rounded-full bg-gradient-to-r from-[#ee8d0b]/30 via-transparent to-[#ee8d0b]/30 blur-3xl"
                />
                
                {/* Logo - borderless and larger */}
                <motion.img
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  src={asset("mmyv0w7y-4n5msre.png")}
                  alt="AWS Cloud Club - Spade"
                  className="relative h-40 w-40 rounded-3xl object-cover"
                />
              </motion.div>

              {/* Text animation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-center"
              >
                <motion.h1
                  className="text-3xl font-extrabold tracking-tight text-white"
                  animate={{
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  AWS Cloud Club
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="mt-2 text-lg font-semibold text-[#ee8d0b]"
                >
                  Spade
                </motion.p>
              </motion.div>

              {/* Progress bar with percentage */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="w-80"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-white/60">Loading</span>
                  <span className="text-xs font-bold text-[#ee8d0b]">{progress}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10 ring-1 ring-inset ring-white/5">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#ee8d0b] to-[#ff9a1f] shadow-[0_0_10px_rgba(238,141,11,0.5)]"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* "It's Always Day One" screen */}
      <AnimatePresence>
        {showDayOne && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          >
            {/* Animated gradient background */}
            <motion.div
              animate={{
                background: [
                  "linear-gradient(135deg, #191919 0%, #ee8d0b 50%, #191919 100%)",
                  "linear-gradient(135deg, #191919 0%, #ff9a1f 50%, #191919 100%)",
                  "linear-gradient(135deg, #191919 0%, #ee8d0b 50%, #191919 100%)",
                ],
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0"
              style={{
                backgroundSize: "200% 200%",
              }}
            />

            {/* Overlay gradient blobs with more variety */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                  x: [0, 100, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[#ee8d0b]/40 blur-[120px]"
              />
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.5, 0.2],
                  x: [0, -100, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-white/20 blur-[120px]"
              />
              <motion.div
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.15, 0.4, 0.15],
                  y: [0, -80, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff9a1f]/30 blur-[100px]"
              />
            </div>

            {/* Animated accent shapes */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              {/* Top left accent */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-[#ee8d0b]/30 to-transparent blur-2xl"
              />
              {/* Top right accent */}
              <motion.div
                animate={{
                  rotate: [360, 0],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-to-bl from-white/20 to-transparent blur-3xl"
              />
              {/* Bottom left accent */}
              <motion.div
                animate={{
                  rotate: [0, -360],
                  x: [0, 50, 0],
                }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-gradient-to-tr from-[#ff9a1f]/25 to-transparent blur-2xl"
              />
              {/* Bottom right accent */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                  y: [0, -50, 0],
                }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-tl from-[#ee8d0b]/35 to-transparent blur-2xl"
              />
            </div>

            {/* Text content */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 text-center px-4"
            >
              <motion.h1
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#ee8d0b] to-white bg-clip-text text-transparent"
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                It's Always Day One
              </motion.h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-6 h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-[#ee8d0b] to-transparent"
              />
              
              {/* Additional decorative elements */}
              <motion.div
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-10 left-1/2 -translate-x-1/2 h-20 w-20 rounded-full bg-[#ee8d0b]/20 blur-xl"
              />
              <motion.div
                animate={{
                  opacity: [0.2, 0.5, 0.2],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -bottom-10 left-1/2 -translate-x-1/2 h-24 w-24 rounded-full bg-white/15 blur-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
