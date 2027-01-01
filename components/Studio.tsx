"use client";
import { useEffect, useState, useRef } from "react";
import { Play, Pause, X, Rotate3D, ArrowRight } from "lucide-react";
import Link from "next/link";
import { products, money, path } from "../lib/catalog";
import { ChevronLeft, ChevronRight } from "lucide-react";
const slides = [
  [
    17,
    "Sound without",
    "distractions.",
    "Over-ear headphones for deep focus and long playlists.",
  ],
  [
    46,
    "Capture every",
    "detail.",
    "Take your camera, editing suite and cinema wherever you go.",
  ],
  [9, "Space to", "create.", "A portable studio for editing, design and code."],
  [
    50,
    "Feel every",
    "move.",
    "Take control of the action from the first lap to the final boss.",
  ],
  [
    18,
    "Small size.",
    "Big sound.",
    "Pocket-sized audio for calls, commutes and workouts.",
  ],
  [
    41,
    "Keep your",
    "pace.",
    "Track activity and stay connected from your wrist.",
  ],
] as const;
import * as Dialog from "@radix-ui/react-dialog";
export default function Studio() {
  const ref = useRef<HTMLCanvasElement>(null),
    angle = useRef(0),
    last = useRef<number | null>(null);
  const [ready, show] = useState(false),
    [paused, pause] = useState(false),
    [film, open] = useState(false);
  const [index, setIndex] = useState(0);
  const [id, title, accent, copy] = slides[index],
    p = products[id - 1];
  const active = useRef(index);
  active.current = index;
  function choose(i: number) {
    setIndex((i + slides.length) % slides.length);
    angle.current = 0;
    pause(true);
  }
  useEffect(() => {
    if (paused || film) return;
    const timer = setInterval(() => {
      if (!document.hidden && window.scrollY < 300 && last.current === null) {
        angle.current = 0;
        setIndex((i) => (i + 1) % slides.length);
      }
    }, 8500);
    return () => clearInterval(timer);
  }, [paused, film]);
  const stop = useRef(false);
  stop.current = paused || film;
  useEffect(() => {
    const el = ref.current!;
    let dead = false,
      clear = () => {};
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    pause(motion.matches);
    if (!el.getContext("webgl2", { alpha: true, antialias: true })) return;
    import("../lib/studio.mjs")
      .then(({ studio }) => {
        if (dead) return;
        const model = studio(el);
        let t = 0,
          frame = 0,
          visible = true,
          previous = -1,
          oldAngle = NaN,
          lastSlide = -1,
          changed = 0,
          scroll = -1;
        const size = new ResizeObserver(() => {
          const w = Math.min(
            1180,
            Math.ceil(el.clientWidth * devicePixelRatio),
          );
          model.resize(w, w);
          oldAngle = NaN;
        });
        const visibility = new IntersectionObserver(
          ([e]) => (visible = e.isIntersecting),
        );
        size.observe(el);
        visibility.observe(el);
        function tick(time: number) {
          frame = requestAnimationFrame(tick);
          if (!visible || document.hidden || time - previous < 32) return;
          const moved = lastSlide !== active.current;
          if (moved) {
            changed = time;
            lastSlide = active.current;
          }
          const progress = motion.matches
            ? 1
            : Math.min(1, (time - changed) / 1150);
          if (!stop.current && last.current === null)
            t += Math.min(50, time - previous) / 1000;
          else if (
            !moved &&
            oldAngle === angle.current &&
            progress === 1 &&
            scroll === window.scrollY &&
            time - changed > 1220
          )
            return;
          previous = time;
          oldAngle = angle.current;
          scroll = window.scrollY;
          const shift = motion.matches
            ? 0
            : Math.min(1, scroll / el.clientHeight);
          model.draw(
            angle.current + Math.sin(t * 0.65) * 0.32 + shift * 0.85,
            Math.sin(t * 0.8) * 0.08,
            t,
            1 - 0.12 * (1 - progress),
            lastSlide,
            Math.max(0.1, 1 - (1 - progress) ** 3 - shift * 0.65),
          );
        }
        model.resize(760, 760);
        model.draw();
        show(true);
        frame = requestAnimationFrame(tick);
        clear = () => {
          cancelAnimationFrame(frame);
          visibility.disconnect();
          size.disconnect();
          model.dispose();
        };
      })
      .catch(() => show(false));
    return () => {
      dead = true;
      clear();
    };
  }, []);
  return (
    <section className="launch">
      <div className="wrap launchGrid">
        <div className="copy">
          <div key={index} className="headline">
            <div className="eyebrow">
              {p.category} &nbsp; / &nbsp; Featured pick
            </div>
            <h1>
              {title}
              <br />
              <span>{accent}</span>
            </h1>
            <p>{copy}</p>
            <div className="heroPrice">
              {p.name} <b>{money(p.price)}</b>
            </div>
          </div>
          <div className="row">
            <Link href={path(p)} className="btn">
              Shop now <ArrowRight size={18} />
            </Link>
            <Dialog.Root open={film} onOpenChange={open}>
              <Dialog.Trigger className="watch">
                <Play size={17} fill="currentColor" /> Watch product film
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="veil" />
                <Dialog.Content className="movie" aria-describedby={undefined}>
                  <div className="spread">
                    <Dialog.Title>TechHaven · Mobile study</Dialog.Title>
                    <Dialog.Close aria-label="Close film" className="icon">
                      <X />
                    </Dialog.Close>
                  </div>
                  <video
                    autoPlay
                    muted
                    playsInline
                    controls
                    loop
                    aria-label="Silent 360 degree phone concept film"
                  >
                    <source src="/film.mp4" type="video/mp4" />
                    <source src="/film.webm" type="video/webm" />
                  </video>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
        <div className="viewer">
          <div className="scene">
            {!ready && <img src={"/model" + index + ".webp"} alt={p.type} />}
            <canvas
              ref={ref}
              style={{ opacity: ready ? 1 : 0 }}
              tabIndex={ready ? 0 : -1}
              aria-label="3D product concept. Drag or use left and right arrow keys to rotate."
              onPointerDown={(e) => {
                pause(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                last.current = e.clientX;
              }}
              onPointerMove={(e) => {
                if (last.current !== null) {
                  angle.current += (e.clientX - last.current) * 0.014;
                  last.current = e.clientX;
                }
              }}
              onLostPointerCapture={() => (last.current = null)}
              onKeyDown={(e) => {
                if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
                  pause(true);
                  e.preventDefault();
                  angle.current += e.key === "ArrowLeft" ? -0.35 : 0.35;
                }
              }}
            />
          </div>
          {ready && (
            <small className="drag">
              <Rotate3D size={17} />
              Drag to rotate · Concept model
            </small>
          )}
        </div>
        <div className="transport">
          <button
            className="icon"
            aria-label="Previous slide"
            onClick={() => choose(index - 1)}
          >
            <ChevronLeft />
          </button>
          {slides.map(([i], j) => (
            <button
              key={i}
              className="marker"
              aria-label={"Show " + products[i - 1].name}
              aria-pressed={j === index}
              onClick={() => choose(j)}
            />
          ))}
          <button
            className="icon"
            aria-label="Next slide"
            onClick={() => choose(index + 1)}
          >
            <ChevronRight />
          </button>
          <button
            className="icon"
            aria-label={paused ? "Resume carousel" : "Pause carousel"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
    </section>
  );
}
