"use client";
import { motion } from "framer-motion";

export default function Banner() {
  const letters = "Genichirou".split("");

  return (
    <div className="flex-1 relative h-full overflow-hidden flex flex-col justify-center items-center">
      {/* Dark gradient overlay for the image */}
      <div className="absolute bottom-0 left-0 w-full h-70 bg-gradient-to-t from-black/100 to-transparent pointer-events-none z-2" />

      {/* Text animation */}
      <h1 className="flex text-[20rem] h-[60%] font-bold text-white text-shadow-black relative">
        {letters.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ y: -200, opacity: 0, filter: "blur(20px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: 0.5,
              delay: i * 0.2, // progressive delay for each letter
              type: "spring",
              stiffness: 10,
            }}
          >
            {letter}
          </motion.span>
        ))}
      </h1>

      <div className="h-full text-amber-50 w-full flex justify-between px-45">
        <motion.div
          initial={{ y: -200, opacity: 0, filter: "blur(20px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: 0.5,
            delay: 0.2, // slight delay for description
            type: "spring",
            stiffness: 25,
          }}
          className="w-100 text-lg h-fit rounded-4xl backdrop-blur-md p-4"
        >
          <span className="font-bold">Genichirou</span> is a Developer
          with one year of commercial experience, focused on building efficient
          desktop and web applications, improving UX/UI, and automating
          real-world processes.
        </motion.div>
      </div>
    </div>
  );
}
