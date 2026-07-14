import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import oppenheimer from "../../../assets/oppenheimer.jpg";
import inception from "../../../assets/inception.jpg";
import truman from "../../../assets/truman.jpg";
import basterds from "../../../assets/basterds.jpg";
import { HeroContent } from "./HeroContent";
import { FloatingPoster } from "./FloatingPoster";
import { HeroNavigation } from "./HeroNavigation";

const featuredMovies = [
  {
    id: 1,
    title: "Oppenheimer",
    tagline: "The world forever changes.",
    description:
      "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II — a stunning cinematic masterpiece from Christopher Nolan.",
    genres: ["Biography", "Drama", "History"],
    rating: 8.9,
    duration: "3h 00m",
    year: 2023,
    poster: oppenheimer,
    accentColor: "#c2410c",
  },
  {
    id: 2,
    title: "Inception",
    tagline: "Your mind is the scene of the crime.",
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.",
    genres: ["Action", "Sci-Fi", "Thriller"],
    rating: 8.8,
    duration: "2h 28m",
    year: 2010,
    poster: inception,
    accentColor: "#1d4ed8",
  },
  {
    id: 3,
    title: "The Truman Show",
    tagline: "How's it going to end?",
    description:
      "An insurance salesman discovers his whole life is actually a reality TV show. A profound meditation on authenticity, surveillance, and the human need for truth.",
    genres: ["Comedy", "Drama", "Sci-Fi"],
    rating: 8.2,
    duration: "1h 43m",
    year: 1998,
    poster: truman,
    accentColor: "#0369a1",
  },
  {
    id: 4,
    title: "Inglourious Basterds",
    tagline: "Once upon a time in Nazi-occupied France.",
    description:
      "In Nazi-occupied France during World War II, a group of Jewish-American soldiers known as 'The Basterds' hatch a daring plan to assassinate Nazi leaders.",
    genres: ["Drama", "War", "Thriller"],
    rating: 8.4,
    duration: "2h 33m",
    year: 2009,
    poster: basterds,
    accentColor: "#854d0e",
  },
];

export const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const movie = featuredMovies[current];

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => goTo((current - 1 + featuredMovies.length) % featuredMovies.length);
  const next = () => goTo((current + 1) % featuredMovies.length);

  useEffect(() => {
    const t = setTimeout(next, 6000);
    return () => clearTimeout(t);
  }, [current]);

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  return (
    <section className="relative w-full min-h-[92vh] flex items-center overflow-hidden">
      <AnimatePresence mode="sync" custom={direction}>
        <motion.div
          key={movie.id + "-bg"}
          custom={direction}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${movie.poster})` }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/85 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/40" />
      <motion.div
        key={movie.id + "-glow"}
        animate={{ opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background: `linear-gradient(to top, ${movie.accentColor}22, transparent)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] w-full px-6 lg:px-10 flex items-center justify-between gap-12">
        <HeroContent movie={movie} direction={direction} variants={variants} />
        <FloatingPoster movie={movie} />
      </div>

      <HeroNavigation
        current={current}
        total={featuredMovies.length}
        onPrev={prev}
        onNext={next}
        onGoTo={goTo}
      />
    </section>
  );
};
