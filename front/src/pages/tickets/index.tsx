import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Ticket, X } from "lucide-react";
import { useMovieStore } from "../../store/store";
import { useGetScreeningsHook } from "../admin/components/screenings/hooks/use-get-screenings-hook";
import { useGetScreeningSeatsHook } from "./hooks/use-get-screening-seats-hook";
import { TicketSummary } from "./components/TicketSummary";
import { SeatMap } from "./components/SeatMap";
import { SeatButton } from "./components/SeatButton";

type SeatStatus = "AVAILABLE" | "RESERVED" | "SOLD";

type ScreeningSeat = {
  id: number;
  row: number;
  number: number;
  type: string;
  price: number;
  status: SeatStatus;
};

const rowLabel = (row: number) => String.fromCharCode(64 + row);

export const Tickets = () => {
  const navigate = useNavigate();
  const movie = useMovieStore((state) => state.selectedMovie);
  const setSelectedMovie = useMovieStore((state) => state.setSelectedMovie);
  const [selectedSeatIds, setSelectedSeatIds] = useState<number[]>([]);

  const { data: screenings = [] } = useGetScreeningsHook();
  const screening = screenings.find((s) => s.movie.id === movie?.id);

  const screeningSeatsQuery = useGetScreeningSeatsHook(screening?.id ?? null);
  const seats: ScreeningSeat[] = screeningSeatsQuery.data?.seats ?? [];

  const handleContinueToPayment = () => {
    if (!screening) return;
    if (selectedSeatIds.length === 0) return;

    const checkoutSession = {
      totalCents: total * 100,
      selectedSeatIds,
      screeningId: screening.id,
      movieTitle: movie?.title,
    };

    sessionStorage.setItem(
      "cinepulse-checkout-session",
      JSON.stringify(checkoutSession),
    );
    navigate("/checkout", { state: checkoutSession });
  };

  useEffect(() => {
    if (movie) {
      setSelectedMovie(movie);
    }
  }, [movie, setSelectedMovie]);

  const seatsByRow = useMemo(() => {
    const map = new Map<number, ScreeningSeat[]>();
    for (const seat of seats) {
      if (!map.has(seat.row)) map.set(seat.row, []);
      map.get(seat.row)!.push(seat);
    }
    for (const rowSeats of map.values()) {
      rowSeats.sort((a, b) => a.number - b.number);
    }
    return map;
  }, [seats]);

  const rows = useMemo(
    () => Array.from(seatsByRow.keys()).sort((a, b) => a - b),
    [seatsByRow],
  );

  const selectedSeats = seats.filter((s) => selectedSeatIds.includes(s.id));

  const toggleSeat = (seat: ScreeningSeat) => {
    if (seat.status !== "AVAILABLE") return;
    setSelectedSeatIds((current) =>
      current.includes(seat.id)
        ? current.filter((id) => id !== seat.id)
        : [...current, seat.id],
    );
  };

  const total = useMemo(
    () => selectedSeats.reduce((sum, seat) => sum + seat.price, 0),
    [selectedSeats],
  );

  const standardSeats = selectedSeats.filter((s) => s.type === "standard");
  const vipSeats = selectedSeats.filter((s) => s.type === "vip");

  const formattedDate = screening?.startTime
    ? new Date(screening.startTime).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
      })
    : "TBD";

  const formattedTime = screening?.startTime
    ? new Date(screening.startTime).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    : "";

  const renderSeat = (seat: ScreeningSeat) => {
    const seatLabel = `${rowLabel(seat.row)}${seat.number}`;
    const reserved = seat.status !== "AVAILABLE";
    const selected = selectedSeatIds.includes(seat.id);
    const isVip = seat.type === "vip";

    return (
      <SeatButton
        key={seat.id}
        seat={seat}
        seatLabel={seatLabel}
        reserved={reserved}
        selected={selected}
        isVip={isVip}
        onClick={() => toggleSeat(seat)}
      />
    );
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#800517]/30 bg-[#800517]/10 px-4 py-1.5 text-sm font-medium uppercase tracking-[0.2em] text-[#ffdde0]">
              <Ticket size={16} />
              Seat Selection
            </p>
            <h1 className="text-4xl font-black text-white sm:text-5xl">
              Pick your seats
            </h1>
            <p className="max-w-2xl text-base leading-7 text-zinc-400">
              Choose the best available spots for the show and review your
              booking before checkout.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <X size={16} />
            {movie ? "Back to selection" : "Back"}
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <TicketSummary
            movie={movie}
            screening={screening}
            selectedSeats={selectedSeats}
            selectedSeatIds={selectedSeatIds}
            total={total}
            standardSeats={standardSeats}
            vipSeats={vipSeats}
            formattedDate={formattedDate}
            formattedTime={formattedTime}
            onContinue={handleContinueToPayment}
            rowLabel={rowLabel}
          />
          <SeatMap
            seatsByRow={seatsByRow}
            rows={rows}
            isLoading={screeningSeatsQuery.isLoading}
            renderSeat={renderSeat}
            rowLabel={rowLabel}
          />
        </div>
      </div>
    </div>
  );
};
