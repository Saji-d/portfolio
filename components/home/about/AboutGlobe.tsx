"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import Globe, { type GlobeMethods } from "react-globe.gl";
import { MeshBasicMaterial, type Mesh, type Object3D } from "three";
import RocketExhaust from "@/components/home/about/RocketExhaust";
import { GLOBE_ARCS, GLOBE_LOCATIONS, type GlobeLocation } from "@/data/globe";

// A true night Earth (NASA "Earth at night", public domain, recoloured): near-black oceans, dark land, glowing
// blue coastlines and golden city lights. Same texture as the World Bridge hero globe.
const EARTH_NIGHT = "/images/globe/earth-night.webp";

interface GlobePalette {
  ocean: string;
  land: string;
  landSide: string;
  stroke: string;
  atmosphere: string;
  graticule: string;
  marker: string;
  markerHome: string;
  label: string;
  labelBg: string;
  labelBorder: string;
  arcFrom: string;
  arcTo: string;
}

const PALETTE: GlobePalette = {
  ocean: "#020814",
  land: "transparent",
  landSide: "transparent",
  stroke: "transparent",
  atmosphere: "#3a8dff",
  graticule: "transparent",
  marker: "#ffb066",
  markerHome: "#ff861f",
  label: "rgba(255, 255, 255, 0.95)",
  labelBg: "rgba(4, 18, 40, 0.8)",
  labelBorder: "rgba(255, 180, 100, 0.55)",
  arcFrom: "rgba(255, 134, 31, 0.95)",
  arcTo: "rgba(255, 196, 130, 0.95)",
};

/**
 * The texture is shown unlit (it already carries the night), then the shader adds what the World Bridge globe
 * has: gentle shading toward the limb, an electric-blue rim, and a warm sunrise catching the upper-right edge.
 * Rim and sunrise are in view space, so they stay put while the Earth turns under them.
 */
function nightMaterial() {
  const m = new MeshBasicMaterial({ color: 0xffffff });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vN;\nvarying vec3 vV;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvN = normalize(normalMatrix * normal);\nvV = normalize(-mvPosition.xyz);");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vN;\nvarying vec3 vV;")
      .replace(
        "#include <opaque_fragment>",
        `#include <opaque_fragment>
        // work in display colours (as the 2D World Bridge globe does), then hand back linear colour to three.js
        vec3 c = pow(gl_FragColor.rgb, vec3(1.0 / 2.2));
        vec3 n = normalize(vN);
        float z = clamp(dot(n, normalize(vV)), 0.0, 1.0);
        float lit = max(0.0, dot(n, normalize(vec3(0.5, 0.62, 0.6))));
        c *= (0.78 + 0.32 * lit) * (0.66 + 0.34 * sqrt(z));
        float rim = pow(1.0 - z, 4.0) * (0.5 + 0.9 * lit);
        c += vec3(40.0, 140.0, 255.0) / 255.0 * rim;
        float sun = pow(max(0.0, dot(normalize(n.xy + 1e-4), normalize(vec2(0.5, 0.87)))), 6.0);
        c += vec3(1.0, 0.62, 0.28) * pow(1.0 - z, 3.0) * sun * 0.9;
        gl_FragColor.rgb = pow(min(c, 1.0), vec3(2.2));`
      );
  };
  return m;
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, size };
}

