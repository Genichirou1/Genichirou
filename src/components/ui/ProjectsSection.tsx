import { motion } from "framer-motion";
import ProjectCard from "../ui/ProjectCard";

export default function ProjectsSection() {
  const titleLetters = "Projects".split("");

  return (
    <div className="bg-black gap-5 justify-center py-10">
      {/* Section title with animated letters */}
      <h2 id="projects" className="text-amber-50 text-7xl font-bold text-center">
        {titleLetters.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ y: -200, opacity: 0, filter: "blur(20px)" }}
            whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: 0.1,
              delay: i * 0.1,
              type: "spring",
              stiffness: 20,
            }}
            viewport={{ once: false }}
          >
            {letter}
          </motion.span>
        ))}
      </h2>

      {/* Project cards in a vertical column */}
      <div className="flex flex-col gap-12 items-center py-20">
        <ProjectCard
          name="Registiq"
          description="A desktop application to manage registrations efficiently and reliably."
          image="/registiq.png"
          tags={["C#", "WPF", "WinUI", "PostgreSQL"]}
        />
        <ProjectCard
          name="UniLoad"
          description="A user-friendly tool for downloading videos and playlists with preview support."
          image="/uniload.png"
          tags={["C#", ".NET Core", "yt-dlp", "WPF"]}
        />
      </div>
    </div>
  );
}