import { useQuery } from "@tanstack/react-query";
import {
  CalendarDays,
  MapPin,
  Ticket as TicketIcon,
  Armchair,
} from "lucide-react";
import { Navbar } from "../home/components/Navbar";
import { api } from "../../lib/api";
import { Footer } from "../home/components/Footer";

type Ticket = {
  id: number;
  price: number;
  createdAt: string;
  seat: { row: number; number: number; type: string };
  screening: {
    startTime: string;
    movie: { title: string; posterUrl: string };
    hall: { name: string; cinema: { name: string; address: string } };
  };
};

const getMyTickets = async () => (await api.get<Ticket[]>("/tickets/my")).data;
const seatLabel = (seat: Ticket["seat"]) =>
  `${String.fromCharCode(64 + seat.row)}${seat.number}`;

export const MyTickets = () => {
  const {
    data: tickets = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["my-tickets"],
    queryFn: getMyTickets,
  });

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <Navbar />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(128,5,23,0.25),_transparent_45%)]" />
        <div className="relative mx-auto max-w-6xl space-y-5 px-6 py-16 lg:px-10 lg:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#800517]/30 bg-[#800517]/10 px-4 py-1.5 text-sm font-medium text-[#ffdde0]">
            <TicketIcon size={14} />
            Your bookings
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              My Tickets
            </h1>
            <p className="max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
              Your confirmed cinema bookings, all in one place.
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 pb-16 lg:px-10">
        {isLoading ? (
          <p className="text-zinc-400">Loading your tickets…</p>
        ) : null}
        {isError ? (
          <p className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-rose-300">
            Could not load your tickets. Please sign in again and retry.
          </p>
        ) : null}
        {!isLoading && !isError && tickets.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-16 text-center">
            <TicketIcon className="mx-auto text-zinc-500" size={36} />
            <h2 className="mt-4 text-xl font-semibold">No tickets yet</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Tickets appear here after your payment is confirmed.
            </p>
          </div>
        ) : null}

        <div className="grid gap-5 md:grid-cols-2">
          {tickets.map((ticket) => {
            const start = new Date(ticket.screening.startTime);
            return (
              <article
                key={ticket.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111827] shadow-[0_20px_50px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex gap-4 p-5">
                  <img
                    src={ticket.screening.movie.posterUrl}
                    alt=""
                    className="h-32 w-24 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                      Confirmed
                    </p>
                    <h2 className="mt-1 truncate text-xl font-bold">
                      {ticket.screening.movie.title}
                    </h2>
                    <div className="mt-4 space-y-2 text-sm text-zinc-400">
                      <p className="flex items-center gap-2">
                        <CalendarDays size={15} />{" "}
                        {start.toLocaleDateString(undefined, {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        ·{" "}
                        {start.toLocaleTimeString([], {
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin size={15} /> {ticket.screening.hall.cinema.name}{" "}
                        · {ticket.screening.hall.name}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Ticket stub notches cut into the perforation line */}
                <div className="relative">
                  <div className="absolute left-0 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#09090B]" />
                  <div className="absolute right-0 top-1/2 h-7 w-7 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#09090B]" />
                  <div className="flex items-center justify-between border-t-2 border-dashed border-white/20 bg-black/15 px-5 py-4">
                    <span className="flex items-center gap-2 text-sm text-zinc-300">
                      <Armchair size={16} className="text-[#ffdde0]" /> Seat{" "}
                      {seatLabel(ticket.seat)} · {ticket.seat.type}
                    </span>
                    <span className="font-semibold text-white">
                      ${ticket.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <Footer/>
    </div>
  );
};
