import { ArrowRight, Calendar, Film, MapPin, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { usePostScreeningHook } from "../hooks/use-post-screenings-hook";
import { useGetHallSeatsHook } from "../hooks/use-get-hall-seats-hook";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SeatMapPreview } from "./SeatMapPreview";
import { PricingInputs } from "./PricingInputs";

export type SeatPriceInput = {
  seatId: number;
  price: number;
};

export type ScreeningFormValues = {
  movieId: number;
  hallId: number;
  startTime: string;
  endTime: string;
  seatPrices: SeatPriceInput[];
};

const DEFAULT_STANDARD_PRICE = 12;
const DEFAULT_VIP_PRICE = 18;

export const AddScreening = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<ScreeningFormValues>({
    defaultValues: {
      movieId: 0,
      hallId: 0,
      startTime: "",
      endTime: "",
      seatPrices: [],
    },
  });

  const hallIdField = watch("hallId");
  const hallId = Number(hallIdField) || 0;
  const {
    data: hallSeats = [],
    isLoading,
    isError,
  } = useGetHallSeatsHook(hallId > 0 ? hallId : null);

  const [standardPrice, setStandardPrice] = useState(DEFAULT_STANDARD_PRICE);
  const [vipPrice, setVipPrice] = useState(DEFAULT_VIP_PRICE);

  useEffect(() => {
    if (!hallSeats.length) {
      setValue("seatPrices", []);
      return;
    }

    const newSeatPrices: SeatPriceInput[] = hallSeats.map((seat) => ({
      seatId: seat.id,
      price: seat.type === "vip" ? vipPrice : standardPrice,
    }));

    setValue("seatPrices", newSeatPrices);
  }, [hallSeats, standardPrice, vipPrice, setValue]);

  const seatsByRow = useMemo(() => {
    const rows = new Map<number, typeof hallSeats>();
    hallSeats.forEach((seat) => {
      const existing = rows.get(seat.row) ?? [];
      existing.push(seat);
      rows.set(seat.row, existing);
    });
    rows.forEach((seats) => seats.sort((a, b) => a.number - b.number));
    return rows;
  }, [hallSeats]);

  const rowLabels = useMemo(
    () => Array.from(seatsByRow.keys()).sort((a, b) => a - b),
    [seatsByRow],
  );

  const standardCount = hallSeats.filter((s) => s.type !== "vip").length;
  const vipCount = hallSeats.filter((s) => s.type === "vip").length;

  const { mutate } = usePostScreeningHook();
  const navigate = useNavigate();
  const onSubmit = (data: ScreeningFormValues) => {
    mutate(
      {
        movieId: data.movieId,
        hallId: data.hallId,
        startTime: data.startTime,
        endTime: data.endTime,
        seatPrices: data.seatPrices,
      },
      { onSuccess: () => navigate("/admin") },
    );
  };

  const inputClassName =
    "w-full pl-11 pr-4 py-2.5 bg-[#121620] border border-white/10 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-[#800517] focus:ring-2 focus:ring-[#800517]/10 focus:shadow-[0_0_15px_rgba(205,92,92,0.15)] transition-all duration-300 text-sm font-medium";

  const renderField = (
    label: string,
    name: keyof ScreeningFormValues,
    icon: React.ReactNode,
    type: string,
    placeholder: string,
    isRequired: boolean = true,
  ) => (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">
        {label}
        {!isRequired && (
          <span className="text-zinc-600 normal-case font-normal ml-1">
            (optional)
          </span>
        )}
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-[#800517] transition-colors duration-200">
          {icon}
        </div>
        <input
          type={type}
          {...register(name, {
            required: isRequired ? `${label} is required` : false,
            ...(type === "number" && { valueAsNumber: true }),
          })}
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
            <span className="font-semibold">Admin / Add Screening</span>
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Plan new Screening
            </h1>
            <p className="text-zinc-400 mt-1 max-w-2xl">
              Add the screening details below.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 md:grid-cols-2"
        >
          {renderField("Movie Id", "movieId", <User size={16} />, "number", "Movie Id")}
          {renderField("HallId", "hallId", <MapPin size={16} />, "number", "Hall Id")}
          {renderField("Start Time", "startTime", <Calendar size={16} />, "datetime-local", "20:00")}
          {renderField("End Time", "endTime", <Calendar size={16} />, "datetime-local", "23:00")}

          {hallSeats.length > 0 && (
            <PricingInputs
              standardPrice={standardPrice}
              vipPrice={vipPrice}
              onStandardPriceChange={setStandardPrice}
              onVipPriceChange={setVipPrice}
              standardCount={standardCount}
              vipCount={vipCount}
              inputClassName={inputClassName}
            />
          )}

          {hallId > 0 && (
            <SeatMapPreview
              hallId={hallId}
              hallSeats={hallSeats}
              isLoading={isLoading}
              isError={isError}
              standardPrice={standardPrice}
              vipPrice={vipPrice}
              standardCount={standardCount}
              vipCount={vipCount}
              seatsByRow={seatsByRow}
              rowLabels={rowLabels}
            />
          )}

          <div className="md:col-span-2 flex justify-end">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-zinc-950 font-bold px-6 py-3 shadow-[0_12px_30px_rgba(255,255,255,0.08)] hover:shadow-[0_0_20px_rgba(205,92,92,0.35)] transition-all duration-300"
            >
              Save Screening
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
