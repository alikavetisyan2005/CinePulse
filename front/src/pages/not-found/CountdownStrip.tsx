import React from "react";

const COUNTDOWN = [5, 4, 3, 2, 1];

export const CountdownStrip: React.FC = () => {
  return (
    <div className="np-strip">
      <div className="np-strip-line" />
      <div className="np-countdown">
        {COUNTDOWN.map((n, i) => (
          <div
            key={n}
            className="np-count-circle"
            style={{ animationDelay: `${i * 0.5}s` }}
          >
            {n}
          </div>
        ))}
      </div>
      <div className="np-strip-line" />
    </div>
  );
};
