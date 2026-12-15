"use client";

import { motion, useReducedMotion } from "framer-motion";
import { APPLE_EASE } from "./Reveal";

/** Heading text whose words rise into focus one after another. "\n" starts a new line. */
const TitleReveal = ({ text }: { text: string }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      className="block"
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.07 }}
    >
      {text.split(/(\s+)/).map((part, index) =>
        /^\s*$/.test(part) ? (
          part
        ) : (
          <motion.span
            key={index}
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: "0.6em", filter: "blur(8px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)" },
            }}
            transition={{ duration: 0.8, ease: APPLE_EASE }}
          >
            {part}
          </motion.span>
        ),
      )}
    </motion.span>
  );
};

export default TitleReveal;
