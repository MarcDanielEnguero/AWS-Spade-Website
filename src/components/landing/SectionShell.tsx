import * as React from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export default function SectionShell({
  id,
  kicker,
  title,
  subtitle,
  className,
  children,
}: {
  id?: string;
  kicker?: string;
  title: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id={id} className={cn("scroll-mt-24 py-14", className)} ref={ref}>
      <div className="mx-auto w-full max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {kicker ? (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-xs font-semibold uppercase tracking-widest text-[#ee8d0b]"
            >
              {kicker}
            </motion.div>
          ) : null}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-3 text-3xl font-extrabold tracking-tight text-white md:text-4xl"
          >
            {title}
          </motion.h2>
          {subtitle ? (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-3 text-sm leading-6 text-white/65 md:text-base"
            >
              {subtitle}
            </motion.p>
          ) : null}
        </motion.div>
        {children ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}

