import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  Film,
  Image,
  MapPin,
  ArrowRight,
  Phone,
  User,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { usePostCinemaHook } from "../hooks/use-post-cinema";

export type CinemaFormValues = {
  name: string;
  address: string;
  logoUrl: string;
  phone: string;
};

export const AddCinema = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CinemaFormValues>({
    defaultValues: {
      name: "",
      address: "",
      logoUrl: "",
      phone: ""
    },
  });

  const {mutate} = usePostCinemaHook();
  const navigate = useNavigate()

  const onSubmit = (data: CinemaFormValues) => {
    mutate({
        name: data.name,
        address: data.address,
        logoUrl: data.logoUrl,
        phone: data.phone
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
    name: keyof CinemaFormValues,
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
            <span className="font-semibold">Admin / Add Cinema</span>
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Add new Cinema
            </h1>
            <p className="text-zinc-400 mt-1 max-w-2xl">
              Add the cinema details below.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 md:grid-cols-2"
        >
          {renderField(
            "Name",
            "name",
            <User size={16} />,
            "text",
            "Cinema Star",
          )}

          {renderField(
            "Address",
            "address",
            <MapPin size={16} />,
            "text",
            "Vardanants 28/2",
          )}

          {renderField(
            "Logo Url",
            "logoUrl",
            <Image size={16} />,
            "text",
            "https://example.com/logo.jpg",
          )}

          {renderField(
            "Phone",
            "phone",
            <Phone size={16} />,
            "phone",
            "+374-77-77-77",
          )}

          <div className="md:col-span-2 flex justify-end">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-zinc-950 font-bold px-6 py-3 shadow-[0_12px_30px_rgba(255,255,255,0.08)] hover:shadow-[0_0_20px_rgba(205,92,92,0.35)] transition-all duration-300"
            >
              Save Cinema
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
