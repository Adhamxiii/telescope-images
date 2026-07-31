import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { updateGallery, measureTitles } from "../animations/gallery";
import { updateHero } from "../animations/hero";
import { createScroll, gsap, ScrollTrigger } from "../animations/scroll";
import { spotlightItems } from "../data/spotlightItems";

gsap.registerPlugin(useGSAP);

export function useSpotlightAnimation() {
  const rootRef = useRef(null);
  const titlesRef = useRef(null);
  const titlesContainerRef = useRef(null);
  const headerRef = useRef(null);
  const introTextRefs = useRef([]);
  const titleRefs = useRef([]);
  const imageWrapperRefs = useRef([]);
  const bgWrapperRef = useRef(null);
  const bgImgRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const scroll = createScroll();
      const state = { currentActiveIndex: 0 };

      let metrics = measureTitles(titleRefs.current);

      imageWrapperRefs.current.forEach((img) => {
        if (img) gsap.set(img, { opacity: 0 });
      });

      const getRefs = () => ({
        introTextRefs: introTextRefs.current,
        titlesContainer: titlesContainerRef.current,
        titlesEl: titlesRef.current,
        header: headerRef.current,
        images: imageWrapperRefs.current,
        titleEls: titleRefs.current,
        bgWrapper: bgWrapperRef.current,
        bgImg: bgImgRef.current,
        metrics,
      });

      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => `+=${window.innerWidth * 10}px`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        onUpdate: (self) => {
          const refs = getRefs();
          if (
            !refs.titlesContainer ||
            !refs.header ||
            !refs.titlesEl ||
            !refs.bgWrapper ||
            !refs.bgImg
          ) {
            return;
          }

          const { progress } = self;

          if (progress <= 0.25) {
            updateHero(progress, refs);
          } else {
            updateGallery(progress, refs, state);
          }
        },
      });

      const onResize = () => {
        metrics = measureTitles(titleRefs.current);
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        scroll.destroy();
      };
    },
    { scope: rootRef }
  );

  return {
    rootRef,
    titlesRef,
    titlesContainerRef,
    headerRef,
    introTextRefs,
    titleRefs,
    imageWrapperRefs,
    bgWrapperRef,
    bgImgRef,
    items: spotlightItems,
  };
}
