import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

const HOLD_MS = 2400; // how long each logo stays in front
const PERSPECTIVE = 1000;
const DRAG_START = 6; // px of movement before a press counts as a drag

const mod = (n, m) => ((n % m) + m) % m;

// Logos orbit on a tilted ring. The front one is named below; drag, click or tab to bring another forward.
const BrandCarousel = ({ brands }) => {
  const count = brands.length;
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  // pos and target are measured in brands: 2 means the third brand is in front.
  const motion = useRef({ pos: 0, target: 0, heldSince: 0, hovered: false, drag: null, dragged: false });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    const m = motion.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;

    const draw = () => {
      const size = cardRefs.current[0].offsetWidth;
      const radiusX = Math.min((stage.offsetWidth - size * 0.6) / 2, 470);
      const depth = size * 3.2;
      cardRefs.current.forEach((card, i) => {
        const angle = ((i - m.pos) * 2 * Math.PI) / count;
        // Pull the near side logos in a little so the ones behind them stay visible.
        const x = Math.sin(angle - 0.25 * Math.sin(angle));
        const back = (1 - Math.cos(angle)) / 2; // 0 in front, 1 at the back
        const z = -back * depth;
        // Undo the perspective shrink on x, so the ring keeps its full width.
        const left = x * radiusX * (1 - z / PERSPECTIVE);
        card.style.transform = `translate3d(${left}px, ${-back * size * 0.6}px, ${z}px) rotateY(${x * 38}deg)`;
        card.style.filter = `brightness(${1 - back * 0.7})`;
        card.style.zIndex = Math.round((1 - back) * 100);
      });
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.25);
      last = now;
      if (m.hovered || m.drag || stage.contains(document.activeElement)) m.heldSince = now;
      // Visitors who ask for reduced motion turn it themselves; it never spins on its own.
      if (!reduced.matches && now - m.heldSince > HOLD_MS) {
        m.target = Math.round(m.target) + 1;
        m.heldSince = now;
      }
      const ease = 1 - Math.exp(-dt * (m.drag ? 18 : 4.5));
      m.pos += (m.target - m.pos) * ease;
      draw();
      setActive(mod(Math.round(m.pos), count));
      frame = requestAnimationFrame(tick);
    };

    draw();
    // Only animate while the carousel is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = m.heldSince = performance.now();
      frame = requestAnimationFrame(tick);
    });
    observer.observe(stage);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count]);

  // Turn the short way round to bring a brand to the front.
  const bringForward = (index) => {
    const m = motion.current;
    const from = Math.round(m.target);
    const steps = mod(index - from, count);
    m.target = from + (steps > count / 2 ? steps - count : steps);
  };

  const onPointerDown = (e) => {
    const m = motion.current;
    m.dragged = false;
    if (e.button === 0) m.drag = { startX: e.clientX, startTarget: m.target };
  };

  const onPointerMove = (e) => {
    const m = motion.current;
    if (!m.drag) return;
    const moved = e.clientX - m.drag.startX;
    if (!m.dragged) {
      if (Math.abs(moved) < DRAG_START) return;
      m.dragged = true;
      stageRef.current.setPointerCapture(e.pointerId);
    }
    m.target = m.drag.startTarget - (moved / stageRef.current.offsetWidth) * 4;
  };

  const endDrag = () => {
    const m = motion.current;
    if (!m.drag) return;
    m.drag = null;
    m.target = Math.round(m.target);
  };

  const onCardClick = (e, index) => {
    // Drop focus after a mouse or touch click, so no outline lingers and the ring keeps turning.
    if (e.detail > 0) e.currentTarget.blur();
    if (motion.current.dragged) {
      e.preventDefault();
    } else if (index !== active) {
      e.preventDefault();
      bringForward(index);
    }
  };

  const brand = brands[active];

  return (
    <div>
      <div
        ref={stageRef}
        role="group"
        aria-label="Brands I have worked with"
        className="relative h-[210px] sm:h-[320px] overflow-hidden select-none touch-pan-y"
        style={{ perspective: `${PERSPECTIVE}px`, perspectiveOrigin: "50% 40%" }}
        onPointerEnter={(e) => { motion.current.hovered = e.pointerType === "mouse"; }}
        onPointerLeave={() => { motion.current.hovered = false; if (!motion.current.dragged) endDrag(); }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {brands.map((b, i) => (
          <a
            key={b.name}
            ref={(el) => { cardRefs.current[i] = el; }}
            href={b.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${b.name} on Instagram`}
            draggable={false}
            onClick={(e) => onCardClick(e, i)}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && bringForward(i)}
            className="absolute bottom-4 sm:bottom-6 left-1/2 w-28 h-28 sm:w-48 sm:h-48 -ml-14 sm:-ml-24 rounded-2xl overflow-hidden bg-zinc-800 ring-1 ring-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
          >
            <img src={b.img} alt="" draggable={false} className="w-full h-full object-cover" />
          </a>
        ))}
      </div>

      <a
        key={brand.name}
        href={brand.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        className="group block w-fit mx-auto mt-2 sm:mt-4 text-center animate-fade-in"
      >
        <span className="flex items-center justify-center gap-2 text-lg sm:text-2xl font-semibold text-white">
          {brand.name}
          <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-violet-400 transition-colors" aria-hidden="true" />
        </span>
        <span className="block mt-1 text-sm text-zinc-400">{brand.category}</span>
      </a>
    </div>
  );
};

export default BrandCarousel;
