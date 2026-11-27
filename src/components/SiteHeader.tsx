"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { DotLogo } from "./DotLogo";

// One logo, two homes: on the home page it starts as the big wordmark in the
// hero (wherever [data-logo-slot] sits) and shrinks into the header's centre
// as you scroll; scrolling back to the top grows it again. Every other page
// shows it docked in the header from the start.
// How long the dots take to finish lighting up (longest delay in DotLogo + 0.45s animation).
const INTRO_MS = 1900;

export function SiteHeader() {
  const path = usePathname();
  const isHome = path === "/";
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const brandRef = useRef<HTMLAnchorElement>(null);
  const dockRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const brand = brandRef.current;
    const dock = dockRef.current;
    if (!brand || !dock) return;
    const slot = document.querySelector<HTMLElement>("[data-logo-slot]");

    let start = { x: 0, y: 0, w: 0 };
    let end = { x: 0, y: 0, w: 0 };
    let frame = 0;

    const measure = () => {
      const d = dock.getBoundingClientRect(); // header is fixed, so this is stable
      end = { x: d.left, y: d.top, w: d.width };
      if (slot) {
        const s = slot.getBoundingClientRect();
        start = { x: s.left, y: s.top + window.scrollY, w: s.width };
      } else {
        start = end;
      }
    };

    const update = () => {
      frame = 0;
      // Progress runs from 0 at the top to 1 once the logo reaches the header;
      // moving `y` at the same rate as the page keeps it anchored to the hero.
      const dist = start.y - end.y;
      const p = slot && dist > 0 ? Math.min(1, Math.max(0, window.scrollY / dist)) : 1;
      const x = start.x + (end.x - start.x) * p;
      const y = start.y + (end.y - start.y) * p;
      const scale = 1 + (end.w / start.w - 1) * p;
      brand.style.width = `${start.w}px`;
      brand.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      brand.classList.toggle("brand--free", p < 1);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      update();
    };

    onResize();
    setReady(true);

    // Intro (home, first load): once every dot is lit, reveal the rest of the
    // page and start the hero video from the top.
    const root = document.documentElement;
    let introTimer = 0;
    if (root.dataset.intro === "playing") {
      introTimer = window.setTimeout(() => {
        root.dataset.intro = "done";
        const video = document.querySelector("video.hero__bg");
        if (video instanceof HTMLVideoElement) {
          video.currentTime = 0;
          video.play().catch(() => {});
        }
      }, INTRO_MS);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    if (slot) ro.observe(slot);
    ro.observe(dock);

    return () => {
      clearTimeout(introTimer);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [path]);

  const links = (items: readonly (typeof nav)[number][]) =>
    items.map((item) => (
      <li key={item.href}>
        <Link href={item.href} className="header__link" aria-current={isActive(item.href) ? "page" : undefined}>
          {item.label}
        </Link>
      </li>
    ));

  return (
    <>
      <header className="header">
        <nav aria-label="Main" className="header__navs">
          <ul className="header__nav header__nav--left">{links(nav.slice(0, 2))}</ul>
          <span className="header__slot" ref={dockRef} aria-hidden />
          <ul className="header__nav header__nav--right">{links(nav.slice(2))}</ul>
        </nav>
      </header>
      <Link
        href="/"
        ref={brandRef}
        className={`brand ${ready ? "" : "brand--pending"}`}
        aria-label="Black Piano — home"
      >
        <DotLogo animate={isHome} />
      </Link>
    </>
  );
}
