"use client";
import { useEffect } from "react";
import { useReducedMotion } from "motion/react";
export function Scroll({ page }: { page: string }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let done = false,
      dispose = () => {};
    Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("lenis"),
    ]).then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
      if (done) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({
        lerp: 0.12,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        prevent: (node) => node.hasAttribute("data-lenis-prevent"),
      });
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      lenis.on("scroll", ScrollTrigger.update);
      const context = gsap.context(() => {
        gsap.to(".progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true },
        });
        if (page === "home" && document.querySelector(".heroArt"))
          gsap.to(".heroArt", {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".powerHero",
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          });
      });
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            observer.unobserve(e.target);
            e.target.classList.add("arrive");
          }),
        { rootMargin: "0px 0px -4% 0px" },
      );
      document
        .querySelectorAll(
          ".card,.departments a,.brands a,.spotlight,.railTitle",
        )
        .forEach((el) => observer.observe(el));
      dispose = () => {
        observer.disconnect();
        context.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => {
      done = true;
      dispose();
    };
  }, [page, reduced]);
  return <div className="progress" />;
}
