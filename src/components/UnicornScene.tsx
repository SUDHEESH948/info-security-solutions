"use client";
import dynamic from "next/dynamic";
import { useEffect, useState, useRef } from "react";
const Scene = dynamic(() => import("unicornstudio/next"), { ssr: false });
const ids = {
  "home-hero": process.env.NEXT_PUBLIC_UNICORN_SCENE_HOME_HERO,
  "home-cta": process.env.NEXT_PUBLIC_UNICORN_SCENE_HOME_CTA,
  "services-hero": process.env.NEXT_PUBLIC_UNICORN_SCENE_SERVICES_HERO,
  industries: process.env.NEXT_PUBLIC_UNICORN_SCENE_INDUSTRIES,
};
export function UnicornScene({ slot }: { slot: keyof typeof ids }) {
  const ref = useRef<HTMLDivElement>(null),
    [show, set] = useState(false);
  const id = ids[slot];
  useEffect(() => {
    const el = ref.current!;
    const media = matchMedia(
      "(min-width: 801px) and (prefers-reduced-motion:no-preference)",
    );
    let visible = false,
      stop: undefined | (() => void),
      disposed = false;
    function update() {
      stop?.();
      stop = undefined;
      const active = visible && media.matches;
      set(active);
      if (active && !id && slot === "home-cta")
        import("./glass").then(({ glass }) => {
          if (!disposed && visible && media.matches && !stop) stop = glass(el);
        });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(el);
    media.addEventListener("change", update);
    return () => {
      disposed = true;
      observer.disconnect();
      media.removeEventListener("change", update);
      stop?.();
    };
  }, [id, slot]);
  return (
    <div className={"scene effect-" + slot} ref={ref} aria-hidden="true">
      {show && id && (
        <Scene
          projectId={id}
          production
          width="100%"
          height="100%"
          fps={30}
          dpi={1}
          scale={0.72}
          altText=""
          ariaLabel="Decorative lighting"
        />
      )}
    </div>
  );
}
