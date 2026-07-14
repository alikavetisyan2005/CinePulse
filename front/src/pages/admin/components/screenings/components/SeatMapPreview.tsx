import { Armchair } from "lucide-react";

type HallSeat = {
  id: number;
  row: number;
  number: number;
  type: string;
};

type SeatMapPreviewProps = {
  hallId: number;
  hallSeats: HallSeat[];
  isLoading: boolean;
  isError: boolean;
  standardPrice: number;
  vipPrice: number;
  standardCount: number;
  vipCount: number;
  seatsByRow: Map<number, HallSeat[]>;
  rowLabels: number[];
};

export const SeatMapPreview = ({
  hallId,
  hallSeats,
  isLoading,
  isError,
  standardPrice,
  vipPrice,
  seatsByRow,
  rowLabels,
}: SeatMapPreviewProps) => {
  const renderSeat = (seat: HallSeat) => {
    const isVip = seat.type === "vip";
    const price = isVip ? vipPrice : standardPrice;
    const label = `${String.fromCharCode(64 + seat.row)}${seat.number}`;

    return (
      <div
        key={seat.id}
        title={`${label} · ${isVip ? "VIP" : "Standard"} · $${price}`}
        className={`flex h-8 w-8 items-center justify-center rounded-t-lg rounded-b-sm transition-colors ${
          isVip
            ? "bg-amber-500/10 text-amber-400"
            : "bg-white/8 text-zinc-400"
        }`}
      >
        <Armchair size={16} strokeWidth={2} />
      </div>
    );
  };

  return (
    <div className="md:col-span-2 rounded-3xl border border-white/10 bg-[#111827]/80 p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            Hall seat map
          </p>
          <h2 className="text-lg font-semibold text-white">
            {`Hall ${hallId} preview`}
          </h2>
        </div>
        <div className="text-sm text-zinc-400">
          {hallSeats.length} seats loaded
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-3xl border border-white/10 bg-[#09090B]/80 p-5 text-sm text-zinc-400">
          Loading hall seats...
        </div>
      ) : isError ? (
        <div className="rounded-3xl border border-white/10 bg-[#09090B]/80 p-5 text-sm text-zinc-400">
          Unable to load seats for this hall. Check the hall id.
        </div>
      ) : hallSeats.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#09090B]/80 p-5 text-sm text-zinc-400">
          No seats found for this hall.
        </div>
      ) : (
        <div className="rounded-[28px] border border-white/10 bg-[#09090B] p-6 sm:p-8">
          {/* Curved screen */}
          <div className="relative mb-8 flex flex-col items-center">
            <svg
              width="100%"
              height="40"
              viewBox="0 0 400 40"
              preserveAspectRatio="none"
              className="max-w-md"
            >
              <path
                d="M 10 34 Q 200 -6 390 34"
                fill="none"
                stroke="url(#screenGradient)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="screenGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#800517" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#800517" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#800517" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
            <span className="mt-1 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-600">
              Screen
            </span>
          </div>

          {/* Rows */}
          <div className="space-y-2.5 overflow-x-auto pb-2">
            {rowLabels.map((row) => {
              const seats = seatsByRow.get(row) ?? [];
              const mid = Math.ceil(seats.length / 2);
              const left = seats.slice(0, mid);
              const right = seats.slice(mid);
              return (
                <div
                  key={row}
                  className="flex items-center justify-center gap-3"
                >
                  <span className="w-4 text-center text-xs font-semibold text-zinc-600">
                    {String.fromCharCode(64 + row)}
                  </span>
                  <div className="flex gap-2">
                    {left.map((seat) => renderSeat(seat))}
                  </div>
                  <div className="w-6" />
                  <div className="flex gap-2">
                    {right.map((seat) => renderSeat(seat))}
                  </div>
                  <span className="w-4 text-center text-xs font-semibold text-zinc-600">
                    {String.fromCharCode(64 + row)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-white/10 pt-6 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-t-lg bg-white/8">
                <Armchair size={13} className="text-zinc-400" />
              </span>
              Standard · ${standardPrice}
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-t-lg bg-amber-500/10">
                <Armchair size={13} className="text-amber-400" />
              </span>
              VIP · ${vipPrice}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
