import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  Film,
  Clock3,
  CalendarDays,
  Image,
  Play,
  Globe,
  MapPin,
  Tag,
  ArrowRight,
} from "lucide-react";
import { usePostMovie } from "../hooks/use-post-movies";
import { useNavigate } from "react-router-dom";

export type MovieFormValues = {
  title: string;
  duration: number;
  releaseDate: string;
  posterUrl: string;
  trailerUrl: string;
  language: string;
  country: string;
  genreIds?: string;
};

export const AddMovie = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MovieFormValues>({
    defaultValues: {
      title: "",
      duration: 120,
      releaseDate: "",
      posterUrl: "",
      trailerUrl: "",
      language: "",
      country: "",
      genreIds: "",
    },
  });

  const {mutate} = usePostMovie();
  const navigate = useNavigate()

  const onSubmit = (data: MovieFormValues) => {
    mutate({
        title: data.title,
        duration: Number(data.duration),
        country: data.country,
        language: data.language,
        posterUrl: data.posterUrl,
        trailerUrl: data.trailerUrl,
        releaseDate: data.releaseDate,
    },
    {
        onSuccess: () => {
            navigate("/admin")
        }
    })


  };

  const inputClassName =
    "w-full pl-11 pr-4 py-2.5 bg-[#121620] border border-white/10 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#800517] focus:ring-2 focus:ring-[#800517]/10 focus:shadow-[0_0_15px_rgba(205,92,92,0.15)] transition-all duration-300 text-sm font-medium";

  const renderField = (
    label: string,
    name: keyof MovieFormValues,
    icon: React.ReactNode,
    type: string,
    placeholder: string,
    isRequired: boolean = true
  ) => (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">
        {label}
        {!isRequired && (
        <span className="text-zinc-600 normal-case font-normal ml-1">(optional)</span>
      )}
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-[#800517] transition-colors duration-200">
          {icon}
        </div>
        <input
          type={type}
          {...register(name, isRequired ? { required: `${label} is required` }: {})}
          placeholder={placeholder}
          className={inputClassName}
        />
      </div>
      {errors[name] && (
        <p className="text-red-500 text-xs">
          {errors[name]?.message as string}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-full py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="max-w-5xl mx-auto bg-[#0E121A]/95 border border-white/10 rounded-[32px] shadow-[0_0_50px_rgba(0,0,0,0.35)] p-8 md:p-10"
      >
        <div className="mb-8 space-y-3">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-300">
            <Film size={16} />
            <span className="font-semibold">Admin / Add Movie</span>
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Add new movie
            </h1>
            <p className="text-zinc-400 mt-1 max-w-2xl">
              Add the movie details below. This form uses the same polished
              field styling as the login page for a coherent admin experience.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 md:grid-cols-2"
        >
          {renderField(
            "Title",
            "title",
            <Film size={16} />,
            "text",
            "Enter movie title",
          )}

          {renderField(
            "Duration (minutes)",
            "duration",
            <Clock3 size={16} />,
            "number",
            "120",
          )}

          {renderField(
            "Release Date",
            "releaseDate",
            <CalendarDays size={16} />,
            "date",
            "Select release date",
          )}

          {renderField(
            "Poster URL",
            "posterUrl",
            <Image size={16} />,
            "url",
            "https://example.com/poster.jpg",
          )}

          {renderField(
            "Trailer URL",
            "trailerUrl",
            <Play size={16} />,
            "url",
            "https://youtube.com/watch?v=...",
          )}

          {renderField(
            "Language",
            "language",
            <Globe size={16} />,
            "text",
            "English",
          )}

          {renderField(
            "Country",
            "country",
            <MapPin size={16} />,
            "text",
            "USA",
          )}

          {renderField(
            "Genre IDs",
            "genreIds",
            <Tag size={16} />,
            "text",
            "Comma-separated IDs (e.g. 1,2,3)",
            false
          )}

          <div className="md:col-span-2">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">
                Notes
              </label>
              <textarea
                placeholder="Optional production notes or release comment"
                className="w-full min-h-[120px] resize-none px-4 py-3 bg-[#121620] border border-white/10 rounded-3xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#800517] focus:ring-2 focus:ring-[#800517]/10 focus:shadow-[0_0_15px_rgba(205,92,92,0.15)] transition-all duration-300 text-sm font-medium"
              />
            </div>
          </div>

          <div className="md:col-span-2 flex justify-end">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-zinc-950 font-bold px-6 py-3 shadow-[0_12px_30px_rgba(255,255,255,0.08)] hover:shadow-[0_0_20px_rgba(205,92,92,0.35)] transition-all duration-300"
            >
              Save Movie
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
