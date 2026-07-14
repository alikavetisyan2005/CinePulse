export const NOT_FOUND_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Work+Sans:wght@400;500;600&display=swap');

  .np-wrap {
    min-height: 78vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem 1.25rem;
    background:
      radial-gradient(120% 90% at 50% -10%, #3a1319 0%, #1a0b0e 55%, #0e0708 100%);
    color: #f5ede3;
    font-family: 'Work Sans', system-ui, sans-serif;
    position: relative;
    overflow: hidden;
  }

  .np-wrap::before {
    content: "";
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      180deg,
      rgba(0,0,0,0.18) 0px,
      rgba(0,0,0,0.18) 1px,
      transparent 1px,
      transparent 3px
    );
    opacity: 0.4;
    pointer-events: none;
  }

  .np-marquee-shell {
    position: relative;
    width: 100%;
    max-width: 620px;
    padding: 46px 40px 38px;
    background: linear-gradient(180deg, #241014 0%, #170a0c 100%);
    border: 1px solid rgba(240,180,41,0.35);
    border-radius: 4px;
    box-shadow:
      0 30px 60px rgba(0,0,0,0.55),
      inset 0 0 0 1px rgba(0,0,0,0.4);
  }

  .np-bulb-row {
    position: absolute;
    left: 14px;
    right: 14px;
    display: flex;
    justify-content: space-between;
  }
  .np-bulb-row.top { top: 10px; }
  .np-bulb-row.bottom { bottom: 10px; }

  .np-bulb-col {
    position: absolute;
    top: 30px;
    bottom: 30px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .np-bulb-col.left { left: 10px; }
  .np-bulb-col.right { right: 10px; }

  .np-bulb {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #f0b429;
    box-shadow: 0 0 4px 1px rgba(240,180,41,0.5);
    animation: np-chase 1.6s infinite;
  }

  @keyframes np-chase {
    0%, 100% { opacity: 0.25; box-shadow: 0 0 2px rgba(240,180,41,0.2); }
    50% { opacity: 1; box-shadow: 0 0 8px 2px rgba(240,180,41,0.85); }
  }

  .np-eyebrow {
    text-align: center;
    font-size: 11px;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: #e8432c;
    margin: 0 0 6px;
    font-weight: 600;
  }

  .np-code {
    font-family: 'Bebas Neue', 'Work Sans', sans-serif;
    font-size: clamp(64px, 14vw, 110px);
    line-height: 0.95;
    text-align: center;
    letter-spacing: 0.08em;
    margin: 0;
    color: #fff4d6;
    text-shadow:
      0 0 18px rgba(240,180,41,0.45),
      0 0 2px rgba(255,244,214,0.8);
  }

  .np-headline {
    font-family: 'Bebas Neue', 'Work Sans', sans-serif;
    text-align: center;
    font-size: clamp(18px, 3.4vw, 24px);
    letter-spacing: 0.14em;
    color: #f0b429;
    margin: 10px 0 12px;
  }

  .np-copy {
    text-align: center;
    max-width: 420px;
    margin: 0 auto 28px;
    color: #cbb9a8;
    font-size: 14.5px;
    line-height: 1.6;
  }

  .np-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
    justify-content: center;
  }

  .np-ticket {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 12px 22px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: 600;
    font-size: 13.5px;
    letter-spacing: 0.03em;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .np-ticket:focus-visible {
    outline: 2px solid #f0b429;
    outline-offset: 3px;
  }
  .np-ticket:hover { transform: translateY(-2px); }

  .np-ticket.primary {
    background: #e8432c;
    color: #fff4d6;
    box-shadow: 0 10px 20px rgba(232,67,44,0.28);
  }
  .np-ticket.primary::after {
    content: "";
    width: 1px;
    align-self: stretch;
    background-image: radial-gradient(circle, rgba(255,244,214,0.5) 1.5px, transparent 1.6px);
    background-size: 1px 8px;
    background-repeat: repeat-y;
    opacity: 0.7;
  }

  .np-ticket.secondary {
    background: transparent;
    color: #f5ede3;
    border: 1px solid rgba(245,237,227,0.3);
  }
  .np-ticket.secondary:hover {
    border-color: #f0b429;
    color: #f0b429;
  }

  .np-strip {
    margin-top: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }

  .np-strip-line {
    flex: 1;
    height: 1px;
    background: repeating-linear-gradient(
      90deg,
      rgba(245,237,227,0.18) 0 6px,
      transparent 6px 12px
    );
    max-width: 90px;
  }

  .np-countdown {
    display: flex;
    gap: 10px;
  }

  .np-count-circle {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 1px solid rgba(240,180,41,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 13px;
    color: rgba(240,180,41,0.55);
    animation: np-pulse 4s infinite;
  }

  @keyframes np-pulse {
    0%, 76%, 100% { opacity: 0.35; }
    8% { opacity: 1; color: #f0b429; border-color: #f0b429; }
  }

  @media (prefers-reduced-motion: reduce) {
    .np-bulb, .np-count-circle { animation: none; opacity: 0.85; }
  }

  @media (max-width: 480px) {
    .np-marquee-shell { padding: 40px 20px 30px; }
    .np-bulb-col { display: none; }
  }
`;
