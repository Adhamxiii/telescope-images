import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const config = {
  gap: 0.08,
  speed: 0.3,
  arcRadius: 500,
};

const spotlightItems = [
  { name: "Silent Arc", img: "/img_1.jpg" },
  { name: "Bloom24", img: "/img_2.jpg" },
  { name: "Solitude", img: "/img_3.jpg" },
  { name: "Vessel", img: "/img_4.jpg" },
  { name: "Wandering", img: "/img_5.jpg" },
  { name: "Void", img: "/img_6.jpg" },
  { name: "Whisper", img: "/img_7.jpg" },
  { name: "Breeze", img: "/img_8.jpg" },
  { name: "Mirage", img: "/img_9.jpg" },
  { name: "Radiance", img: "/img_10.jpg" },
];

const App = () => {
  const rootRef = useRef(null);
  const titlesRef = useRef(null);
  const titlesContainerRef = useRef(null);
  const imagesContainerRef = useRef(null);
  const headerRef = useRef(null);
  const introTextRefs = useRef([]);
  const titleRefs = useRef([]);
  const imageWrapperRefs = useRef([]);
  const bgWrapperRef = useRef(null);
  const bgImgRef = useRef(null);

  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    let currentActiveIndex = 0;

    const getBezierPosition = (t) => {
      const containerWidth = window.innerWidth * 0.3;
      const containerHeight = window.innerHeight;
      const arcStartX = containerWidth - 220;
      const arcStartY = -200;
      const arcEndY = containerHeight + 200;
      const arcControlPointX = arcStartX + config.arcRadius;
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
    };

    const getImgProgressState = (index, overallProgress) => {
      const startTime = index * config.gap;
      const endTime = startTime + config.speed;

      if (overallProgress < startTime) return -1;
      if (overallProgress > endTime) return 2;

      return (overallProgress - startTime) / config.speed;
    };

    const ctx = gsap.context(() => {
      const timelineLength =
        (spotlightItems.length - 1) * config.gap + config.speed;

      imageWrapperRefs.current.forEach((img) => {
        if (img) gsap.set(img, { opacity: 0 });
      });

      const st = ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: `+=${window.innerWidth * 10}px`,
        pin: true,
        pinSpacing: true,
        scrub: 1,

        onUpdate: (self) => {
          const progress = self.progress;

          const intro0 = introTextRefs.current[0];
          const intro1 = introTextRefs.current[1];
          const titlesContainerEl = titlesContainerRef.current;
          const spotlightHeader = headerRef.current;
          const titlesEl = titlesRef.current;
          const bgWrapper = bgWrapperRef.current;
          const bgImg = bgImgRef.current;

          if (
            !titlesContainerEl ||
            !spotlightHeader ||
            !titlesEl ||
            !bgWrapper ||
            !bgImg
          ) {
            return;
          }

          if (progress <= 0.2) {
            const animationProgress = progress / 0.2;

            const moveDistance = window.innerWidth * 0.6;
            if (intro0) gsap.set(intro0, { x: -animationProgress * moveDistance });
            if (intro1) gsap.set(intro1, { x: animationProgress * moveDistance });

            gsap.set(titlesContainerEl, { opacity: 1 });

            gsap.set(bgWrapper, { transform: `scale(${animationProgress})` });
            gsap.set(bgImg, {
              transform: `scale(${1.5 - animationProgress * 0.5})`,
            });

            for (let i = 0; i < spotlightItems.length; i++) {
              const img = imageWrapperRefs.current[i];
              if (img) gsap.set(img, { opacity: 0 });
            }
            spotlightHeader.style.opacity = "0";
            gsap.set(titlesContainerEl, {
              "--before-opacity": "0",
              "--after-opacity": "0",
            });
          } else if (progress > 0.2 && progress <= 0.25) {
            gsap.set(bgWrapper, { transform: "scale(1)" });
            gsap.set(bgImg, { transform: "scale(1)" });

            if (intro0) gsap.set(intro0, { opacity: 0 });
            if (intro1) gsap.set(intro1, { opacity: 0 });

            for (let i = 0; i < spotlightItems.length; i++) {
              const img = imageWrapperRefs.current[i];
              if (img) gsap.set(img, { opacity: 0 });
            }
            spotlightHeader.style.opacity = "1";
            gsap.set(titlesContainerEl, {
              "--before-opacity": "1",
              "--after-opacity": "1",
            });
          } else if (progress > 0.25 && progress <= 0.95) {
            gsap.set(bgWrapper, { transform: "scale(1)" });
            gsap.set(bgImg, { transform: "scale(1)" });

            if (intro0) gsap.set(intro0, { opacity: 0 });
            if (intro1) gsap.set(intro1, { opacity: 0 });

            spotlightHeader.style.opacity = "1";
            gsap.set(titlesContainerEl, {
              "--before-opacity": "1",
              "--after-opacity": "1",
            });

            const switchProgress = (progress - 0.25) / 0.7;
            const imageTimelineProgress = switchProgress * timelineLength;
            const viewportHeight = window.innerHeight;
            const titlesContainerHeight = titlesEl.scrollHeight;
            const startPosition = viewportHeight;
            const targetPosition = -titlesContainerHeight;
            const totalDistance = startPosition - targetPosition;
            const currentY = startPosition - switchProgress * totalDistance;

            gsap.set(titlesEl, { transform: `translateY(${currentY}px)` });

            for (let i = 0; i < spotlightItems.length; i++) {
              const img = imageWrapperRefs.current[i];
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

            for (let i = 0; i < spotlightItems.length; i++) {
              const title = titleRefs.current[i];
              if (!title) continue;

              const titleRect = title.getBoundingClientRect();
              const titleCenter = titleRect.top + titleRect.height / 2;
              const distanceFromCenter = Math.abs(titleCenter - viewportMiddle);

              if (distanceFromCenter < closestDistance) {
                closestDistance = distanceFromCenter;
                closestIndex = i;
              }
            }

            if (closestIndex !== currentActiveIndex) {
              const prevTitle = titleRefs.current[currentActiveIndex];
              const nextTitle = titleRefs.current[closestIndex];
              if (prevTitle) prevTitle.style.opacity = "0.25";
              if (nextTitle) nextTitle.style.opacity = "1";

              bgImg.src = spotlightItems[closestIndex]?.img ?? spotlightItems[0].img;
              currentActiveIndex = closestIndex;
            }
          } else if (progress > 0.95) {
            spotlightHeader.style.opacity = "0";
            gsap.set(titlesContainerEl, {
              "--before-opacity": "0",
              "--after-opacity": "0",
            });
            imageWrapperRefs.current.forEach((img) => {
              if (img) gsap.set(img, { opacity: 0 });
            });
          }
        },
      });

      return () => st.kill();
    }, rootRef);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <section className="intro">
        <h1>A curated series of surreal frames.</h1>
      </section>

      <section ref={rootRef} className="spotlight">
        <div className="spotlight-intro-text-wrapper">
          <div
            ref={(el) => {
              introTextRefs.current[0] = el;
            }}
            className="spotlight-intro-text"
          >
            <p>Beneath</p>
          </div>
          <div
            ref={(el) => {
              introTextRefs.current[1] = el;
            }}
            className="spotlight-intro-text"
          >
            <p>Beyond</p>
          </div>
        </div>

        <div ref={bgWrapperRef} className="spotlight-bg-img">
          <img ref={bgImgRef} src="/img_1.jpg" alt="" />
        </div>

        <div ref={titlesContainerRef} className="spotlight-titles-container">
          <div ref={titlesRef} className="spotlight-titles">
            {spotlightItems.map((item, index) => (
              <h1
                key={item.name}
                ref={(el) => {
                  titleRefs.current[index] = el;
                }}
                style={{ opacity: index === 0 ? 1 : 0.25 }}
              >
                {item.name}
              </h1>
            ))}
          </div>
        </div>

        <div ref={imagesContainerRef} className="spotlight-images">
          {spotlightItems.map((item, index) => (
            <div
              key={item.img}
              className="spotlight-img"
              ref={(el) => {
                imageWrapperRefs.current[index] = el;
              }}
            >
              <img src={item.img} alt="" />
            </div>
          ))}
        </div>

        <div ref={headerRef} className="spotlight-header">
          <p>Discover</p>
        </div>
      </section>

      <section className="outro">
        <h1>Moments in still motion.</h1>
      </section>
    </>
  );
};

export default App;
