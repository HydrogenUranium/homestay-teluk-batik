"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { buildWhatsappEnquiryUrl } from "@/lib/utils/whatsapp";
import { useCopy } from "./useCopy";
import { WhatsAppIcon } from "./Icon";

const RATES = { "teluk-batik": 250, "lekir-tanjung-kepah": 200 };
const NAMES = { "teluk-batik": "Homestay Teluk Batik", "lekir-tanjung-kepah": "Homestay Lekir Tanjung Kepah" };

const pad = (n) => String(n).padStart(2, "0");
const iso = (t) => `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
const parse = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (s, n) => {
  const t = parse(s);
  return iso(new Date(t.getFullYear(), t.getMonth(), t.getDate() + n));
};

const BookingContext = createContext(null);

export function BookingProvider({ initialHouse = "teluk-batik", children }) {
  const [state, setState] = useState(() => {
    const now = new Date();
    const ci = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7));
    return { house: initialHouse, ci, co: addDays(ci, 2), guests: 6 };
  });
  return <BookingContext.Provider value={{ state, setState }}>{children}</BookingContext.Provider>;
}

function useBooking() {
  return useContext(BookingContext);
}

// "Check dates" link on a house card: picks that house in the booking card.
export function PickHouse({ house, href = "#plan", className, children }) {
  const booking = useBooking();
  return (
    <a
      className={className}
      href={href}
      onClick={() => booking?.setState((s) => ({ ...s, house }))}
    >
      {children}
    </a>
  );
}

function useCountUp(target) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = from.current;
    from.current = target;
    if (reduce || start === target) {
      setShown(target);
      return undefined;
    }
    let raf;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 450);
      setShown(Math.round(start + (target - start) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

export function BookingCard({ variant = "mobile", showHouses = true }) {
  const { c } = useCopy();
  const b = c.book;
  const { state, setState } = useBooking();
  const [today, setToday] = useState("");
  useEffect(() => setToday(iso(new Date())), []);

  const nights = Math.round((parse(state.co) - parse(state.ci)) / 864e5);
  const ok = nights >= 1;
  const rate = RATES[state.house];
  const total = useCountUp(ok ? nights * rate : 0);
  const waUrl = buildWhatsappEnquiryUrl({
    homestayName: NAMES[state.house],
    checkIn: state.ci,
    checkOut: state.co,
    guests: state.guests,
  });
  const id = variant === "desktop" ? "d" : "m";

  return (
    <div className="bk">
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span className="kick">{b.kick}</span>
        <h2>{b.title}</h2>
      </div>
      {showHouses ? (
        <div className="seg" role="group" aria-label={b.house}>
          {[
            ["teluk-batik", "Teluk Batik", b.tbSmall],
            ["lekir-tanjung-kepah", "Lekir", b.lkSmall],
          ].map(([slug, label, small]) => (
            <button
              key={slug}
              type="button"
              aria-pressed={state.house === slug}
              onClick={() => setState((s) => ({ ...s, house: slug }))}
            >
              {label}
              <small>{small}</small>
            </button>
          ))}
        </div>
      ) : null}
      <div className="row2">
        <label className="fld" htmlFor={`${id}ci`}>
          {b.checkIn}
          <input
            id={`${id}ci`}
            type="date"
            value={state.ci}
            min={today || undefined}
            onChange={(e) => {
              const ci = e.target.value;
              if (!ci) return;
              setState((s) => ({ ...s, ci, co: parse(s.co) <= parse(ci) ? addDays(ci, 1) : s.co }));
            }}
          />
        </label>
        <label className="fld" htmlFor={`${id}co`}>
          {b.checkOut}
          <input
            id={`${id}co`}
            type="date"
            value={state.co}
            min={state.ci}
            onChange={(e) => e.target.value && setState((s) => ({ ...s, co: e.target.value }))}
          />
        </label>
      </div>
      <div className="fld">
        {b.guests}
        <div className="step">
          <b aria-live="polite">
            {state.guests} {state.guests > 1 ? b.guestsWord : b.guest}
          </b>
          <div>
            <button
              type="button"
              aria-label={b.fewer}
              onClick={() => setState((s) => ({ ...s, guests: Math.max(1, s.guests - 1) }))}
            >
              −
            </button>
            <button
              type="button"
              aria-label={b.more}
              onClick={() => setState((s) => ({ ...s, guests: Math.min(20, s.guests + 1) }))}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="total">
        <span className="small">
          {ok ? `${nights} ${nights > 1 ? b.nights : b.night} × RM${rate}` : b.pickOut}
        </span>
        <strong>RM{total}</strong>
      </div>
      <a className="btn b-sea" href={waUrl} target="_blank" rel="noopener">
        <WhatsAppIcon /> {b.send}
      </a>
      <p className="small" style={{ textAlign: "center" }}>
        {b.note}
      </p>
    </div>
  );
}
