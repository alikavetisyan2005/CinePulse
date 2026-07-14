import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Lock, ShieldCheck } from "lucide-react";
import { api } from "../../lib/api";

export type CheckoutSession = {
  totalCents: number;
  selectedSeatIds: number[];
  screeningId: number;
  movieTitle?: string;
};

export const CheckoutForm = ({
  totalCents,
  selectedSeatIds,
  screeningId,
  movieTitle,
}: CheckoutSession) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const formattedTotal = useMemo(
    () => `$${(totalCents / 100).toFixed(2)}`,
    [totalCents],
  );

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length > 2) {
      return digits.slice(0, 2) + " / " + digits.slice(2);
    }
    return digits;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!cardNumber || !cardExpiry || !cardCvc) {
      setError("Please fill in all card details.");
      return;
    }

    setIsProcessing(true);
    setError(null);
    setMessage(null);

    try {
      await api.post("/payments/direct", {
        screeningId,
        seatIds: selectedSeatIds,
      });

      await queryClient.invalidateQueries({ queryKey: ["my-tickets"] });
      setMessage("Payment completed successfully. Redirecting...");
      window.setTimeout(() => {
        sessionStorage.removeItem("cinepulse-checkout-session");
        navigate("/");
      }, 1500);
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        const response = (err as { response?: { data?: { message?: string | string[] } } }).response;
        const msg = response?.data?.message;
        setError(Array.isArray(msg) ? msg.join(", ") : msg ?? "Payment failed. Please try again.");
      } else {
        setError("Payment failed. Please try again.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-[#111827]/90 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.5)] sm:p-8">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            Complete Your Payment
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {movieTitle
              ? `Pay for ${movieTitle} now and reserve your seats.`
              : "Review payment details and finish checkout."}
          </p>
        </div>
        <div className="hidden shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 sm:flex">
          <Lock size={12} />
          Secure
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Contact
          </h2>
          <div className="rounded-2xl border border-white/10 bg-[#09090B]/80 p-5">
            <label
              htmlFor="checkout-email"
              className="mb-1.5 block text-sm text-zinc-400"
            >
              Email
            </label>
            <input
              id="checkout-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[#a3162e] focus:ring-1 focus:ring-[#a3162e]"
            />
            <p className="mt-2 text-xs text-zinc-500">
              We'll send your receipt and tickets here.
            </p>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Card details
          </h2>
          <div className="rounded-2xl border border-white/10 bg-[#09090B]/80 p-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm text-zinc-400">
                Card number
              </label>
              <input
                type="text"
                required
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder="4242 4242 4242 4242"
                autoComplete="cc-number"
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[#a3162e] focus:ring-1 focus:ring-[#a3162e]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm text-zinc-400">
                  Expiry
                </label>
                <input
                  type="text"
                  required
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                  placeholder="MM / YY"
                  autoComplete="cc-exp"
                  className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[#a3162e] focus:ring-1 focus:ring-[#a3162e]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-zinc-400">
                  CVC
                </label>
                <input
                  type="text"
                  required
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  placeholder="123"
                  autoComplete="cc-csc"
                  className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-[#a3162e] focus:ring-1 focus:ring-[#a3162e]"
                />
              </div>
            </div>
            <p className="text-xs text-zinc-500">
              Test card: <span className="font-mono text-zinc-400">4242 4242 4242 4242</span> · any future date · any CVC
            </p>
          </div>
        </section>

        {error ? (
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-sm text-rose-300">
            {error}
          </div>
        ) : null}
        {message ? (
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-300">
            {message}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isProcessing}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#800517] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#a3162e] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-zinc-500"
        >
          {isProcessing ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Processing payment...
            </>
          ) : (
            <>
              <Lock size={14} />
              Pay {formattedTotal}
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-zinc-500">
          <ShieldCheck size={13} className="text-zinc-500" />
          Payments are encrypted and processed securely.
        </p>
      </form>
    </div>
  );
};
