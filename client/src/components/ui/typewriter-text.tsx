import { motion } from "framer-motion";

interface TypewriterTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export function TypewriterText({ text, className = "", delay = 0 }: TypewriterTextProps) {
  return (
    <motion.div
      className={`typewriter ${className}`}
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{
        duration: 4,
        delay,
        ease: "linear",
      }}
    >
      {text}
    </motion.div>
  );
}
