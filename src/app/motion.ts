import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export function stages(set: (i: number) => void) {
  const trigger = ScrollTrigger.create({
    trigger: ".process article",
    endTrigger: ".process article:last-child",
    start: "top 60%",
    end: "bottom 60%",
    onUpdate: (self) => set(Math.min(3, Math.floor(self.progress * 4))),
  });
  return () => trigger.kill();
}
export function setup() {
  const ctx = gsap.context(() => {
    gsap.to(".hero", {
      clipPath: "circle(0% at 69% 46%)",
      scrollTrigger: {
        trigger: ".hero",
        start: "55% top",
        end: "bottom top",
        scrub: true,
      },
    });
    function reveal(target: string, from: gsap.TweenVars, scrub = false) {
      gsap.utils.toArray<HTMLElement>(target).forEach((el) =>
        gsap.fromTo(el, from, {
          clipPath: from.clipPath
            ? String(from.clipPath).startsWith("circle")
              ? "circle(85% at 50% 50%)"
              : String(from.clipPath).startsWith("ellipse")
                ? "ellipse(85% 85% at 50% 50%)"
                : "inset(0% 0% 0% 0%)"
            : "none",
          opacity: 1,
          scale: 1,

          duration: 0.9,
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            end: scrub ? "top 40%" : "top 74%",
            scrub: true,
          },
        }),
      );
    }
    reveal(".expansion", { clipPath: "inset(8% 21%)" }, true);
    reveal(".trust .portrait,iframe", { clipPath: "inset(0 0 100% 0)" }, true);
    reveal(".rail button,.serviceLayout,.catalog", {
      clipPath: "inset(0 100% 0 0)",
    });
    reveal(".comparePhoto", { clipPath: "circle(18% at 50% 50%)" }, true);
    reveal(".socialGrid a", { scale: 0.94, opacity: 0.1 });
    reveal(".glass", { clipPath: "ellipse(40% 20% at 50% 50%)" }, true);
    reveal("#about h2,.trust li,#contact h2", { clipPath: "inset(0 0 100%)" });
    reveal("footer", { opacity: 0.35 });
    gsap.to(".night", {
      opacity: 1,
      scrollTrigger: {
        trigger: ".comparePhoto",
        start: "top 90%",
        end: "top 40%",
        scrub: true,
      },
    });
    gsap.to(".dusk", {
      opacity: 1,
      scrollTrigger: {
        trigger: ".comparePhoto",
        start: "top 95%",
        end: "top 65%",
        scrub: true,
      },
    });
    gsap.from(".trust", {
      backgroundColor: "#d9eaf5",
      scrollTrigger: { trigger: ".trust", scrub: true },
    });
  });
  const resize = new ResizeObserver(() => ScrollTrigger.refresh());
  resize.observe(document.querySelector("main")!);
  return () => {
    resize.disconnect();
    ctx.revert();
  };
}
