import { ArrowRight } from "lucide-react";

type SeatStatus = "AVAILABLE" | "RESERVED" | "SOLD";

interface ScreeningSeat {
  id: number;
  row: number;
  number: number;
  type: string;
  price: number;
  status: SeatStatus;
}

interface Screening {
  id: number;
  startTime: string;
  hall: {
    name: string;
    cinema: { name: string };
  };
  movie: { id: number; title: string };
}

interface TicketSummaryProps {
  movie: { title: string } | null;
  screening: Screening | undefined;
  selectedSeats: ScreeningSeat[];
  selectedSeatIds: number[];
  total: number;
  standardSeats: ScreeningSeat[];
  vipSeats: ScreeningSeat[];
  formattedDate: string;
  formattedTime: string;
  onContinue: () => void;
  rowLabel: (row: number) => string;
}

const formatPrice = (price: number) => `$${price.toFixed(2)}`;

export const TicketSummary = ({
  movie,
  screening,
  selectedSeats,
  selectedSeatIds,
  total,
  standardSeats,
  vipSeats,
  formattedDate,
  formattedTime,
  onContinue,
  rowLabel,
}: TicketSummaryProps) => {
  return (
    <section className="space-y-6 rounded-[32px] border border-white/10 bg-[#111827]/80 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
      <div className="rounded-[28px] border border-white/10 bg-[#09090B] p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
              Now Booking
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              {movie?.title ?? "No movie selected"}
            </h2>
          </div>
          <div className="rounded-3xl bg-white/5 px-4 py-3 text-right text-sm text-zinc-300">
            <p className="font-semibold text-white">{formattedDate}</p>
            <p className="text-zinc-500">{formattedTime}</p>
          </div>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              Hall
            </p>
            <p className="mt-2 text-sm text-white">
              {screening?.hall.name ?? "--"}
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              Cinema
            </p>
            <p className="mt-2 text-sm text-white">
              {screening?.hall.cinema.name ?? "--"}
            </p>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#111827] px-4 py-3">
            <span className="text-sm text-zinc-400">Selected Seats</span>
            <span className="text-sm font-semibold text-white">
              {selectedSeatIds.length}
            </span>
          </div>
          <div className="min-h-[100px] rounded-2xl border border-dashed border-white/10 bg-[#111827] p-4 text-sm text-zinc-400">
            {selectedSeats.length > 0 ? (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  {selectedSeats
                    .sort((a, b) =>
                      a.row === b.row ? a.number - b.number : a.row - b.row,
                    )
                    .map((seat) => (
                      <span
                        key={seat.id}
                        className="rounded-full bg-[#800517]/20 px-3 py-1 text-sm text-[#ffdde0]"
                      >
                        {rowLabel(seat.row)}
                        {seat.number}
                      </span>
                    ))}
                </div>
                <p className="text-sm text-zinc-500">
                  Tap seats to adjust your selection.
                </p>
              </div>
            ) : (
              <p>Select seats to reserve them for your ticket.</p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-[#111827] p-6">
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between text-zinc-400">
            <span>Standard × {standardSeats.length}</span>
            <span>
              {formatPrice(
                standardSeats.reduce((sum, s) => sum + s.price, 0),
              )}
            </span>
          </div>
          <div className="flex items-center justify-between text-zinc-400">
            <span>VIP × {vipSeats.length}</span>
            <span>
              {formatPrice(vipSeats.reduce((sum, s) => sum + s.price, 0))}
            </span>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-zinc-400">
          <span>Total</span>
          <span className="text-lg font-semibold text-white">
            {formatPrice(total)}
          </span>
        </div>
        <button
          type="button"
          onClick={onContinue}
          disabled={!selectedSeatIds.length || !screening}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#800517] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a3162e] disabled:cursor-not-allowed disabled:bg-white/10"
        >
          Continue to Payment
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};
