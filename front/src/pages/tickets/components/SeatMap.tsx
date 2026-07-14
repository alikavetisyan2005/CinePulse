import { Armchair } from "lucide-react";

type SeatStatus = "AVAILABLE" | "RESERVED" | "SOLD";

interface ScreeningSeat {
  id: number;
  row: number;
  number: number;
  type: string;
  price: number;
  status: SeatStatus;
}

interface SeatMapProps {
  seatsByRow: Map<number, ScreeningSeat[]>;
  rows: number[];
  isLoading: boolean;
  renderSeat: (seat: ScreeningSeat) => React.ReactNode;
  rowLabel: (row: number) => string;
}

export const SeatMap = ({ seatsByRow, rows, isLoading, renderSeat, rowLabel }: SeatMapProps) => {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#111827]/80 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
      <div className="rounded-[28px] border border-white/10 bg-[#09090B] p-6 sm:p-8">
        {/* Curved screen */}
        <div className="relative mb-10 flex flex-col items-center">
          <svg
            width="100%"
            height="48"
            viewBox="0 0 400 48"
            preserveAspectRatio="none"
            className="max-w-md"
          >
            <path
              d="M 10 40 Q 200 -10 390 40"
              fill="none"
              stroke="url(#screenGradient)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="screenGradient"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#800517" stopOpacity="0.2" />
                <stop
                  offset="50%"
                  stopColor="#800517"
                  stopOpacity="0.9"
                />
                <stop
                  offset="100%"
                  stopColor="#800517"
                  stopOpacity="0.2"
                />
              </linearGradient>
            </defs>
          </svg>
          <span className="mt-1 text-xs font-semibold uppercase tracking-[0.35em] text-zinc-600">
            Screen
          </span>
        </div>

        {/* Rows — built from actual seat data */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16 text-sm text-zinc-500">
            Loading seat map...
          </div>
        ) : rows.length === 0 ? (
          <div className="flex items-center justify-center py-16 text-sm text-zinc-500">
            No seat map available for this screening.
          </div>
        ) : (
          <div className="space-y-2.5 overflow-x-auto pb-2">
            {rows.map((row) => {
              const rowSeats = seatsByRow.get(row) ?? [];
              const mid = Math.ceil(rowSeats.length / 2);
              const left = rowSeats.slice(0, mid);
              const right = rowSeats.slice(mid);
              return (
                <div
                  key={row}
                  className="flex items-center justify-center gap-3"
                >
                  <span className="w-4 text-center text-xs font-semibold text-zinc-600">
                    {rowLabel(row)}
                  </span>
                  <div className="flex gap-2">
                    {left.map((seat) => renderSeat(seat))}
                  </div>
                  <div className="w-6" /> {/* center aisle */}
                  <div className="flex gap-2">
                    {right.map((seat) => renderSeat(seat))}
                  </div>
                  <span className="w-4 text-center text-xs font-semibold text-zinc-600">
                    {rowLabel(row)}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Legend */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-white/10 pt-6 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-t-lg bg-white/8">
              <Armchair size={13} className="text-zinc-400" />
            </span>
            Standard
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-t-lg bg-amber-500/10">
              <Armchair size={13} className="text-amber-400" />
            </span>
            VIP
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-t-lg bg-[#800517]">
              <Armchair size={13} className="text-white" />
            </span>
            Selected
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-t-lg bg-zinc-800">
              <Armchair size={13} className="text-zinc-600" />
            </span>
            Reserved / Sold
          </div>
        </div>
      </div>
    </section>
  );
};
