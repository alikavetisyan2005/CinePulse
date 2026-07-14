import { DollarSign } from "lucide-react";

type PricingInputsProps = {
  standardPrice: number;
  vipPrice: number;
  onStandardPriceChange: (value: number) => void;
  onVipPriceChange: (value: number) => void;
  standardCount: number;
  vipCount: number;
  inputClassName: string;
};

export const PricingInputs = ({
  standardPrice,
  vipPrice,
  onStandardPriceChange,
  onVipPriceChange,
  standardCount,
  vipCount,
  inputClassName,
}: PricingInputsProps) => {
  return (
    <div className="md:col-span-2 grid gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">
          Standard Seat Price
          <span className="text-zinc-600 normal-case font-normal ml-1">
            ({standardCount} seats)
          </span>
        </label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-[#800517] transition-colors duration-200">
            <DollarSign size={16} />
          </div>
          <input
            type="number"
            min={0}
            value={standardPrice}
            onChange={(e) => onStandardPriceChange(Number(e.target.value))}
            className={inputClassName}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-[10px] font-bold text-amber-400/80 uppercase tracking-widest block">
          VIP Seat Price
          <span className="text-zinc-600 normal-case font-normal ml-1">
            ({vipCount} seats)
          </span>
        </label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-amber-500/60 group-focus-within:text-amber-400 transition-colors duration-200">
            <DollarSign size={16} />
          </div>
          <input
            type="number"
            min={0}
            value={vipPrice}
            onChange={(e) => onVipPriceChange(Number(e.target.value))}
            className={inputClassName}
          />
        </div>
      </div>
    </div>
  );
};
