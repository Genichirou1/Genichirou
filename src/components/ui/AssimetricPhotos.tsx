import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Component for a single row of photos that scrolls continuously
const PhotoRow = ({
  images,
  direction = "left",
  speed = 50, // pixels per second
}: {
  images: string[];
  direction?: "left" | "right";
  speed?: number;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [positions, setPositions] = useState<number[]>([]);

  // Initialize positions of each image
  useEffect(() => {
    if (containerRef.current) {
      const width = containerRef.current.offsetWidth;
      setContainerWidth(width);

      // Position each image horizontally with spacing
      const initialPositions = images.map((_, i) => i * 272); // image width + margin: 256 + 16
      setPositions(initialPositions);
    }
  }, [images]);

  // Continuous animation
  useEffect(() => {
    const interval = setInterval(() => {
      setPositions((prev) =>
        prev.map((pos) => {
          let newPos = direction === "left" ? pos - speed : pos + speed;

          // Wrap images around when they move out of bounds
          if (direction === "left" && newPos < -256) newPos = containerWidth;
          if (direction === "right" && newPos > containerWidth) newPos = -256;

          return newPos;
        })
      );
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [containerWidth, direction, speed]);

  return (
    <div ref={containerRef} className="relative w-full h-70 overflow-hidden">
      {images.map((src, i) => (
        <motion.img
          key={i}
          src={src}
          alt={`Gallery image ${i + 1}`}
          initial={{ y: 50, opacity: 0, filter: "blur(8px)" }}
          whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          className="w-60 h-full object-cover rounded-lg shadow-md absolute top-0"
          style={{ left: positions[i] }}
          transition={{
            delay: i * 0.1,
            duration: 0.6,
            type: "spring",
          }}
          viewport={{ once: false, amount: 0.2 }}
        />
      ))}
    </div>
  );
};

// Main gallery component with two asymmetric scrolling rows
export default function AsymmetricPhotosGallery() {
  const imagesRow1 = [
    "git.png",
    "postgresql.png",
    "MSSQL1.png",
    "winUI.png",
    "wpf.png",
    "aspnet1.png",
    "netcore.png",
    "csharp.png",
  ];

  const imagesRow2 = [
    "docker.png",
    "vuejs.png",
    "laravel1.png",
    "php.png",
    "TS1.png",
    "JS.png",
    "CSS.png",
    "HTML.png",
  ];

  return (
    <div className="py-12 overflow-hidden">
      <div className="mb-8">
        <PhotoRow images={imagesRow1} direction="right" speed={0.4} />
      </div>
      <div>
        <PhotoRow images={imagesRow2} direction="left" speed={0.4} />
      </div>
    </div>
  );
}