function buildMarkerElement(
  loc: GlobeLocation,
  isSelected: boolean,
  palette: GlobePalette,
  onSelect: (id: string) => void
) {
  const dotColor = loc.home ? palette.markerHome : palette.marker;

  // A zero-size anchor sits exactly on the place: the dot is centred on it and the name tag hangs beside it,
  // as on the World Bridge globe, so the label stays pinned to its point while the globe turns.
  const wrap = document.createElement("div");
  wrap.className = "about-globe-marker group relative cursor-pointer select-none";
  wrap.style.width = "0px";
  wrap.style.height = "0px";
  wrap.style.pointerEvents = "auto";
  wrap.style.transition = "opacity 0.35s ease";
  wrap.style.setProperty("--marker-glow", dotColor);
  wrap.setAttribute("role", "button");
  wrap.setAttribute("aria-label", `${loc.label}, ${loc.initialSublabel ?? loc.sublabel}`);
  wrap.setAttribute("tabindex", "0");

  const size = isSelected ? 12 : loc.home ? 10 : 8;
  const dotWrap = document.createElement("span");
  dotWrap.className = "absolute flex";
  dotWrap.style.width = dotWrap.style.height = `${size}px`;
  dotWrap.style.left = dotWrap.style.top = `${-size / 2}px`;

  const ping = document.createElement("span");
  ping.className = `absolute inline-flex h-full w-full rounded-full opacity-60 ${isSelected ? "animate-ping" : ""}`;
  ping.style.backgroundColor = dotColor;

  const dot = document.createElement("span");
  dot.className = "marker-dot relative inline-flex h-full w-full rounded-full";
  dot.style.backgroundColor = "#fff6e6";
  dot.style.boxShadow = `0 0 0 2px ${dotColor}, 0 0 ${isSelected ? 18 : 12}px ${dotColor}`;

  dotWrap.appendChild(ping);
  dotWrap.appendChild(dot);

  const tag = document.createElement("span");
  tag.className =
    "absolute whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[0.5625rem] font-semibold uppercase tracking-wider backdrop-blur-md transition-transform duration-300 group-hover:scale-105";
  tag.textContent = loc.label;
  tag.style.left = "12px";
  tag.style.top = "0";
  tag.style.transform = "translateY(-120%)";
  tag.style.transformOrigin = "left bottom";
  tag.style.color = palette.label;
  tag.style.backgroundColor = palette.labelBg;
  tag.style.borderColor = isSelected || loc.home ? dotColor : palette.labelBorder;

  wrap.appendChild(dotWrap);
  wrap.appendChild(tag);

  const select = () => onSelect(loc.id);
  wrap.addEventListener("click", (e) => {
    e.stopPropagation();
    select();
  });
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select();
    }
  });

  return wrap;
}

// The cursor hotspot sits near the nose; the engine/fins sit this many
// pixels below it in the SVG. RocketExhaust uses the same distance to anchor
// the thruster at the nozzle rather than at the raw pointer position.
const ROCKET_ENGINE_OFFSET_Y = 19;

