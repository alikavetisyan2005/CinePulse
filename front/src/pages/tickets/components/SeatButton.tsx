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

interface SeatButtonProps {
  seat: ScreeningSeat;
  seatLabel: string;
  reserved: boolean;
  selected: boolean;
  isVip: boolean;
  onClick: () => void;
}

const formatPrice = (price: number) => `$${price.toFixed(2)}`;

export const SeatButton = ({ seat, seatLabel, reserved, selected, isVip, onClick }: SeatButtonProps) => {
  return (
    <button
      key={seat.id}
      type="button"
      onClick={onClick}
      disabled={reserved}
      title={
        reserved
          ? seat.status === "SOLD"
            ? "Sold"
            : "Reserved"
          : `${seatLabel} · ${isVip ? "VIP" : "Standard"} · ${formatPrice(seat.price)}`
      }
      className={`group relative flex h-8 w-8 items-center justify-center rounded-t-lg rounded-b-sm transition-all duration-150 ${
        reserved
          ? "cursor-not-allowed bg-zinc-800 text-zinc-600"
          : selected
            ? "scale-105 bg-[#800517] text-white shadow-[0_0_0_2px_rgba(128,5,23,0.4),0_4px_12px_rgba(128,5,23,0.5)]"
            : isVip
              ? "bg-amber-500/10 text-amber-400 hover:scale-105 hover:bg-amber-500/25"
              : "bg-white/8 text-zinc-400 hover:scale-105 hover:bg-white/20 hover:text-white"
      }`}
    >
      <Armchair size={16} strokeWidth={2} />
    </button>
  );
};
