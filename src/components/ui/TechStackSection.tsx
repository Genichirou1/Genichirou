import { motion } from "framer-motion";
import AssimetricPhotos from "./AssimetricPhotos";

export default function TechStackSection() {
  const letters = "Tech Stack".split("");

  return (
    <>
      <div className="w-full h-screen bg-black flex flex-col text-center pt-25">
        <h2 id="tech" className="text-amber-50 text-7xl font-bold">
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: -200, opacity: 0, filter: "blur(20px)" }}
              // Animate when the element comes into view
              whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              transition={{
                duration: 0.1,
                delay: i * 0.1, // progressive delay for each letter
                type: "spring",
                stiffness: 20,
              }}
              // Animate only once when the element first comes into view
              viewport={{ once: true }}
            >
              {letter}
            </motion.span>
          ))}
        </h2>
        <p className="text-white font-bold">@genichirou1</p>
        <AssimetricPhotos />
      </div>
    </>
  );
}
