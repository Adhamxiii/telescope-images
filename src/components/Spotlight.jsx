export function Spotlight({
  rootRef,
  titlesRef,
  titlesContainerRef,
  headerRef,
  introTextRefs,
  titleRefs,
  imageWrapperRefs,
  bgWrapperRef,
  bgImgRef,
  items,
}) {
  return (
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
        <img ref={bgImgRef} src={items[0]?.img} alt="" />
      </div>

      <div ref={titlesContainerRef} className="spotlight-titles-container">
        <div ref={titlesRef} className="spotlight-titles">
          {items.map((item, index) => (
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

      <div className="spotlight-images">
        {items.map((item, index) => (
          <div
            key={item.img}
            className="spotlight-img"
            ref={(el) => {
              imageWrapperRefs.current[index] = el;
            }}
          >
            <img src={item.img} alt="" loading="lazy" />
          </div>
        ))}
      </div>

      <div ref={headerRef} className="spotlight-header">
        <p>Discover</p>
      </div>
    </section>
  );
}
