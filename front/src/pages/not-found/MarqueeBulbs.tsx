import React from "react";

const TOP_BULBS = 22;
const SIDE_BULBS = 5;

export const MarqueeBulbs: React.FC = () => {
  const bulbDelay = (i: number, total: number) => `${(i / total) * 1.6}s`;

  return (
    <>
      <div className="np-bulb-row top">
        {Array.from({ length: TOP_BULBS }).map((_, i) => (
          <span
            key={`t${i}`}
            className="np-bulb"
            style={{ animationDelay: bulbDelay(i, TOP_BULBS) }}
          />
        ))}
      </div>
      <div className="np-bulb-row bottom">
        {Array.from({ length: TOP_BULBS }).map((_, i) => (
          <span
            key={`b${i}`}
            className="np-bulb"
            style={{ animationDelay: bulbDelay(TOP_BULBS - i, TOP_BULBS) }}
          />
        ))}
      </div>
      <div className="np-bulb-col left">
        {Array.from({ length: SIDE_BULBS }).map((_, i) => (
          <span
            key={`l${i}`}
            className="np-bulb"
            style={{ animationDelay: bulbDelay(i, SIDE_BULBS) }}
          />
        ))}
      </div>
      <div className="np-bulb-col right">
        {Array.from({ length: SIDE_BULBS }).map((_, i) => (
          <span
            key={`r${i}`}
            className="np-bulb"
            style={{ animationDelay: bulbDelay(SIDE_BULBS - i, SIDE_BULBS) }}
          />
        ))}
      </div>
    </>
  );
};
