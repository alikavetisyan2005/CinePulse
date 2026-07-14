import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { CheckoutForm } from "./CheckoutForm";
import { OrderSummary } from "./OrderSummary";

type CheckoutSession = {
  totalCents: number;
  selectedSeatIds: number[];
  screeningId: number;
  movieTitle?: string;
};

function readSession(locationState: unknown): CheckoutSession | null {
  const fromNav = locationState as CheckoutSession | null;
  if (fromNav?.screeningId) {
    sessionStorage.setItem("cinepulse-checkout-session", JSON.stringify(fromNav));
    return fromNav;
  }
  const sessionJson = sessionStorage.getItem("cinepulse-checkout-session");
  if (sessionJson) {
    try {
      const parsed = JSON.parse(sessionJson) as CheckoutSession;
      if (parsed?.screeningId) return parsed;
    } catch {
      // ignore
    }
  }
  return null;
}

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [checkoutSession] = useState<CheckoutSession | null>(() =>
    readSession(location.state),
  );

  if (!checkoutSession) {
    return (
      <div className="min-h-screen bg-[#09090B] text-white">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">
            No payment session available
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-white">
            Please select your seats first.
          </h1>
          <button
            type="button"
            onClick={() => navigate("/book-tickets")}
            className="mt-8 rounded-full bg-[#800517] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a3162e]"
          >
            Back to tickets
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-10">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-300 transition hover:text-white"
        >
          <ArrowLeft size={16} /> Back to seat selection
        </button>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <CheckoutForm {...checkoutSession} />
          <OrderSummary
            totalCents={checkoutSession.totalCents}
            selectedSeatIds={checkoutSession.selectedSeatIds}
            movieTitle={checkoutSession.movieTitle}
          />
        </div>
      </div>
    </div>
  );
}
