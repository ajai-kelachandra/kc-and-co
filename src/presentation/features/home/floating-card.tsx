"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  title: string;
  text: string;
  className: string;
  rotate: number;
  delay?: number;
  onClick?: () => void;
};

export function FloatingCard({ title, text, className, rotate, delay = 0, onClick }: Props) {
  const reduce = useReducedMotion();
  const isConversationCard = title === "Start a conversation.";

  return (
    <motion.div
      className={`absolute z-10 hidden w-52 rounded-[1.75rem] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.18)] lg:block ${isConversationCard ? "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black" : ""} ${className}`}
      role={isConversationCard ? "button" : undefined}
      tabIndex={isConversationCard ? 0 : undefined}
      onClick={isConversationCard ? onClick : undefined}
      onKeyDown={isConversationCard ? (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick?.();
        }
      } : undefined}
      aria-label={isConversationCard ? "Open contact form" : undefined}
      initial={{ opacity: 0, y: 24, rotate }}
      animate={
        reduce
          ? { opacity: 1, y: 0, rotate }
          : { opacity: 1, y: [0, -14, 0], rotate: [rotate, rotate + 2.5, rotate] }
      }
      transition={
        reduce
          ? { duration: 0 }
          : {
              opacity: { duration: 0.8, delay },
              y: { duration: 6, delay, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 6, delay, repeat: Infinity, ease: "easeInOut" },
            }
      }
      whileHover={reduce ? undefined : { scale: 1.04 }}
    >
      {isConversationCard ? (
        <motion.svg
          viewBox="0 0 24 24"
          className="mb-5 size-5 text-[#5b3fd6]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          animate={reduce ? undefined : { y: [0, -3, 0], scale: [1, 1.08, 1] }}
          transition={reduce ? undefined : { duration: 2, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6a7.5 7.5 0 1 1 17-3.5Z" />
          <circle cx="8" cy="11" r=".75" fill="currentColor" stroke="none" />
          <circle cx="12" cy="11" r=".75" fill="currentColor" stroke="none" />
          <circle cx="16" cy="11" r=".75" fill="currentColor" stroke="none" />
        </motion.svg>
      ) : (
        <motion.svg
          viewBox="0 0 24 24"
          className="mb-5 size-4 text-[#5b3fd6]"
          fill="currentColor"
          aria-hidden
          animate={reduce ? undefined : { rotate: [0, 90, 180], scale: [1, 1.18, 1] }}
          transition={reduce ? undefined : { duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M12 0c.6 6.6 4.8 11.4 12 12-7.2.6-11.4 5.4-12 12-.6-6.6-4.8-11.4-12-12C7.2 11.4 11.4 6.6 12 0Z" />
        </motion.svg>
      )}
      <p className="text-sm font-semibold leading-snug">{title}</p>
      <p className="mt-2 text-xs leading-relaxed text-black/50">{text}</p>
    </motion.div>
  );
}
