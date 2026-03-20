import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ee8d0b]/60 disabled:opacity-60 disabled:pointer-events-none",
        size === "sm" ? "h-9 text-sm" : "h-11 text-sm",
        variant === "primary" &&
          "bg-[#ee8d0b] text-black hover:bg-[#ff9a1f]",
        variant === "secondary" &&
          "bg-white/10 text-white hover:bg-white/15 ring-1 ring-inset ring-white/10",
        variant === "ghost" && "bg-transparent text-white hover:bg-white/10",
        className,
      )}
      {...props}
    />
  );
}

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "rounded-3xl bg-white/5 ring-1 ring-inset ring-white/10 shadow-[0_18px_60px_-40px_rgba(0,0,0,0.8)]",
        className,
      )}
      {...props}
    />
  );
}

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-[#ee8d0b]/15 px-3 py-1 text-xs font-semibold text-[#ee8d0b] ring-1 ring-inset ring-[#ee8d0b]/25",
        className,
      )}
      {...props}
    />
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-2xl bg-black/25 px-4 text-sm text-white placeholder:text-white/40 ring-1 ring-inset ring-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ee8d0b]/60",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full resize-y rounded-2xl bg-black/25 px-4 py-3 text-sm text-white placeholder:text-white/40 ring-1 ring-inset ring-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ee8d0b]/60",
        className,
      )}
      {...props}
    />
  );
}

