"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Scroll reveals, header and bottom bar on scroll, hero parallax, button ripple,
// photo dots and the guide carousel. Same behaviour as the approved design.
export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const d = document;
    d.documentElement.classList.add("js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $ = (s) => d.querySelector(s);
    const $$ = (s) => [...d.querySelectorAll(s)];
    const cleanups = [];
    const on = (el, ev, fn, opt) => {
      el.addEventListener(ev, fn, opt);
      cleanups.push(() => el.removeEventListener(ev, fn, opt));
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    $$(".rv,.rvz").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    const hero = $("#top");
    const hdr = $(".hdr");
    const bar = $("#bar");
    const media = $(".hero-media");
    const overHero = hdr?.dataset.overHero === "1";
    let busy = false;
    const onScroll = () => {
      const y = window.scrollY;
      const h = hero ? hero.offsetHeight : 0;
      if (hdr && overHero) hdr.classList.toggle("solid", y > h - 100);
      if (bar) bar.classList.toggle("show", hero ? y > h * 0.55 : y > 240);
      if (media && !reduce && y < h) media.style.transform = `translate3d(0,${(y * 0.32).toFixed(1)}px,0)`;
      busy = false;
    };
    on(window, "scroll", () => {
      if (!busy) {
        busy = true;
        requestAnimationFrame(onScroll);
      }
    }, { passive: true });
    onScroll();

    on(d, "pointerdown", (e) => {
      const b = e.target.closest?.(".btn");
      if (!b || reduce) return;
      const r = b.getBoundingClientRect();
      const s = Math.max(r.width, r.height) * 2;
      const sp = d.createElement("span");
      sp.className = "rip";
      sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
      b.appendChild(sp);
      setTimeout(() => sp.remove(), 650);
    });

    $$(".gal").forEach((g) => {
      const t = g.querySelector(".track");
      const dots = [...g.querySelectorAll(".dots i")];
      if (!t) return;
      on(t, "scroll", () => {
        const i = Math.round(t.scrollLeft / t.clientWidth);
        dots.forEach((x, j) => x.classList.toggle("on", j === i));
      }, { passive: true });
    });

    const gt = $("#gt");
    if (gt) {
      const gd = [...d.querySelectorAll("#gd i")];
      const cards = [...gt.children];
      const cur = () => {
        let best = 0;
        let bd = 1e9;
        const pl = parseFloat(getComputedStyle(gt).paddingLeft);
        cards.forEach((c, i) => {
          const dd = Math.abs(c.offsetLeft - gt.offsetLeft - gt.scrollLeft - pl);
          if (dd < bd) {
            bd = dd;
            best = i;
          }
        });
        return best;
      };
      on(gt, "scroll", () => {
        const i = cur();
        gd.forEach((x, j) => x.classList.toggle("on", j === i));
      }, { passive: true });
      const go = (k) => {
        const i = Math.max(0, Math.min(cards.length - 1, cur() + k));
        gt.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: reduce ? "auto" : "smooth" });
      };
      const gp = $("#gp");
      const gn = $("#gn");
      if (gp) on(gp, "click", () => go(-1));
      if (gn) on(gn, "click", () => go(1));
      // Auto-scroll: moves one card every few seconds, back to the first at the end.
      // Pauses on hover, touch, keyboard focus, off-screen or a hidden tab; the
      // play/pause button stops it for good. Off by default for reduced motion.
      const DELAY = 4200;
      const gpl = $("#gpl");
      const dotsBox = $("#gd");
      let stopped = reduce;
      let hover = false;
      let focused = false;
      let seen = false;
      let lastUser = 0;
      let timer = 0;
      const atEnd = () => gt.scrollLeft + gt.clientWidth >= gt.scrollWidth - 6;
      const running = () => !stopped && !hover && !focused && seen && !d.hidden && Date.now() - lastUser > 7000;
      const paint = () => {
        if (dotsBox) {
          dotsBox.style.setProperty("--gdelay", `${DELAY}ms`);
          dotsBox.classList.toggle("run", running());
        }
        if (gpl) {
          gpl.classList.toggle("off", stopped);
          gpl.setAttribute("aria-label", stopped ? gpl.dataset.play : gpl.dataset.pause);
          gpl.setAttribute("aria-pressed", stopped ? "true" : "false");
        }
      };
      const schedule = () => {
        clearTimeout(timer);
        paint();
        timer = setTimeout(() => {
          if (running()) {
            if (atEnd()) gt.scrollTo({ left: 0, behavior: "smooth" });
            else go(1);
          }
          schedule();
        }, DELAY);
      };
      const touched = () => {
        lastUser = Date.now();
        schedule();
      };
      on(gt, "pointerenter", (e) => {
        if (e.pointerType === "mouse") {
          hover = true;
          paint();
        }
      });
      on(gt, "pointerleave", (e) => {
        if (e.pointerType === "mouse") {
          hover = false;
          schedule();
        }
      });
      on(gt, "pointerdown", touched, { passive: true });
      on(gt, "touchstart", touched, { passive: true });
      on(gt, "wheel", touched, { passive: true });
      on(gt, "focusin", () => {
        focused = true;
        paint();
      });
      on(gt, "focusout", () => {
        focused = false;
        schedule();
      });
      if (gp) on(gp, "click", touched);
      if (gn) on(gn, "click", touched);
      if (gpl) {
        on(gpl, "click", () => {
          stopped = !stopped;
          lastUser = 0;
          schedule();
        });
      }
      on(d, "visibilitychange", schedule);
      const vis = new IntersectionObserver(
        (entries) => {
          seen = entries.some((e) => e.isIntersecting);
          schedule();
        },
        { threshold: 0.35 },
      );
      vis.observe(gt);
      cleanups.push(() => {
        vis.disconnect();
        clearTimeout(timer);
      });
      schedule();

      on(gt, "keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        }
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
