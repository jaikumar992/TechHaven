"use client";
import { useEffect } from "react";
export function Scroll({ page }: { page: string }) {
  useEffect(() => {
    let gone = false,
      cleanup = () => {};
    if (
      page === "admin" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const launch = () => {
      Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]).then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
        if (gone) return;
        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis({
          autoRaf: false,
          anchors: true,
          syncTouch: false,
          prevent: (node) => node.hasAttribute("data-lenis-prevent"),
        });
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        lenis.on("scroll", ScrollTrigger.update);
        const mm = gsap.matchMedia();
        const ctx = gsap.context(() => {
          gsap.to(".progress", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: true },
          });
          if (page !== "home") return;
          gsap.to(".art", {
            yPercent: 12,
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to(".intro", {
            opacity: 0,
            scrollTrigger: {
              trigger: ".hero",
              start: "30% top",
              end: "85% top",
              scrub: true,
            },
          });
          document.querySelectorAll(".products,.cat,.section").forEach((el) => {
            gsap.from(el.children, {
              y: 20,
              stagger: 0.065,
              duration: 0.6,
              scrollTrigger: { trigger: el, start: "top 96%", once: true },
            });
          });
          mm.add("(min-width: 1024px)", () => {
            const steps = gsap.utils.toArray<HTMLElement>(".step");
            gsap.set(steps.slice(1), { autoAlpha: 0, y: 24 });
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: ".story",
                start: "top top",
                end: "+=230%",
                pin: true,
                scrub: 0.45,
              },
            });
            steps.slice(1).forEach((el, i) => {
              tl.to(steps[i], { autoAlpha: 0, y: -20, duration: 0.3 }, i + 0.3)
                .to(el, { autoAlpha: 1, y: 0, duration: 0.3 }, i + 0.65)
                .to(
                  ".storyScene img",
                  {
                    xPercent: i % 2 ? 0 : -16,
                    scale: i === 1 ? 1.12 : 0.92,
                    rotation: i % 2 ? -4 : 4,
                    duration: 0.8,
                  },
                  i + 0.15,
                )
                .to(
                  ".story",
                  {
                    backgroundColor: [
                      "#19253b",
                      "#1e3458",
                      "#13213b",
                      "#090b12",
                    ][i],
                  },
                  i + 0.2,
                );
            });
          });
        });
        ScrollTrigger.refresh();
        cleanup = () => {
          mm.revert();
          ctx.revert();
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      });
    };
    const start = () => {
      window.removeEventListener("scroll", start);
      launch();
    };
    window.addEventListener("scroll", start, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", start);
      gone = true;
      cleanup();
    };
  }, [page]);
  return <div className="progress" />;
}
