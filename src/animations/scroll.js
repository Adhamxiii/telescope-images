import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function createScroll(onScroll) {
  const lenis = new Lenis();
  lenis.on("scroll", () => {
    ScrollTrigger.update();
    onScroll?.();
  });

  const tickerCb = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCb);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    destroy() {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    },
  };
}

export { gsap, ScrollTrigger };