function buildRocketCursor(color: string) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="30" viewBox="0 0 22 30">` +
    `<path d="M11 1C15.5 5.5 17 12 16.5 18H5.5C5 12 6.5 5.5 11 1Z" fill="${color}"/>` +
    `<rect x="8.3" y="18" width="5.4" height="4.5" rx="1" fill="${color}"/>` +
    `<path d="M5.5 15L1 22L6.3 19.3Z" fill="${color}"/>` +
    `<path d="M16.5 15L21 22L15.7 19.3Z" fill="${color}"/>` +
    `<circle cx="11" cy="9.5" r="2" fill="#080812" fill-opacity="0.5"/>` +
    `</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 11 4, grab`;
}

/** Anisotropic filtering on every texture in the scene; the Earth map may still be loading, so retry briefly. */
function sharpenTextures(scene: Object3D, level: number, tries = 20) {
  let found = false;
  scene.traverse((o) => {
    const mat = (o as Mesh).material as MeshBasicMaterial | undefined;
    if (mat && !Array.isArray(mat) && mat.map) {
      mat.map.anisotropy = level;
      mat.map.needsUpdate = true;
      found = true;
    }
  });
  if (!found && tries > 0) setTimeout(() => sharpenTextures(scene, level, tries - 1), 250);
}

interface AboutGlobeProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function AboutGlobe({ selectedId, onSelect }: AboutGlobeProps) {
  const palette = PALETTE;
  const reducedMotion = useReducedMotion();
  const { ref: containerRef, size } = useElementSize<HTMLDivElement>();
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isReady = useRef(false);
  const isDraggingGlobe = useRef(false);
  const hoverRaf = useRef<number | null>(null);
  // Mirrors the cursor's on-globe state for RocketExhaust, which needs it on
  // every pointermove and shouldn't re-render this component to get it.
  const overGlobeRef = useRef(false);
  const [booted, setBooted] = useState(false);

  const rocketCursor = useMemo(
    () => buildRocketCursor(palette.marker),
    [palette.marker]
  );

  // Proper hit-testing: raycasts against the actual rendered globe sphere
  // (via react-globe.gl's own toGlobeCoords) rather than trusting CSS box
  // geometry, so the empty card space around the sphere never reads as "on
  // the globe" no matter how much slack the rectangular canvas has.
  const isPointerOnGlobe = useCallback((clientX: number, clientY: number) => {
    const api = globeRef.current;
    const canvasEl = api?.renderer().domElement;
    if (!api || !canvasEl) return false;
    const rect = canvasEl.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return false;
    return api.toGlobeCoords(x, y) !== null;
  }, []);

  // On the globe: grab/grabbing, no exhaust. Off the globe (empty card
  // space): a rocket cursor with RocketExhaust rendering its thruster.
  const updateCursor = useCallback(
    (clientX: number, clientY: number) => {
      const canvasEl = globeRef.current?.renderer().domElement;
      if (!canvasEl) return;
      if (isDraggingGlobe.current) {
        overGlobeRef.current = true;
        canvasEl.style.cursor = "grabbing";
        return;
      }
      const onGlobe = isPointerOnGlobe(clientX, clientY);
      overGlobeRef.current = onGlobe;
      canvasEl.style.cursor = onGlobe ? "grab" : rocketCursor;
    },
    [isPointerOnGlobe, rocketCursor]
  );

  // The page renders instantly; WebGL only boots once this container is close
  // to the viewport (a double-rAF beats the IntersectionObserver callback so
  // surrounding content paints first, keeping the initial paint untouched).
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setBooted(true));
        });
      },
      { rootMargin: "40px 0px 120px 0px", threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, containerRef]);

  const globeMaterial = useMemo(() => nightMaterial(), []);

  const arcsData = useMemo(
    () =>
      GLOBE_ARCS.map((a) => {
        const from = GLOBE_LOCATIONS.find((l) => l.id === a.from)!;
        const to = GLOBE_LOCATIONS.find((l) => l.id === a.to)!;
        const base = { startLat: from.lat, startLng: from.lng, endLat: to.lat, endLng: to.lng };
        // each route is a faint glowing track with light running out along it from Bangladesh
        return [
          { ...base, pulse: false },
          { ...base, pulse: true },
        ];
      }).flat(),
    []
  );

  // landing ripples on every place the arcs reach, plus a stronger one on the selected place
  const ringsData = useMemo(() => {
    const ends = GLOBE_ARCS.map((a) => GLOBE_LOCATIONS.find((l) => l.id === a.to)!);
    const sel = GLOBE_LOCATIONS.find((l) => l.id === selectedId);
    return [
      ...ends.map((l) => ({ lat: l.lat, lng: l.lng, strong: false })),
      ...(sel ? [{ lat: sel.lat, lng: sel.lng, strong: true }] : []),
    ];
  }, [selectedId]);

  const setAutoRotate = useCallback(
    (on: boolean) => {
      const controls = globeRef.current?.controls?.();
      if (controls) controls.autoRotate = on && !reducedMotion;
    },
    [reducedMotion]
  );

  const resumeAutoRotateSoon = useCallback(() => {
    setAutoRotate(false);
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setAutoRotate(true), 2400);
  }, [setAutoRotate]);

  useEffect(() => () => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
  }, []);

  useEffect(
    () => () => {
      if (hoverRaf.current) cancelAnimationFrame(hoverRaf.current);
    },
    []
  );

  // Hover cursor only, throttled to one hit-test per frame - cheap enough
  // that it doesn't need its own render loop, it just rides pointermove.
  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (isDraggingGlobe.current) return;
      const { clientX, clientY } = e;
      if (hoverRaf.current) cancelAnimationFrame(hoverRaf.current);
      hoverRaf.current = requestAnimationFrame(() => {
        hoverRaf.current = null;
        updateCursor(clientX, clientY);
      });
    },
    [updateCursor]
  );

  // Gate OrbitControls on the actual hit-test result: a press that starts
  // off the sphere disables the controls before any pointermove reaches
  // them (three.js checks `enabled` on every move/up), so empty card space
  // never rotates the globe. A press that starts on the sphere is left
  // alone - three.js already handles drags that wander off-globe mid-drag.
  const handlePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      setAutoRotate(false);
      const api = globeRef.current;
      const controls = api?.controls?.();
      const canvasEl = api?.renderer().domElement;
      if (!controls || !canvasEl) return;
      // Presses on overlaid HTML (markers, the location panel) never reach
      // OrbitControls natively - only gate/track drags the canvas itself got.
      if (e.target !== canvasEl) return;
      const onGlobe = isPointerOnGlobe(e.clientX, e.clientY);
      isDraggingGlobe.current = onGlobe;
      controls.enabled = onGlobe;
      updateCursor(e.clientX, e.clientY);
    },
    [setAutoRotate, isPointerOnGlobe, updateCursor]
  );

  const handlePointerEnd = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      resumeAutoRotateSoon();
      const controls = globeRef.current?.controls?.();
      if (controls) controls.enabled = true;
      isDraggingGlobe.current = false;
      updateCursor(e.clientX, e.clientY);
    },
    [resumeAutoRotateSoon, updateCursor]
  );

  const handlePointerLeaveContainer = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      resumeAutoRotateSoon();
      if (!isDraggingGlobe.current) updateCursor(e.clientX, e.clientY);
    },
    [resumeAutoRotateSoon, updateCursor]
  );

  const handleGlobeReady = useCallback(() => {
    const api = globeRef.current;
    if (!api) return;
    api.pointOfView({ lat: 18, lng: 55, altitude: 1.75 }, 0);
    const controls = api.controls();
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.3;
    // Zoom is intentionally constrained rather than disabled: close enough to
    // read the boundary lines, far enough that the globe never shrinks to a
    // speck or fills the whole card.
    controls.enableZoom = true;
    controls.zoomSpeed = 0.6;
    const radius = api.getGlobeRadius();
    controls.minDistance = radius * 1.3;
    controls.maxDistance = radius * 3.5;
    controls.enablePan = false;
    // Damping handles both smooth drag and the subtle momentum on release -
    // a low factor coasts gently, OrbitControls eases it to rest naturally.
    controls.enableDamping = true;
    controls.dampingFactor = 0.06; // a longer, softer glide after a swipe
    controls.rotateSpeed = 0.7;
    // turn freely sideways and tip a long way up or down, but never straight over a pole, where a flat world map
    // has to pinch to a point and smears
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.84;
    const renderer = api.renderer();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    // crisp coastlines and city lights at a slant, toward the edge of the globe
    sharpenTextures(api.scene(), renderer.capabilities.getMaxAnisotropy());
    isReady.current = true;
    // The render loop free-runs from mount, but the pause/resume observer
    // below can fire its first check before this ref exists (e.g. when the
    // section is already in view on load, such as a direct #about visit) -
    // that check no-ops, and since visibility never changes again there's no
    // later transition to resume on. Explicitly sync once the globe is ready.
    api.resumeAnimation();
  }, [reducedMotion]);

  // Fly the camera to whichever location is selected, so picking a region
  // on the far side of the globe (e.g. America from the default Bangladesh
  // + Europe framing) actually brings it into view. Skipped on the initial
  // mount - handleGlobeReady already sets the establishing shot.
  useEffect(() => {
    const api = globeRef.current;
    if (!api || !isReady.current) return;
    const loc = GLOBE_LOCATIONS.find((l) => l.id === selectedId);
    if (!loc) return;
    api.pointOfView({ lat: loc.lat, lng: loc.lng, altitude: 1.75 }, reducedMotion ? 0 : 1200);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  // Pause the render loop entirely while the globe is off-screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const api = globeRef.current;
        if (!api) return;
        if (entry.isIntersecting) api.resumeAnimation();
        else api.pauseAnimation();
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const htmlElementsData = useMemo(
    () => GLOBE_LOCATIONS.map((loc) => ({ ...loc })),
    []
  );

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handlePointerLeaveContainer}
      className="about-globe-canvas absolute inset-0 touch-none"
    >
      {(booted || reducedMotion) && size.width > 0 && size.height > 0 && (
        <div className={reducedMotion ? undefined : "globe-fade-in"}>
        <Globe
          ref={globeRef}
          width={size.width}
          height={size.height}
          backgroundColor="rgba(0,0,0,0)"
          animateIn={!reducedMotion}
          globeMaterial={globeMaterial}
          globeImageUrl={EARTH_NIGHT}
          showAtmosphere
          atmosphereColor={palette.atmosphere}
          atmosphereAltitude={0.14}
          htmlElementsData={htmlElementsData}
          htmlLat={(d) => (d as GlobeLocation).lat}
          htmlLng={(d) => (d as GlobeLocation).lng}
          htmlAltitude={0.005}
          htmlTransitionDuration={0}
          htmlElementVisibilityModifier={(el: HTMLElement, visible: boolean) => {
            // a place on the far side of the globe fades out instead of floating in front of it
            el.style.opacity = visible ? "1" : "0";
            el.style.pointerEvents = visible ? "auto" : "none";
          }}
          htmlElement={(d) =>
            buildMarkerElement(
              d as GlobeLocation,
              (d as GlobeLocation).id === selectedId,
              palette,
              onSelect
            )
          }
          ringsData={ringsData}
          ringColor={(d: object) => {
            const strong = (d as { strong: boolean }).strong;
            return (t: number) => `rgba(255, ${strong ? 150 : 190}, ${strong ? 60 : 120}, ${(strong ? 0.95 : 0.7) * (1 - t)})`;
          }}
          ringMaxRadius={(d: object) => ((d as { strong: boolean }).strong ? 6 : 3.5)}
          ringPropagationSpeed={2.2}
          ringRepeatPeriod={(d: object) => ((d as { strong: boolean }).strong ? 1200 : 2200)}
          arcsData={arcsData}
          arcColor={(d: object) =>
            (d as { pulse: boolean }).pulse
              ? ["rgba(255, 244, 224, 0)", "rgba(255, 244, 224, 1)"]
              : [palette.arcFrom, palette.arcTo]
          }
          arcAltitudeAutoScale={0.3}
          arcStroke={(d: object) => ((d as { pulse: boolean }).pulse ? 1.1 : 0.55)}
          arcDashLength={(d: object) => ((d as { pulse: boolean }).pulse ? 0.22 : 1)}
          arcDashGap={(d: object) => ((d as { pulse: boolean }).pulse ? 1.1 : 0)}
          arcDashInitialGap={(d: object) => ((d as { pulse: boolean }).pulse ? Math.random() : 0)}
          arcDashAnimateTime={(d: object) => ((d as { pulse: boolean }).pulse && !reducedMotion ? 3200 : 0)}
          arcsTransitionDuration={0}
          // the library's hover raycast over every arc and ring is unused here (markers are HTML) and costs frames while dragging
          enablePointerInteraction={false}
          onGlobeReady={handleGlobeReady}
        />
        </div>
      )}
      <RocketExhaust
        targetRef={containerRef}
        overGlobeRef={overGlobeRef}
        anchorOffsetY={ROCKET_ENGINE_OFFSET_Y}
      />
    </div>
  );
}
