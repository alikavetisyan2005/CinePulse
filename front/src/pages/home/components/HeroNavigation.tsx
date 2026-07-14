import { ChevronLeft, ChevronRight } from "lucide-react";

type HeroNavigationProps = {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
};

export const HeroNavigation = ({ current, total, onPrev, onNext, onGoTo }: HeroNavigationProps) => {
  return (
    <div className="absolute bottom-10 left-0 right-0 z-10">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 flex items-center justify-between">
        {/* Dot Indicators */}
        <div className="flex items-center gap-2">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              onClick={() => onGoTo(i)}
              className={`rounded-full transition-all duration-400 ${
                i === current
                  ? "w-8 h-[3px] bg-[#800517]"
                  : "w-[3px] h-[3px] bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onPrev}
            className="w-9 h-9 rounded-full bg-white/8 border border-white/10 flex items-center justify-center text-white hover:bg-white/15 hover:border-[#800517]/40 transition-all duration-200"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={onNext}
            className="w-9 h-9 rounded-full bg-white/8 border border-white/10 flex items-center justify-center text-white hover:bg-white/15 hover:border-[#800517]/40 transition-all duration-200"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
