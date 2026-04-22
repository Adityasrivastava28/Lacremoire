import { useRef, useState, useEffect, useCallback } from "react";
import styles from "./CakeSlider.module.css";

const CAKES = [
  { id:0, index:"0000", name:"New York Classic", price:"₹3,040", tag:"Bestseller", emoji:"🏙️", bg:"#F5E6C8", accent:"#C9843A", desc:"The original. The irreplaceable.", image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80" },
  { id:1, index:"0001", name:"Strawberry Cloud", price:"₹3,360", tag:"Seasonal", emoji:"🍓", bg:"#FADADD", accent:"#C0395A", desc:"Summer in every single bite.", image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80" },
  { id:2, index:"0002", name:"Midnight Espresso", price:"₹3,600", tag:"Dark & Bold", emoji:"☕", bg:"#2C1A0E", accent:"#D4A96A", desc:"For those who take indulgence seriously.", image:"https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=800&q=80" },
  { id:3, index:"0003", name:"Lemon Séville", price:"₹3,200", tag:"Citrus", emoji:"🍋", bg:"#FFFACD", accent:"#E2A800", desc:"Tart. Radiant. Alive.", image:"https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=800&q=80" },
  { id:4, index:"0004", name:"Matcha Zen", price:"₹3,520", tag:"Japanese", emoji:"🍵", bg:"#C8E6C9", accent:"#2D6A4F", desc:"Calm, complex, unforgettable.", image:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80" },
  { id:5, index:"0005", name:"Caramel Noir", price:"₹3,680", tag:"Signature", emoji:"🍮", bg:"#3D2B1F", accent:"#F4A261", desc:"Pure theater on a plate.", image:"https://images.unsplash.com/photo-1559622214-f8a9850965bb?w=800&q=80" },
];

const LERP  = (a, b, t) => a + (b - a) * t;
const CLAMP = (v, mn, mx) => Math.min(Math.max(v, mn), mx);

export default function CakeSlider() {
  const trackRef    = useRef(null);
  const viewportRef = useRef(null);
  const rafRef      = useRef(null);
  const popRafRef   = useRef(null);

  // slider physics
  const isDragging  = useRef(false);
  const startX      = useRef(0);
  const scrollStart = useRef(0);
  const velocity    = useRef(0);
  const lastX       = useRef(0);
  const currentX    = useRef(0);
  const targetX     = useRef(0);
  const lastTime    = useRef(0);

  // pop-up 3D physics
  const popDragging  = useRef(false);
  const popLastX     = useRef(0);
  const popLastY     = useRef(0);
  const popRotX      = useRef(0);
  const popRotY      = useRef(0);
  const popVX        = useRef(0);
  const popVY        = useRef(0);
  const popTargetX   = useRef(0);
  const popTargetY   = useRef(0);
  const autoRotate   = useRef(true);
  const autoAngle    = useRef(0);
  const popCardRef   = useRef(null);

  const [active,   setActive]   = useState(0);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [popOpen,  setPopOpen]  = useState(false);
  const [popIdx,   setPopIdx]   = useState(0);
  const [popGrab,  setPopGrab]  = useState(false);

  const slideWidth = useCallback(() => {
    if (!trackRef.current) return 0;
    return trackRef.current.offsetWidth / 1.4 + 22;
  }, []);

  // ── Slider animation loop ──────────────────────────
  const animate = useCallback((time) => {
    const dt = Math.min(time - lastTime.current, 50);
    lastTime.current = time;
    const track = trackRef.current;
    if (!track) return;

    const sw = slideWidth();
    const ms = sw * (CAKES.length - 1);

    if (!isDragging.current) {
      targetX.current += velocity.current * (dt / 16);
      velocity.current *= 0.86;

      if (Math.abs(velocity.current) < 0.5) {
        velocity.current = 0;
        const nearest = CLAMP(Math.round(-targetX.current / sw), 0, CAKES.length - 1);
        targetX.current = LERP(targetX.current, -nearest * sw, 0.09);
        const idx = CLAMP(Math.round(-targetX.current / sw), 0, CAKES.length - 1);
        setActive(idx);
      }
    }

    targetX.current = CLAMP(targetX.current, -ms, 0);
    currentX.current = LERP(currentX.current, targetX.current, 0.075);
    track.style.transform = `translateX(${currentX.current}px)`;
    setProgress(-currentX.current / ms);

    rafRef.current = requestAnimationFrame(animate);
  }, [slideWidth]);

  useEffect(() => {
    lastTime.current = performance.now();
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  // ── Slider pointer events ──────────────────────────
  const onPointerDown = (e) => {
    isDragging.current  = true;
    startX.current      = e.clientX;
    scrollStart.current = targetX.current;
    lastX.current       = e.clientX;
    velocity.current    = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - startX.current;
    velocity.current = (e.clientX - lastX.current) * 0.6;
    lastX.current    = e.clientX;
    targetX.current  = scrollStart.current + dx * 1.1;
  };
  const onPointerUp = () => {
    isDragging.current = false;
    setDragging(false);
  };

  const goTo = (idx) => {
    const sw = slideWidth();
    targetX.current  = -idx * sw;
    velocity.current = 0;
    setActive(idx);
  };

  // ── Pop-up open / close ────────────────────────────
  const openPop = (idx) => {
    setPopIdx(idx);
    popRotX.current   = 0; popRotY.current   = 0;
    popTargetX.current = 0; popTargetY.current = 0;
    popVX.current     = 0; popVY.current     = 0;
    autoRotate.current = true;
    autoAngle.current  = 0;
    setPopOpen(true);
  };
  const closePop = () => {
    setPopOpen(false);
    cancelAnimationFrame(popRafRef.current);
  };

  // ── Pop-up animation loop ──────────────────────────
  useEffect(() => {
    if (!popOpen) return;
    const loop = () => {
      if (autoRotate.current && !popDragging.current) {
        autoAngle.current  += 0.4;
        popTargetY.current  = autoAngle.current;
        popTargetX.current  = Math.sin(autoAngle.current * 0.017) * 8;
      }
      if (!popDragging.current) {
        popVX.current += (popTargetX.current - popRotX.current) * 0.08;
        popVY.current += (popTargetY.current - popRotY.current) * 0.08;
        popVX.current *= 0.82;
        popVY.current *= 0.82;
        popRotX.current += popVX.current;
        popRotY.current += popVY.current;
      }
      if (popCardRef.current) {
        popCardRef.current.style.transform =
          `rotateX(${-popRotX.current * 0.5}deg) rotateY(${popRotY.current}deg)`;
      }
      popRafRef.current = requestAnimationFrame(loop);
    };
    popRafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(popRafRef.current);
  }, [popOpen]);

  // ── Pop-up drag ────────────────────────────────────
  const onPopDown = (e) => {
    popDragging.current = true;
    autoRotate.current  = false;
    popLastX.current    = e.clientX;
    popLastY.current    = e.clientY;
    setPopGrab(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    e.stopPropagation();
  };
  const onPopMove = (e) => {
    if (!popDragging.current) return;
    const dx = e.clientX - popLastX.current;
    const dy = e.clientY - popLastY.current;
    popLastX.current = e.clientX;
    popLastY.current = e.clientY;
    popVY.current += dx * 0.45;
    popVX.current += dy * 0.45;
    popRotY.current += dx * 0.45;
    popRotX.current  = CLAMP(popRotX.current + dy * 0.45, -35, 35);
  };
  const onPopUp = () => {
    popDragging.current = false;
    setPopGrab(false);
    setTimeout(() => {
      autoRotate.current = true;
      autoAngle.current  = popRotY.current;
    }, 1500);
  };

  const cake    = CAKES[active];
  const popCake = CAKES[popIdx];

  return (
    <section className={styles.section}>

      {/* Header */}
      <div className={styles.header}>
        <div>
          <span className={styles.label}>Drag to Explore</span>
          <h2 className={styles.title}>Our <em>Collection</em></h2>
        </div>
        <div className={styles.counter}>
          <span className={styles.activeIndex}>{String(active).padStart(2,"0")}</span>
          <span className={styles.totalIndex}>/ {String(CAKES.length - 1).padStart(2,"0")}</span>
        </div>
      </div>

      {/* Slider */}
      <div className={styles.scene}>
        <div
          ref={viewportRef}
          className={`${styles.viewport} ${dragging ? styles.grabbing : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          <div className={styles.track} ref={trackRef}>
            {CAKES.map((c, i) => (
              <div
                key={c.id}
                className={[
                  styles.slide,
                  i === active         ? styles.slideActive : "",
                  i === active - 1     ? styles.slidePrev   : "",
                  i === active + 1     ? styles.slideNext   : "",
                ].join(" ")}
                onClick={() => {
                  if (isDragging.current) return;
                  if (i !== active) goTo(i);
                  else openPop(i);
                }}
              >
                <div className={styles.slideImg}>
                  <img
                    src={c.image} alt={c.name} draggable={false}
                    style={{
                      transform: `translateX(${(i - active) * -20}px) scale(${i === active ? 1.05 : 1})`,
                    }}
                  />
                  <div
                    className={styles.slideImgOverlay}
                    style={{ background: `linear-gradient(to top, ${c.bg}cc, transparent 60%)` }}
                  />
                  <span className={styles.slideTag}>{c.tag}</span>
                  <span className={styles.slideNum}>{c.index}</span>
                  {i === active && (
                    <button
                      className={styles.expandBtn}
                      onClick={(e) => { e.stopPropagation(); openPop(i); }}
                    >⤢</button>
                  )}
                </div>
                <div
                  className={styles.slideInfo}
                  style={{ background: i === active ? "#1A0A00" : "#fff" }}
                >
                  <div className={styles.slideName} style={{ color: i === active ? "#F5E6C8" : "#1A0A00" }}>
                    "{c.name}"
                  </div>
                  <div className={styles.slideDesc} style={{ color: i === active ? "#A0896D" : "#7A5C44" }}>
                    {c.desc}
                  </div>
                  <div className={styles.slideFooter}>
                    <span className={styles.slidePrice} style={{ color: c.accent }}>{c.price}</span>
                    {i === active && (
                      <button className={styles.slideBtn} style={{ background: c.accent, color: "#1A0A00" }}>
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className={styles.progressWrap}>
        <div className={styles.progressBar} style={{ width: `${progress * 100}%` }} />
      </div>

      {/* Dots */}
      <div className={styles.dots}>
        {CAKES.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      {/* Strip */}
      <div className={styles.activeInfo}>
        <div className={styles.activeEmoji}>{cake.emoji}</div>
        <div>
          <div className={styles.activeName}>{cake.name}</div>
          <div className={styles.activePrice}>{cake.price}</div>
        </div>
        <div className={styles.activeDesc}>{cake.desc}</div>
      </div>

      {/* 360° Pop-up */}
      {popOpen && (
        <div
          className={styles.backdrop}
          onClick={(e) => { if (e.target === e.currentTarget) closePop(); }}
        >
          <div style={{ perspective: "1000px", perspectiveOrigin: "50% 40%" }}>
            <div
              ref={popCardRef}
              className={`${styles.popCard} ${popGrab ? styles.popGrabbing : ""}`}
              style={{ transformStyle: "preserve-3d" }}
              onPointerDown={onPopDown}
              onPointerMove={onPopMove}
              onPointerUp={onPopUp}
              onPointerLeave={onPopUp}
            >
              <button className={styles.popClose} onClick={closePop}>✕</button>
              <img className={styles.popImg} src={popCake.image} alt={popCake.name} draggable={false} />
              <div className={styles.popInfo}>
                <div className={styles.popName}>"{popCake.name}"</div>
                <div className={styles.popDesc}>{popCake.desc}</div>
                <div className={styles.popFooter}>
                  <span className={styles.popPrice} style={{ color: popCake.accent }}>{popCake.price}</span>
                  <button className={styles.popBtn} style={{ background: popCake.accent, color: "#1A0A00" }}>
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className={styles.popHint}>Drag to rotate 360°</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
