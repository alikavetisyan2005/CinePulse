import { useMemo } from "react";
import { Ticket } from "lucide-react";

type OrderSummaryProps = {
  totalCents: number;
  selectedSeatIds: number[];
  movieTitle?: string;
};

export const OrderSummary = ({
  totalCents,
  selectedSeatIds,
  movieTitle,
}: OrderSummaryProps) => {
  const formattedTotal = useMemo(
    () => `$${(totalCents / 100).toFixed(2)}`,
    [totalCents],
  );

  return (
    <div className="h-fit rounded-[28px] border border-white/10 bg-[#111827]/60 p-6 sm:p-8 lg:sticky lg:top-8">
      <div className="mb-6 flex items-center gap-2">
        <Ticket size={18} className="text-[#a3162e]" />
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-400">
          Order summary
        </h2>
      </div>

      {movieTitle ? (
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wide text-zinc-500">Movie</p>
          <p className="mt-1 text-lg font-semibold text-white">{movieTitle}</p>
        </div>
      ) : null}

      <div className="mb-6">
        <p className="mb-2 text-xs uppercase tracking-wide text-zinc-500">
          Selected seats ({selectedSeatIds.length})
        </p>
        <div className="flex flex-wrap gap-2">
          {selectedSeatIds.map((seatId) => (
            <span
              key={seatId}
              className="rounded-lg border border-white/10 bg-[#09090B]/80 px-3 py-1.5 text-sm font-medium text-zinc-200"
            >
              Seat {seatId}
            </span>
          ))}
        </div>
      </div>

      <div className="my-6 h-px bg-white/10" />

      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between text-zinc-400">
          <span>Subtotal</span>
          <span>{`$${(totalCents / 100).toFixed(2)}`}</span>
        </div>
        <div className="flex items-center justify-between text-zinc-500">
          <span>Fees</span>
          <span>Included</span>
        </div>
      </div>

      <div className="my-6 h-px bg-white/10" />

      <div className="flex items-center justify-between">
        <span className="text-base font-semibold text-white">Total due</span>
        <span className="text-2xl font-black text-white">{formattedTotal}</span>
      </div>
    </div>
  );
};
