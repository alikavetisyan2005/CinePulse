import React from "react";
import { Link } from "react-router-dom";
import { NOT_FOUND_STYLES } from "./NotFoundStyles";
import { MarqueeBulbs } from "./MarqueeBulbs";
import { CountdownStrip } from "./CountdownStrip";

export const NotFound: React.FC = () => {
  return (
    <div className="np-wrap">
      <style>{NOT_FOUND_STYLES}</style>

      <div className="np-marquee-shell">
        <MarqueeBulbs />

        <p className="np-eyebrow">Now showing: nothing</p>
        <h1 className="np-code">404</h1>
        <h2 className="np-headline">This Page doesn't exist</h2>
        <p className="np-copy">
          The reel you're looking for was pulled from the schedule, or the
          link got the showtime wrong. Head back to the lobby or catch
          what's actually playing.
        </p>

        <div className="np-actions">
          <Link to="/admin/movies" className="np-ticket secondary">
            Browse Movies
          </Link>
        </div>

        <CountdownStrip />
      </div>
    </div>
  );
};

export default NotFound;
