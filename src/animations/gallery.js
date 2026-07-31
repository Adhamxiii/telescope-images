import { spotlightConfig, spotlightItems } from "../data/spotlightItems";
import { gsap } from "./scroll";

const { gap, speed, arcRadius } = spotlightConfig;

export function getTimelineLength(count = spotlightItems.length) {
  return (count - 1) * gap + speed;
}

export function getBezierPosition(t) {
  const containerWidth = window.innerWidth * 0.3;
  const containerHeight = window.innerHeight;
  const arcStartX = containerWidth - 220;
  const arcStartY = -200;
  const arcEndY = containerHeight + 200;
  const arcControlPointX = arcStartX + arcRadius;
  const arcControlPointY = containerHeight / 2;

  const x =
    (1 - t) * (1 - t) * arcStartX +
    2 * t * (1 - t) * arcControlPointX +
    t * t * arcStartX;
  const y =
    (1 - t) * (1 - t) * arcStartY +
    2 * t * (1 - t) * arcControlPointY +
    t * t * arcEndY;

  return { x, y };
}

export function getImgProgressState(index, overallProgress) {
  const startTime = index * gap;
  const endTime = startTime + speed;

  if (overallProgress < startTime) return -1;
  if (overallProgress > endTime) return 2;

  return (overallProgress - startTime) / speed;
}

export function measureTitles(titleEls) {
  const parent = titleEls.find(Boolean)?.parentElement ?? null;

  return {
    offsets: titleEls.map((el) => (el ? el.offsetTop : 0)),
    heights: titleEls.map((el) => (el ? el.offsetHeight : 0)),
    totalHeight: parent?.scrollHeight ?? 0,
  };
}

export function updateGallery(progress, refs, state) {
  const {
    introTextRefs,
    titlesContainer,
    titlesEl,
    header,
    images,
    titleEls,
    bgWrapper,
    bgImg,
    metrics,
  } = refs;

  const intro0 = introTextRefs[0];
  const intro1 = introTextRefs[1];

  gsap.set(bgWrapper, { scale: 1 });
  gsap.set(bgImg, { scale: 1 });
  if (intro0) gsap.set(intro0, { opacity: 0 });
  if (intro1) gsap.set(intro1, { opacity: 0 });

  if (progress > 0.95) {
    gsap.set(header, { opacity: 0 });
    gsap.set(titlesContainer, {
      "--before-opacity": "0",
      "--after-opacity": "0",
    });
    gsap.set(images, { opacity: 0 });
    return;
  }

  gsap.set(header, { opacity: 1 });
  gsap.set(titlesContainer, {
    "--before-opacity": "1",
    "--after-opacity": "1",
  });

  const switchProgress = (progress - 0.25) / 0.7;
  const timelineLength = getTimelineLength();
  const imageTimelineProgress = switchProgress * timelineLength;
  const viewportHeight = window.innerHeight;
  const titlesHeight = metrics.totalHeight;
  const startPosition = viewportHeight;
  const targetPosition = -titlesHeight;
  const totalDistance = startPosition - targetPosition;
  const currentY = startPosition - switchProgress * totalDistance;

  gsap.set(titlesEl, { y: currentY });

  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    if (!img) continue;

    const imageProgress = getImgProgressState(i, imageTimelineProgress);

    if (imageProgress < 0 || imageProgress > 1) {
      gsap.set(img, { opacity: 0 });
    } else {
      const pos = getBezierPosition(imageProgress);
      gsap.set(img, {
        x: pos.x - 100,
        y: pos.y - 75,
        opacity: 1,
      });
    }
  }

  const viewportMiddle = viewportHeight / 2;
  let closestIndex = 0;
  let closestDistance = Infinity;

  for (let i = 0; i < titleEls.length; i++) {
    const h = metrics.heights[i] ?? 0;
    const titleCenter = currentY + (metrics.offsets[i] ?? 0) + h / 2;
    const distance = Math.abs(titleCenter - viewportMiddle);

    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = i;
    }
  }

  if (closestIndex !== state.currentActiveIndex) {
    const prev = titleEls[state.currentActiveIndex];
    const next = titleEls[closestIndex];
    if (prev) gsap.set(prev, { opacity: 0.25 });
    if (next) gsap.set(next, { opacity: 1 });

    const src = spotlightItems[closestIndex]?.img ?? spotlightItems[0].img;
    if (bgImg) bgImg.src = src;
    state.currentActiveIndex = closestIndex;
  }
}
