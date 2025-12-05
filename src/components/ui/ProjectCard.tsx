interface ProjectCardProps {
  name: string;
  description: string;
  image: string;
  tags?: string[];
}

export default function ProjectCard({
  name,
  description,
  image,
  tags = [],
}: ProjectCardProps) {
  return (
    <div className="w-full flex justify-center">
      <div
        className="relative bg-black border border-gray-700 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300"
        style={{
          boxShadow: "inset 0 -10px 20px -5px rgba(100, 22, 245, 0.6)",
          width: "1000px",
          height: "600px",
        }}
      >
        {/* Project image */}
        <div className="w-full h-[60%]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover rounded-t-xl"
          />
        </div>

        {/* Project info */}
        <div className="p-6 h-[40%] flex flex-col justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">{name}</h2>
            <p className="text-white mt-4 text-lg md:text-xl">{description}</p>
          </div>

          {/* Tags */}
          <div className="mt-4 flex gap-3 flex-wrap">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-base md:text-lg bg-white backdrop-blur-sm px-3 py-1 rounded-full border border-gray-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}