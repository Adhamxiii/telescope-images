import { gsap } from "./scroll";

export function updateHero(progress, refs) {
  const { introTextRefs, titlesContainer, header, images, bgWrapper, bgImg } =
    refs;

  const intro0 = introTextRefs[0];
  const intro1 = introTextRefs[1];

  if (progress <= 0.2) {
    const t = progress / 0.2;
    const moveDistance = window.innerWidth * 0.6;

    if (intro0) gsap.set(intro0, { x: -t * moveDistance, opacity: 1 });
    if (intro1) gsap.set(intro1, { x: t * moveDistance, opacity: 1 });

    gsap.set(titlesContainer, {
      opacity: 1,
      "--before-opacity": "0",
      "--after-opacity": "0",
    });
    gsap.set(bgWrapper, { scale: t });
    gsap.set(bgImg, { scale: 1.5 - t * 0.5 });
    gsap.set(images, { opacity: 0 });
    gsap.set(header, { opacity: 0 });
    return;
  }

  gsap.set(bgWrapper, { scale: 1 });
  gsap.set(bgImg, { scale: 1 });
  if (intro0) gsap.set(intro0, { opacity: 0 });
  if (intro1) gsap.set(intro1, { opacity: 0 });
  gsap.set(images, { opacity: 0 });
  gsap.set(header, { opacity: 1 });
  gsap.set(titlesContainer, {
    "--before-opacity": "1",
    "--after-opacity": "1",
  });
}
