import { useEffect, useRef } from "react";

function hexToRgb(hex) {
  let clean = hex.replace("#", "");
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const value = parseInt(clean, 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

const Particles = ({
  className = "",
  quantity = 120,
  staticity = 40,
  ease = 80,
  size = 0.55,
  color = "#ffffff",
}) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const rgb = hexToRgb(color);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;
    let width = 0;
    let height = 0;
    let circles = [];
    const mouse = { x: 0, y: 0 };

    const getQuantity = () => {
      if (window.innerWidth < 640) return Math.min(quantity, 55);
      if (window.innerWidth < 1024) return Math.min(quantity, 95);
      return quantity;
    };

    const createCircle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      translateX: 0,
      translateY: 0,
      size: Math.random() * 1.1 + size,
      alpha: 0,
      targetAlpha: parseFloat((Math.random() * 0.45 + 0.08).toFixed(2)),
      dx: (Math.random() - 0.5) * 0.08,
      dy: (Math.random() - 0.5) * 0.08,
      magnetism: 0.2 + Math.random() * 2.5,
    });

    const resize = () => {
      width = container.offsetWidth;
      height = container.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = getQuantity();
      circles = Array.from({ length: count }, createCircle);

      if (prefersReducedMotion) {
        drawStatic();
      }
    };

    const drawCircle = (circle) => {
      ctx.save();
      ctx.translate(circle.translateX, circle.translateY);
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${circle.alpha})`;
      ctx.fill();
      ctx.restore();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      circles.forEach((circle) => {
        circle.alpha = circle.targetAlpha;
        drawCircle(circle);
      });
    };

    const remapValue = (value, start1, end1, start2, end2) => {
      const remapped =
        ((value - start1) * (end2 - start2)) / (end1 - start1) + start2;
      return remapped > 0 ? remapped : 0;
    };

    const animate = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < circles.length; i++) {
        const circle = circles[i];
        const closestEdge = Math.min(
          circle.x + circle.translateX - circle.size,
          width - circle.x - circle.translateX - circle.size,
          circle.y + circle.translateY - circle.size,
          height - circle.y - circle.translateY - circle.size
        );
        const edgeFactor = remapValue(closestEdge, 0, 32, 0, 1);

        if (edgeFactor > 1) {
          circle.alpha = Math.min(circle.alpha + 0.01, circle.targetAlpha);
        } else {
          circle.alpha = circle.targetAlpha * edgeFactor;
        }

        circle.x += circle.dx;
        circle.y += circle.dy;
        circle.translateX +=
          (mouse.x / (staticity / circle.magnetism) - circle.translateX) / ease;
        circle.translateY +=
          (mouse.y / (staticity / circle.magnetism) - circle.translateY) / ease;

        if (
          circle.x < -circle.size ||
          circle.x > width + circle.size ||
          circle.y < -circle.size ||
          circle.y > height + circle.size
        ) {
          circles[i] = createCircle();
        } else {
          drawCircle(circle);
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handleMouseMove = (event) => {
      if (prefersReducedMotion) return;
      mouse.x = event.clientX - width / 2;
      mouse.y = event.clientY - height / 2;
    };

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    };

    resize();
    if (!prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      animate();
    }
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(resizeTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [color, ease, quantity, size, staticity]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none fixed inset-0 z-0 ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
};

export default Particles;
