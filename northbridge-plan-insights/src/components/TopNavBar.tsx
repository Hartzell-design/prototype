import { useLayoutEffect, useRef } from "react";
import { Logo } from "./Logo";
import { Tab } from "./Tab";
import { Select } from "./Field";
import "./TopNavBar.css";

export const sections = ["Overview", "Engagement", "Participants", "Contributions", "Reports"] as const;
export type Section = (typeof sections)[number];

interface TopNavBarProps {
  current: Section;
  plans: string[];
  user: { name: string; initials: string };
}

function updateTabOverflow(scroller: HTMLElement, wrap: HTMLElement) {
  const { scrollLeft, scrollWidth, clientWidth } = scroller;
  wrap.classList.toggle("is-overflow-start", scrollLeft > 1);
  wrap.classList.toggle("is-overflow-end", scrollLeft + clientWidth < scrollWidth - 1);
}

function scrollCurrentTabIntoView(scroller: HTMLElement) {
  const active = scroller.querySelector<HTMLElement>(".nb-tab[aria-current='page']");
  if (!active) return;
  const pad = 24;
  const left = active.offsetLeft;
  const right = left + active.offsetWidth;
  const viewLeft = scroller.scrollLeft;
  const viewRight = viewLeft + scroller.clientWidth;
  if (left < viewLeft + pad || right > viewRight - pad) {
    const target = left - (scroller.clientWidth - active.offsetWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, target), behavior: "auto" });
  }
}

export function TopNavBar({ current, plans, user }: TopNavBarProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const scroller = tabsRef.current;
    const wrap = wrapRef.current;
    if (!scroller || !wrap) return;

    const sync = () => updateTabOverflow(scroller, wrap);
    scrollCurrentTabIntoView(scroller);
    sync();

    scroller.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(scroller);
    return () => {
      scroller.removeEventListener("scroll", sync);
      ro.disconnect();
    };
  }, [current]);

  return (
    <header className="nb-topnav">
      <div className="nb-topnav__inner">
        <Logo />
        <div className="nb-topnav__tabs-wrap" ref={wrapRef}>
          <nav className="nb-topnav__tabs" ref={tabsRef} aria-label="Primary">
            {sections.map((s) => (
              <Tab key={s} href={`#${s.toLowerCase()}`} current={s === current}>{s}</Tab>
            ))}
          </nav>
        </div>
        <div className="nb-topnav__right">
          <Select className="nb-topnav__plan" tone="inverse" label="Plan" hideLabel options={plans} />
          <span className="nb-topnav__avatar" role="img" aria-label={`Signed in as ${user.name}`}>{user.initials}</span>
        </div>
      </div>
    </header>
  );
}
