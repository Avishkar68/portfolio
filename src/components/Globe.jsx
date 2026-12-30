import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";

const DEFAULT_GLOBE_CONFIG = {
  phi: 0,
  theta: 0.28,
  dark: 1,
  diffuse: 1.15,
  mapSamples: 14000,
  mapBrightness: 5.5,
  baseColor: [0.18, 0.18, 0.18],
  markerColor: [255 / 255, 148 / 255, 81 / 255],
  glowColor: [0.14, 0.14, 0.14],
  markers: [
    // Mumbai / India (primary)
    { location: [19.076, 72.8777], size: 0.1 },
    // International hubs
    { location: [51.5072, -0.1276], size: 0.05 }, // London
    { location: [40.7128, -74.006], size: 0.06 }, // New York
    { location: [37.7749, -122.4194], size: 0.05 }, // San Francisco
    { location: [25.2048, 55.2708], size: 0.05 }, // Dubai
    { location: [1.3521, 103.8198], size: 0.05 }, // Singapore
    { location: [35.6762, 139.6503], size: 0.04 }, // Tokyo
    { location: [-33.8688, 151.2093], size: 0.04 }, // Sydney
    { location: [52.52, 13.405], size: 0.04 }, // Berlin
  ],
};

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function GlobeFallback() {
  return (
    <div
      className="relative flex aspect-square w-full max-w-[440px] items-center justify-center rounded-full border border-border bg-surface/60"
      aria-label="Stylised globe representing worldwide availability from India"
    >
      <svg
        viewBox="0 0 240 240"
        className="h-full w-full p-6 text-border-strong"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="120" cy="120" r="98" stroke="currentColor" strokeWidth="1" />
        <ellipse
          cx="120"
          cy="120"
          rx="42"
          ry="98"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="3 4"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="74"
          ry="98"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <line
          x1="22"
          y1="120"
          x2="218"
          y2="120"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <ellipse
          cx="120"
          cy="82"
          rx="89"
          ry="18"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="3 4"
        />
        <ellipse
          cx="120"
          cy="158"
          rx="89"
          ry="18"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="3 4"
        />
        {/* India marker */}
        <circle cx="152" cy="108" r="5" fill="#FF9451" />
        <circle
          cx="152"
          cy="108"
          r="12"
          stroke="#FF9451"
          strokeWidth="0.8"
          strokeOpacity="0.45"
        />
        {/* Subtle global dots */}
        <circle cx="72" cy="96" r="2.2" fill="#F5F5F5" fillOpacity="0.6" />
        <circle cx="114" cy="88" r="2.2" fill="#F5F5F5" fillOpacity="0.6" />
        <circle cx="176" cy="134" r="2.2" fill="#F5F5F5" fillOpacity="0.5" />
      </svg>
    </div>
  );
}

export function Globe({ className = "", config = DEFAULT_GLOBE_CONFIG }) {
  const canvasRef = useRef(null);
  const pointerInteracting = useRef(null);
  const pointerMovement = useRef(0);
  const phiRef = useRef(4.2); // Starts oriented near India/EMEA
  const rRef = useRef(0);
  const widthRef = useRef(0);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!canUseWebGL()) {
      setWebglError(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handleResize = () => {
      if (canvasRef.current) {
        widthRef.current = canvasRef.current.offsetWidth || 440;
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    let globe;
    try {
      globe = createGlobe(canvas, {
        ...config,
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: widthRef.current * 2,
        height: widthRef.current * 2,
        onRender: (state) => {
          if (pointerInteracting.current === null && !prefersReducedMotion) {
            phiRef.current += 0.0038;
          }
          state.phi = phiRef.current + rRef.current;
          state.width = widthRef.current * 2;
          state.height = widthRef.current * 2;
        },
      });
    } catch {
      setWebglError(true);
      window.removeEventListener("resize", handleResize);
      return;
    }

    const timer = window.setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = "1";
      }
    }, 50);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
      if (globe) globe.destroy();
    };
  }, [config]);

  const onPointerDown = (e) => {
    pointerInteracting.current = e.clientX - pointerMovement.current;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "grabbing";
    }
  };

  const onPointerUp = () => {
    pointerInteracting.current = null;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "grab";
    }
  };

  const onPointerMove = (clientX) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      pointerMovement.current = delta;
      rRef.current = delta / 200;
    }
  };

  if (webglError) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <GlobeFallback />
      </div>
    );
  }

  return (
    <div
      className={`relative mx-auto aspect-square w-full ${className || "max-w-[420px]"}`}
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D globe showing India and global availability. Drag to rotate."
        role="img"
        className="h-full w-full cursor-grab opacity-0 transition-opacity duration-700"
        style={{ contain: "layout paint size" }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onPointerCancel={onPointerUp}
        onMouseMove={(e) => onPointerMove(e.clientX)}
        onTouchMove={(e) => {
          if (e.touches[0]) onPointerMove(e.touches[0].clientX);
        }}
      />
    </div>
  );
}

export default Globe;
