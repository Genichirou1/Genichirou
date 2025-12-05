import { FaGithub, FaTelegram } from "react-icons/fa"; // npm i react-icons

export default function ContactSection() {
  return (
    <div className="bg-black py-16 flex flex-col items-center text-center gap-6">
      <h2 className="text-amber-50 text-5xl font-bold">Contact Me</h2>
      <p className="text-white text-lg">
        You can reach me via GitHub or Telegram:
      </p>

      <div className="flex gap-8 mt-4">
        {/* GitHub */}
        <a
          href="https://github.com/Genichirou1"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-white hover:text-amber-400 transition"
        >
          <FaGithub size={32} />
          <span className="text-xl">GitHub</span>
        </a>

        {/* Telegram */}
        <a
          href="https://t.me/genichirou"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-white hover:text-amber-400 transition"
        >
          <FaTelegram size={32} />
          <span className="text-xl">Telegram</span>
        </a>
      </div>
    </div>
  );
}
