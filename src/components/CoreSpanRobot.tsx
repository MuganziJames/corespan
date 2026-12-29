"use client";

import { useEffect, useRef } from "react";

interface CoreSpanRobotProps {
  size?: number;
  className?: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
  scale: number;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

// Studio 3-point lighting directions in camera space (+X right, +Y down, +Z viewer)
const LIGHT_KEY = normalize({ x: -0.52, y: -0.64, z: 0.56 });
const LIGHT_RIM = normalize({ x: 0.72, y: -0.44, z: -0.52 });
const LIGHT_FILL = normalize({ x: 0.15, y: 0.88, z: 0.45 });
const VIEW_DIR: Vec3 = { x: 0, y: 0, z: 1 };
const HALF_KEY = normalize({
  x: LIGHT_KEY.x + VIEW_DIR.x,
  y: LIGHT_KEY.y + VIEW_DIR.y,
  z: LIGHT_KEY.z + VIEW_DIR.z,
});
const HALF_RIM = normalize({
  x: LIGHT_RIM.x + VIEW_DIR.x,
  y: LIGHT_RIM.y + VIEW_DIR.y,
  z: LIGHT_RIM.z + VIEW_DIR.z,
});

/**
 * Studio-realistic 3D-projected sculptural robot companion.
 *
 * Features:
 * - Natural screen-space cursor tracking (mouse up -> looks up, mouse down -> looks down,
 *   mouse left/right -> turns left/right) with spring-damped physical inertia.
 * - True 3D perspective projection + multi-segment Blinn-Phong shaded ear-cup frustums
 *   split cleanly across the exact spherical horizon plane (zero pop/clip glitch when turning).
 * - Curved 3D spherical-cap recessed smoked glass visor with 9x7 (+) LED matrix,
 *   periodic natural blink, dual studio softbox reflections, and click telemetry wave.
 * - Brushed-aluminum twin articulated gimbal neck rings with dynamic helmet chin shadow.
 */
export function CoreSpanRobot({
  size = 420,
  className = "",
}: CoreSpanRobotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Pre-render glowing (+) LED sprites ONCE on tiny offscreen canvases.
    // Replaces 63x costly per-frame Canvas shadowBlur passes with fast GPU drawImage().
    function createLedSprite(
      glowRgba: string,
      strokeRgba: string,
      coreRgba: string
    ): HTMLCanvasElement {
      const s = 48;
      const off = document.createElement("canvas");
      off.width = s;
      off.height = s;
      const oc = off.getContext("2d");
      if (!oc) return off;
      const mid = s / 2;
      const arm = 10.5;
      oc.save();
      oc.translate(mid, mid);
      oc.shadowColor = glowRgba;
      oc.shadowBlur = 11;
      oc.strokeStyle = strokeRgba;
      oc.lineWidth = 3.2;
      oc.lineCap = "round";
      oc.beginPath();
      oc.moveTo(-arm, 0);
      oc.lineTo(arm, 0);
      oc.moveTo(0, -arm);
      oc.lineTo(0, arm);
      oc.stroke();
      oc.shadowBlur = 0;
      oc.fillStyle = coreRgba;
      oc.beginPath();
      oc.arc(0, 0, 1.85, 0, Math.PI * 2);
      oc.fill();
      oc.restore();
      return off;
    }

    const coralSprite = createLedSprite(
      "rgba(255, 68, 32, 0.92)",
      "rgba(255, 112, 68, 1)",
      "rgba(255, 224, 206, 0.82)"
    );
    const tealSprite = createLedSprite(
      "rgba(18, 184, 134, 0.95)",
      "rgba(45, 226, 172, 1)",
      "rgba(210, 255, 240, 0.88)"
    );

    let rafId = 0;
    let isVisible = true;
    let cssW = Math.max(180, Math.round(containerRef.current?.clientWidth || size));
    let cssH = Math.round(cssW * 1.1);
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    // Offscreen cached satin-obsidian helmet sphere (eliminates 4x full-sphere radial gradients/frame)
    let shellCache: HTMLCanvasElement | null = null;
    let shellCacheRadius = 0;

    function rebuildShellCache(rSphere: number, curDpr: number) {
      const pad = 4;
      const side = Math.ceil((rSphere + pad) * 2);
      const off = document.createElement("canvas");
      off.width = Math.ceil(side * curDpr);
      off.height = Math.ceil(side * curDpr);
      const oc = off.getContext("2d");
      if (!oc) return;
      oc.scale(curDpr, curDpr);
      const c = side / 2;

      oc.beginPath();
      oc.arc(c, c, rSphere, 0, Math.PI * 2);
      const shellGrad = oc.createRadialGradient(
        c - rSphere * 0.36,
        c - rSphere * 0.42,
        rSphere * 0.03,
        c + rSphere * 0.1,
        c + rSphere * 0.12,
        rSphere * 1.24
      );
      shellGrad.addColorStop(0, "#9aa0ab");
      shellGrad.addColorStop(0.14, "#51555f");
      shellGrad.addColorStop(0.32, "#22242a");
      shellGrad.addColorStop(0.62, "#0b0c0f");
      shellGrad.addColorStop(0.88, "#050608");
      shellGrad.addColorStop(1, "#2a2d35");
      oc.fillStyle = shellGrad;
      oc.fill();
      oc.clip();

      const browSheen = oc.createRadialGradient(
        c - rSphere * 0.34,
        c - rSphere * 0.36,
        rSphere * 0.56,
        c - rSphere * 0.14,
        c - rSphere * 0.16,
        rSphere * 1.03
      );
      browSheen.addColorStop(0, "rgba(255,255,255,0)");
      browSheen.addColorStop(0.75, "rgba(255,255,255,0.16)");
      browSheen.addColorStop(0.92, "rgba(255,255,255,0.05)");
      browSheen.addColorStop(1, "rgba(255,255,255,0)");
      oc.fillStyle = browSheen;
      oc.fillRect(0, 0, side, side);

      const rimGlow = oc.createRadialGradient(
        c + rSphere * 0.55,
        c - rSphere * 0.45,
        rSphere * 0.45,
        c,
        c,
        rSphere * 1.04
      );
      rimGlow.addColorStop(0, "rgba(205, 218, 240, 0)");
      rimGlow.addColorStop(0.84, "rgba(205, 218, 240, 0)");
      rimGlow.addColorStop(0.97, "rgba(205, 218, 240, 0.22)");
      rimGlow.addColorStop(1, "rgba(205, 218, 240, 0.06)");
      oc.fillStyle = rimGlow;
      oc.fillRect(0, 0, side, side);

      const chinBounce = oc.createLinearGradient(c, c + rSphere * 0.52, c, c + rSphere);
      chinBounce.addColorStop(0, "rgba(255,255,255,0)");
      chinBounce.addColorStop(0.65, "rgba(180,188,200,0.09)");
      chinBounce.addColorStop(1, "rgba(220,225,235,0.24)");
      oc.fillStyle = chinBounce;
      oc.fillRect(0, c + rSphere * 0.52, side, rSphere * 0.52);

      shellCache = off;
      shellCacheRadius = rSphere;
    }

    function syncDimensions() {
      if (!canvas) return;
      const w = containerRef.current?.clientWidth || size;
      cssW = Math.max(180, Math.round(w));
      cssH = Math.round(cssW * 1.1);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const pw = Math.round(cssW * dpr);
      const ph = Math.round(cssH * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      const rEst = cssW * 0.372;
      const fEst = rEst * 4.5;
      const rProj = (rEst * fEst) / Math.sqrt(fEst * fEst - rEst * rEst);
      if (Math.abs(rProj - shellCacheRadius) > 0.5) {
        rebuildShellCache(rProj, dpr);
      }
    }

    syncDimensions();
    let targetYaw = 0;
    let targetPitch = 0;
    let yaw = 0;
    let pitch = 0;
    let yawVel = 0;
    let pitchVel = 0;

    let isHovering = false;
    let hoverAmt = 0;
    let pulseWave = -1;
    let lastMoveTime = performance.now();

    // Periodic natural blink timer
    let nextBlinkAt = performance.now() + 2600;
    let blinkProgress = -1;

    const maxYaw = 0.56;
    const maxPitch = 0.38;

    function updatePointer(clientX: number, clientY: number) {
      if (!canvas || prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.43;

      const dx = (clientX - cx) / Math.max(window.innerWidth * 0.38, 220);
      const dy = (clientY - cy) / Math.max(window.innerHeight * 0.38, 200);

      // +yaw = look right, +pitch = look down (matches screen coordinates!)
      targetYaw = Math.max(-1, Math.min(1, dx)) * maxYaw;
      targetPitch = Math.max(-1, Math.min(1, dy)) * maxPitch;
      lastMoveTime = performance.now();

      const dist = Math.hypot(clientX - cx, clientY - cy);
      isHovering = dist < rect.width * 0.45;
    }

    function onMouseMove(e: MouseEvent) {
      updatePointer(e.clientX, e.clientY);
    }

    function onTouchMove(e: TouchEvent) {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    }

    function onMouseLeave() {
      targetYaw = 0;
      targetPitch = 0;
      isHovering = false;
    }

    function onClick() {
      pulseWave = 0;
      blinkProgress = 0;
    }

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("click", onClick);

    /**
     * Right-handed screen-aligned rotation:
     * +pAng pitches front (+Z) DOWNWARD (+Y on screen)
     * -pAng pitches front (+Z) UPWARD (-Y on screen)
     * +yAng yaws front (+Z) RIGHTWARD (+X on screen)
     * -yAng yaws front (+Z) LEFTWARD (-X on screen)
     */
    function rotate3D(
      x: number,
      y: number,
      z: number,
      yAng: number,
      pAng: number
    ): Vec3 {
      const cp = Math.cos(pAng);
      const sp = Math.sin(pAng);
      const y1 = y * cp + z * sp;
      const z1 = -y * sp + z * cp;

      const cy = Math.cos(yAng);
      const sy = Math.sin(yAng);
      const x2 = x * cy + z1 * sy;
      const z2 = -x * sy + z1 * cy;

      return { x: x2, y: y1, z: z2 };
    }

    function project3D(
      p: Vec3,
      cx: number,
      cy: number,
      focal: number
    ): Projected {
      const scale = focal / (focal - p.z);
      return {
        x: cx + p.x * scale,
        y: cy + p.y * scale,
        z: p.z,
        scale,
      };
    }

    function shadeDarkAluminum(n: Vec3): string {
      const diffKey = Math.max(0, dot(n, LIGHT_KEY));
      const diffFill = Math.max(0, dot(n, LIGHT_FILL));
      const specKey = Math.pow(Math.max(0, dot(n, HALF_KEY)), 26);
      const specRim = Math.pow(Math.max(0, dot(n, HALF_RIM)), 14);
      const rim = Math.max(0, dot(n, LIGHT_RIM));

      const base = 11 + diffKey * 34 + diffFill * 12 + rim * 20;
      const spec = specKey * 135 + specRim * 58;
      const r = Math.min(240, Math.round(base + spec * 0.98));
      const g = Math.min(242, Math.round(base * 1.02 + spec * 1.0));
      const b = Math.min(250, Math.round(base * 1.08 + spec * 1.05));
      return `rgb(${r},${g},${b})`;
    }

    function shadeAnodizedCoral(n: Vec3): string {
      const diffKey = Math.max(0, dot(n, LIGHT_KEY));
      const diffFill = Math.max(0, dot(n, LIGHT_FILL));
      const specKey = Math.pow(Math.max(0, dot(n, HALF_KEY)), 20);
      const rim = Math.max(0, dot(n, LIGHT_RIM));

      const r = Math.min(
        255,
        Math.round(138 + diffKey * 105 + diffFill * 20 + rim * 28 + specKey * 85)
      );
      const g = Math.min(
        230,
        Math.round(30 + diffKey * 58 + diffFill * 10 + rim * 16 + specKey * 95)
      );
      const b = Math.min(
        210,
        Math.round(14 + diffKey * 24 + diffFill * 8 + specKey * 75)
      );
      return `rgb(${r},${g},${b})`;
    }

    interface EarRingVertex {
      world: Vec3;
      proj: Projected;
    }

    interface EarGeometry {
      side: -1 | 1;
      rings: EarRingVertex[][];
      capCenterWorld: Vec3;
      capCenterProj: Projected;
      outNormal: Vec3;
      viewDot: number;
    }

    function buildEarGeometry(
      side: -1 | 1,
      cx: number,
      cy: number,
      R: number,
      focal: number,
      yAng: number,
      pAng: number
    ): EarGeometry {
      const segments = 38;
      const yOffset = R * 0.035;

      // Physically tapered ear-cup profile embedded smoothly into sphere surface:
      // Ring 0: Recessed socket collar seated inside sphere
      // Ring 1: Outer dark anodized barrel edge
      // Ring 2: Machined chamfer step into coral ring
      // Ring 3: Domed coral-orange anodized rim outer edge
      const profile = [
        { x: side * R * 0.925, r: R * 0.272 },
        { x: side * R * 1.072, r: R * 0.244 },
        { x: side * R * 1.102, r: R * 0.222 },
        { x: side * R * 1.132, r: R * 0.184 },
      ];

      const rings: EarRingVertex[][] = profile.map(({ x, r }) => {
        const arr: EarRingVertex[] = [];
        for (let i = 0; i < segments; i++) {
          const a = (i / segments) * Math.PI * 2;
          const ly = yOffset + Math.cos(a) * r;
          const lz = Math.sin(a) * r;
          const world = rotate3D(x, ly, lz, yAng, pAng);
          arr.push({
            world,
            proj: project3D(world, cx, cy, focal),
          });
        }
        return arr;
      });

      const capCenterWorld = rotate3D(side * R * 1.136, yOffset, 0, yAng, pAng);
      const capCenterProj = project3D(capCenterWorld, cx, cy, focal);
      const outNormal = normalize(rotate3D(side, 0, 0, yAng, pAng));
      const toCam = normalize({
        x: -capCenterWorld.x,
        y: -capCenterWorld.y,
        z: focal - capCenterWorld.z,
      });
      const viewDot = dot(outNormal, toCam);

      return {
        side,
        rings,
        capCenterWorld,
        capCenterProj,
        outNormal,
        viewDot,
      };
    }

    /**
     * Renders one pass ("back" before helmet sphere, "front" after helmet sphere)
     * of a 3D ear-cup assembly. Splitting quads continuously along the sphere's
     * true perspective limb plane (zLimb = R^2 / focal) eliminates all turn glitches.
     */
    function drawEarPass(
      c: CanvasRenderingContext2D,
      ear: EarGeometry,
      pass: "back" | "front",
      zLimb: number,
      R: number,
      focal: number
    ) {
      const segments = ear.rings[0].length;
      const bands: Array<{
        rA: number;
        rB: number;
        material: "aluminum" | "coral";
        slopeBias: number;
      }> = [
        { rA: 0, rB: 1, material: "aluminum", slopeBias: 0.14 },
        { rA: 1, rB: 2, material: "aluminum", slopeBias: 0.55 },
        { rA: 2, rB: 3, material: "coral", slopeBias: 0.62 },
      ];

      interface QuadDraw {
        p0: Projected;
        p1: Projected;
        p2: Projected;
        p3: Projected;
        depth: number;
        color: string;
      }

      const quads: QuadDraw[] = [];

      for (const band of bands) {
        const ringA = ear.rings[band.rA];
        const ringB = ear.rings[band.rB];

        for (let i = 0; i < segments; i++) {
          const next = (i + 1) % segments;
          const v00 = ringA[i];
          const v01 = ringA[next];
          const v11 = ringB[next];
          const v10 = ringB[i];

          // Classify against exact sphere horizon using the socket-side edge
          const baseZ = (ear.rings[0][i].world.z + ear.rings[0][next].world.z) * 0.5;
          const isFront = baseZ >= zLimb - R * 0.015;
          if ((pass === "front") !== isFront) continue;

          // Compute exact quad normal from 3D edges
          const e1 = {
            x: v01.world.x - v00.world.x,
            y: v01.world.y - v00.world.y,
            z: v01.world.z - v00.world.z,
          };
          const e2 = {
            x: v10.world.x - v00.world.x,
            y: v10.world.y - v00.world.y,
            z: v10.world.z - v00.world.z,
          };
          // Cross product oriented outward from cylinder axis
          let nx = e1.y * e2.z - e1.z * e2.y;
          let ny = e1.z * e2.x - e1.x * e2.z;
          let nz = e1.x * e2.y - e1.y * e2.x;
          if (ear.side < 0) {
            nx = -nx;
            ny = -ny;
            nz = -nz;
          }
          // Blend slightly with outward axial normal for smooth chamfer look
          const n = normalize({
            x: nx + ear.outNormal.x * band.slopeBias * 0.25,
            y: ny + ear.outNormal.y * band.slopeBias * 0.25,
            z: nz + ear.outNormal.z * band.slopeBias * 0.25,
          });

          const midWorld = {
            x: (v00.world.x + v01.world.x + v11.world.x + v10.world.x) * 0.25,
            y: (v00.world.y + v01.world.y + v11.world.y + v10.world.y) * 0.25,
            z: (v00.world.z + v01.world.z + v11.world.z + v10.world.z) * 0.25,
          };
          const toCam = normalize({
            x: -midWorld.x,
            y: -midWorld.y,
            z: focal - midWorld.z,
          });
          // Backface cull with tiny margin to keep silhouette airtight
          if (dot(n, toCam) < -0.06) continue;

          quads.push({
            p0: v00.proj,
            p1: v01.proj,
            p2: v11.proj,
            p3: v10.proj,
            depth: midWorld.z,
            color:
              band.material === "coral"
                ? shadeAnodizedCoral(n)
                : shadeDarkAluminum(n),
          });
        }
      }

      // Painter's sort back-to-front inside this pass
      quads.sort((a, b) => a.depth - b.depth);

      c.save();
      c.lineJoin = "round";
      for (const q of quads) {
        c.fillStyle = q.color;
        c.strokeStyle = q.color;
        c.lineWidth = 0.85;
        c.beginPath();
        c.moveTo(q.p0.x, q.p0.y);
        c.lineTo(q.p1.x, q.p1.y);
        c.lineTo(q.p2.x, q.p2.y);
        c.lineTo(q.p3.x, q.p3.y);
        c.closePath();
        c.fill();
        c.stroke();
      }

      // Render outer coral-orange metallic end-cap disc whenever facing camera
      if (pass === "front" && ear.viewDot > 0.01) {
        const capRing = ear.rings[3];
        const capCenter = ear.capCenterProj;

        // Outer coral disc filled with radial anodized sheen
        const capR = R * 0.22 * capCenter.scale;
        const capGrad = c.createRadialGradient(
          capCenter.x - capR * 0.28,
          capCenter.y - capR * 0.34,
          capR * 0.05,
          capCenter.x,
          capCenter.y,
          capR * 1.15
        );
        capGrad.addColorStop(0, "#FF8A65");
        capGrad.addColorStop(0.38, "#F24822");
        capGrad.addColorStop(0.78, "#C2270E");
        capGrad.addColorStop(1, "#7A1406");

        c.fillStyle = capGrad;
        c.beginPath();
        for (let i = 0; i < capRing.length; i++) {
          const pt = capRing[i].proj;
          if (i === 0) c.moveTo(pt.x, pt.y);
          else c.lineTo(pt.x, pt.y);
        }
        c.closePath();
        c.fill();

        // Crisp subtle brushed-metal inner ring detail on the ear-cap
        c.strokeStyle = `rgba(255, 220, 200, ${Math.min(0.45, ear.viewDot * 0.6)})`;
        c.lineWidth = 1;
        c.stroke();

        // Inner recessed dark acoustic micro-dot ring on cap face
        c.beginPath();
        for (let i = 0; i < capRing.length; i++) {
          const pt = capRing[i].proj;
          const ix = capCenter.x + (pt.x - capCenter.x) * 0.56;
          const iy = capCenter.y + (pt.y - capCenter.y) * 0.56;
          if (i === 0) c.moveTo(ix, iy);
          else c.lineTo(ix, iy);
        }
        c.closePath();
        c.strokeStyle = `rgba(90, 12, 4, ${Math.min(0.42, ear.viewDot * 0.55)})`;
        c.lineWidth = 1.1;
        c.stroke();
      }
      c.restore();
    }

    /**
     * Paints a soft contact Ambient Occlusion shadow onto the helmet sphere
     * directly around each ear socket so the ear looks machined into the shell.
     */
    function drawEarSocketAO(
      c: CanvasRenderingContext2D,
      ear: EarGeometry,
      zLimb: number
    ) {
      if (ear.capCenterWorld.z < zLimb - 40) return;
      const baseRing = ear.rings[0];
      c.save();
      // Fast dual-pass contact AO without expensive per-frame Gaussian shadowBlur
      c.beginPath();
      for (let i = 0; i < baseRing.length; i++) {
        const pt = baseRing[i].proj;
        if (i === 0) c.moveTo(pt.x, pt.y);
        else c.lineTo(pt.x, pt.y);
      }
      c.closePath();
      c.fillStyle = "rgba(0, 0, 0, 0.52)";
      c.fill();
      c.strokeStyle = "rgba(0, 0, 0, 0.34)";
      c.lineWidth = 7;
      c.stroke();
      c.restore();
    }

    function drawNeckPedestal(
      c: CanvasRenderingContext2D,
      cx: number,
      baseTopY: number,
      R: number,
      cssH: number,
      yAng: number,
      pAng: number
    ) {
      c.save();
      const shiftX = yAng * R * 0.045;
      const shiftY = pAng * R * 0.02;

      // Sculptural matte-silver bust shoulder fading cleanly into #F9F9F9 surface
      const bustTopY = baseTopY + R * 0.34;
      const bustBotY = cssH * 0.99;
      const bustGrad = c.createLinearGradient(cx, bustTopY, cx, bustBotY);
      bustGrad.addColorStop(0, "rgba(170, 174, 182, 0.85)");
      bustGrad.addColorStop(0.38, "rgba(206, 209, 216, 0.52)");
      bustGrad.addColorStop(0.78, "rgba(236, 238, 241, 0.16)");
      bustGrad.addColorStop(1, "rgba(249, 249, 249, 0)");

      c.fillStyle = bustGrad;
      c.beginPath();
      c.moveTo(cx - R * 0.54 + shiftX * 0.35, bustTopY);
      c.bezierCurveTo(
        cx - R * 0.68,
        bustTopY + R * 0.16,
        cx - R * 1.0,
        bustBotY - R * 0.08,
        cx - R * 1.1,
        bustBotY
      );
      c.lineTo(cx + R * 1.1, bustBotY);
      c.bezierCurveTo(
        cx + R * 1.0,
        bustBotY - R * 0.08,
        cx + R * 0.68,
        bustTopY + R * 0.16,
        cx + R * 0.54 + shiftX * 0.35,
        bustTopY
      );
      c.closePath();
      c.fill();

      // Subtle top shoulder specular rim
      const shoulderSpec = c.createLinearGradient(
        cx - R * 0.6,
        bustTopY,
        cx + R * 0.6,
        bustTopY
      );
      shoulderSpec.addColorStop(0, "rgba(255,255,255,0)");
      shoulderSpec.addColorStop(0.42, "rgba(255,255,255,0.45)");
      shoulderSpec.addColorStop(1, "rgba(255,255,255,0)");
      c.strokeStyle = shoulderSpec;
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(cx - R * 0.54 + shiftX * 0.35, bustTopY + 1);
      c.lineTo(cx + R * 0.54 + shiftX * 0.35, bustTopY + 1);
      c.stroke();

      // Ring 2 (lower brushed-aluminum articulated ring)
      const r2W = R * 1.14;
      const r2H = R * 0.185;
      const r2Y = baseTopY + R * 0.185;
      const r2Grad = c.createLinearGradient(
        cx - r2W / 2,
        r2Y,
        cx + r2W / 2,
        r2Y
      );
      r2Grad.addColorStop(0, "#7c8089");
      r2Grad.addColorStop(0.18, "#bec2ca");
      r2Grad.addColorStop(0.42, "#f3f5f8");
      r2Grad.addColorStop(0.68, "#9ea2ac");
      r2Grad.addColorStop(0.9, "#6a6d75");
      r2Grad.addColorStop(1, "#828690");

      c.fillStyle = r2Grad;
      c.beginPath();
      c.roundRect(cx - r2W / 2 + shiftX * 0.45, r2Y, r2W, r2H, r2H * 0.48);
      c.fill();

      // Soft bottom drop shadow beneath Ring 2 clipped to bust shoulder silhouette
      c.save();
      c.beginPath();
      c.moveTo(cx - R * 0.54 + shiftX * 0.35, bustTopY);
      c.bezierCurveTo(
        cx - R * 0.68,
        bustTopY + R * 0.16,
        cx - R * 1.0,
        bustBotY - R * 0.08,
        cx - R * 1.1,
        bustBotY
      );
      c.lineTo(cx + R * 1.1, bustBotY);
      c.bezierCurveTo(
        cx + R * 1.0,
        bustBotY - R * 0.08,
        cx + R * 0.68,
        bustTopY + R * 0.16,
        cx + R * 0.54 + shiftX * 0.35,
        bustTopY
      );
      c.closePath();
      c.clip();
      const r2UnderShadow = c.createLinearGradient(
        cx,
        r2Y + r2H * 0.7,
        cx,
        r2Y + r2H * 1.35
      );
      r2UnderShadow.addColorStop(0, "rgba(20, 22, 28, 0.34)");
      r2UnderShadow.addColorStop(1, "rgba(20, 22, 28, 0)");
      c.fillStyle = r2UnderShadow;
      c.fillRect(cx - r2W * 0.6, r2Y + r2H - 4, r2W * 1.2, R * 0.16);
      c.restore();

      // Dark elastomer damper groove between Ring 1 and Ring 2
      c.fillStyle = "#16181d";
      c.beginPath();
      c.roundRect(
        cx - r2W * 0.44 + shiftX * 0.6,
        r2Y - R * 0.04,
        r2W * 0.88,
        R * 0.068,
        6
      );
      c.fill();

      // Ring 1 (upper titanium-charcoal collar directly beneath helmet)
      const r1W = R * 1.1;
      const r1H = R * 0.19;
      const r1Y = baseTopY + R * 0.005 + shiftY * 0.4;
      const r1X = cx - r1W / 2 + shiftX * 0.72;
      const r1Grad = c.createLinearGradient(r1X, r1Y, r1X + r1W, r1Y);
      r1Grad.addColorStop(0, "#43464e");
      r1Grad.addColorStop(0.22, "#878c96");
      r1Grad.addColorStop(0.45, "#cfd3db");
      r1Grad.addColorStop(0.72, "#676b74");
      r1Grad.addColorStop(1, "#383b42");

      c.save();
      c.beginPath();
      c.roundRect(r1X, r1Y, r1W, r1H, r1H * 0.46);
      c.fillStyle = r1Grad;
      c.fill();
      c.clip();

      // Dynamic cast shadow from spherical helmet chin clipped strictly inside Ring 1
      const chinShadow = c.createRadialGradient(
        cx + shiftX * 1.1,
        baseTopY + shiftY,
        R * 0.08,
        cx + shiftX * 1.1,
        baseTopY + R * 0.06 + shiftY,
        R * 0.62
      );
      chinShadow.addColorStop(0, "rgba(4, 5, 8, 0.9)");
      chinShadow.addColorStop(0.62, "rgba(4, 5, 8, 0.44)");
      chinShadow.addColorStop(1, "rgba(4, 5, 8, 0)");
      c.fillStyle = chinShadow;
      c.fillRect(r1X, r1Y, r1W, r1H);
      c.restore();

      c.restore();
    }

    function render(now: number) {
      if (!canvas || !ctx || !isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      // Natural idle micro-look when pointer hasn't moved
      const idleSec = (now - lastMoveTime) / 1000;
      let goalY = targetYaw;
      let goalP = targetPitch;
      if (!prefersReducedMotion && idleSec > 3.0) {
        goalY = Math.sin(now * 0.00085) * 0.24 + Math.sin(now * 0.002) * 0.05;
        goalP = Math.cos(now * 0.0007) * 0.1;
      }

      // Smooth spring-damper for weighted mechanical tracking
      const stiffness = 0.085;
      const damping = 0.74;
      yawVel = (yawVel + (goalY - yaw) * stiffness) * damping;
      pitchVel = (pitchVel + (goalP - pitch) * stiffness) * damping;
      yaw += yawVel;
      pitch += pitchVel;

      hoverAmt += ((isHovering ? 1 : 0) - hoverAmt) * 0.1;

      // Periodic blink trigger
      if (!prefersReducedMotion && now >= nextBlinkAt && blinkProgress < 0) {
        blinkProgress = 0;
        nextBlinkAt = now + 4200 + Math.random() * 2800;
      }
      if (blinkProgress >= 0) {
        blinkProgress += 0.09;
        if (blinkProgress >= 1) blinkProgress = -1;
      }
      const blinkOpen =
        blinkProgress < 0
          ? 1
          : Math.max(0.04, Math.abs(Math.cos(blinkProgress * Math.PI)));

      if (pulseWave >= 0) {
        pulseWave += 0.055;
        if (pulseWave > 2.5) pulseWave = -1;
      }

      const floatY = prefersReducedMotion ? 0 : Math.sin(now * 0.002) * 2.5;
      const cx = cssW / 2;
      const cy = cssH * 0.43 + floatY;
      const R = cssW * 0.372;
      const focal = R * 4.5;
      // Exact perspective silhouette radius & limb Z plane of sphere of radius R
      const rSphereProj = (R * focal) / Math.sqrt(focal * focal - R * R);
      const zLimb = (R * R) / focal;
      // Subtle gimbal head lean toward cursor direction
      const roll = yaw * 0.065;

      // Build both 3D ear geometries once per frame
      const leftEar = buildEarGeometry(-1, cx, cy, R, focal, yaw, pitch);
      const rightEar = buildEarGeometry(1, cx, cy, R, focal, yaw, pitch);

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cssW, cssH);

      // 1. Sculpted metallic neck rings & studio pedestal
      drawNeckPedestal(ctx, cx, cy + rSphereProj * 0.85, R, cssH, yaw, pitch);

      // Apply subtle 3D gimbal roll around neck ball-joint pivot
      ctx.save();
      ctx.translate(cx, cy + rSphereProj * 0.66);
      ctx.rotate(roll);
      ctx.translate(-cx, -(cy + rSphereProj * 0.66));

      // 2. PASS A: Ear cylinder surfaces behind the spherical horizon
      drawEarPass(ctx, leftEar, "back", zLimb, R, focal);
      drawEarPass(ctx, rightEar, "back", zLimb, R, focal);

      // 3. Satin-anodized 3D spherical helmet shell (cached bitmap blit = 0.08ms!)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, rSphereProj, 0, Math.PI * 2);
      ctx.clip();

      if (shellCache) {
        const side = shellCache.width / dpr;
        ctx.drawImage(shellCache, cx - side / 2, cy - side / 2, side, side);
      }

      // Ambient occlusion contact shadows around ear sockets on helmet surface
      drawEarSocketAO(ctx, leftEar, zLimb);
      drawEarSocketAO(ctx, rightEar, zLimb);

      // 4. True 3D spherical-cap recessed visor opening (curves natively with sphere!)
      const visorSteps = 72;
      const visorAngX = 0.8; // horizontal half-angle on sphere
      const visorAngY = 0.68; // vertical half-angle on sphere

      function buildVisorLoop(scaleMult: number): Projected[] {
        const pts: Projected[] = [];
        for (let i = 0; i < visorSteps; i++) {
          const a = (i / visorSteps) * Math.PI * 2;
          const ax = Math.cos(a) * visorAngX * scaleMult;
          const ay = Math.sin(a) * visorAngY * scaleMult;
          const ang = Math.hypot(ax, ay);
          const sinA = Math.sin(ang);
          const cosA = Math.cos(ang);
          const ux = ang > 0 ? ax / ang : 0;
          const uy = ang > 0 ? ay / ang : 0;
          const lx = ux * sinA * R;
          const ly = (uy * sinA + 0.03) * R;
          const lz = cosA * R;
          const w = rotate3D(lx, ly, lz, yaw, pitch);
          pts.push(project3D(w, cx, cy, focal));
        }
        return pts;
      }

      const bezelLoop = buildVisorLoop(1.045);
      const glassLoop = buildVisorLoop(1.0);

      const vCenterWorld = rotate3D(0, R * 0.03, R * 0.98, yaw, pitch);
      const vCenter = project3D(vCenterWorld, cx, cy, focal);
      const vx = vCenter.x;
      const vy = vCenter.y;
      const vRadius = R * 0.78 * vCenter.scale;

      // Machined titanium-black recessed visor bezel
      const bezelGrad = ctx.createLinearGradient(
        vx,
        vy - vRadius,
        vx,
        vy + vRadius
      );
      bezelGrad.addColorStop(0, "#020203");
      bezelGrad.addColorStop(0.48, "#16181e");
      bezelGrad.addColorStop(0.85, "#424650");
      bezelGrad.addColorStop(1, "#626774");

      ctx.fillStyle = bezelGrad;
      ctx.beginPath();
      for (let i = 0; i < bezelLoop.length; i++) {
        if (i === 0) ctx.moveTo(bezelLoop[i].x, bezelLoop[i].y);
        else ctx.lineTo(bezelLoop[i].x, bezelLoop[i].y);
      }
      ctx.closePath();
      ctx.fill();

      // Visor curved smoked-glass interior cavity
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < glassLoop.length; i++) {
        if (i === 0) ctx.moveTo(glassLoop[i].x, glassLoop[i].y);
        else ctx.lineTo(glassLoop[i].x, glassLoop[i].y);
      }
      ctx.closePath();

      const glassBase = ctx.createRadialGradient(
        vx,
        vy,
        R * 0.06,
        vx,
        vy,
        vRadius * 1.08
      );
      glassBase.addColorStop(0, "#190b09");
      glassBase.addColorStop(0.55, "#090607");
      glassBase.addColorStop(1, "#020203");
      ctx.fillStyle = glassBase;
      ctx.fill();
      ctx.clip();

      // Warm internal LED sub-surface optical scatter
      const cavityBloom = ctx.createRadialGradient(
        vx + yaw * R * 0.14,
        vy + pitch * R * 0.14,
        2,
        vx,
        vy,
        vRadius * 0.96
      );
      cavityBloom.addColorStop(
        0,
        `rgba(242, 68, 35, ${0.24 + hoverAmt * 0.1})`
      );
      cavityBloom.addColorStop(0.58, "rgba(140, 24, 12, 0.09)");
      cavityBloom.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = cavityBloom;
      ctx.fillRect(
        cx - rSphereProj,
        cy - rSphereProj,
        rSphereProj * 2,
        rSphereProj * 2
      );

      // 5. Spherical 9x7 (+) LED Matrix seated inside the curved dome
      const colsHalf = 4;
      const rowsHalf = 3;
      const stepTheta = 0.2;
      const stepPhi = 0.2;
      const pulseBreathe = 0.91 + Math.sin(now * 0.003) * 0.09;
      const ledDepthR = R * 0.945;

      for (let row = -rowsHalf; row <= rowsHalf; row++) {
        const rowNorm = Math.abs(row) / (rowsHalf + 0.5);
        if (rowNorm > blinkOpen * 1.05) continue;

        for (let col = -colsHalf; col <= colsHalf; col++) {
          const theta = col * stepTheta;
          const phi = row * stepPhi;

          const sx = Math.sin(theta) * Math.cos(phi) * ledDepthR;
          const sy = Math.sin(phi) * ledDepthR + R * 0.025;
          const sz = Math.cos(theta) * Math.cos(phi) * ledDepthR;

          const pWorld = rotate3D(sx, sy, sz, yaw * 1.04, pitch * 1.04);
          if (pWorld.z <= R * 0.14) continue;

          const proj = project3D(pWorld, cx, cy, focal);
          const facing = Math.max(0, pWorld.z / ledDepthR);

          // Gaze hotspot aligns cleanly with natural look direction
          const gazeDist = Math.hypot(
            col * 0.22 - yaw * 0.55,
            row * 0.22 - pitch * 0.55
          );
          const gazeBoost = Math.max(0, 1 - gazeDist * 0.85) * 0.3;

          // Interactive click telemetry wave (teal-emerald)
          let ripple = 0;
          if (pulseWave >= 0) {
            const d = Math.abs(Math.hypot(col, row) * 0.42 - pulseWave);
            if (d < 0.48) ripple = (1 - d / 0.48) * 0.88;
          }

          const alpha = Math.min(
            1,
            (0.32 + facing * 0.62 + gazeBoost) * pulseBreathe + ripple * 0.45
          );
          const spriteSize =
            (15.5 + facing * 10.5 + ripple * 6.5 + hoverAmt * 1.4) *
            (cssW / 340) *
            proj.scale;
          const sxScale = 0.74 + facing * 0.26;
          const wDraw = spriteSize * sxScale;
          const hDraw = spriteSize * sxScale * blinkOpen;

          ctx.globalAlpha = alpha;
          ctx.drawImage(
            ripple > 0.38 ? tealSprite : coralSprite,
            proj.x - wDraw * 0.5,
            proj.y - hDraw * 0.5,
            wDraw,
            hDraw
          );
        }
      }
      ctx.globalAlpha = 1;

      // 6. Smoked glass inner rim depth vignette
      const vignette = ctx.createRadialGradient(
        vx,
        vy,
        vRadius * 0.56,
        vx,
        vy,
        vRadius * 1.06
      );
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(0.72, "rgba(0,0,0,0.32)");
      vignette.addColorStop(1, "rgba(0,0,0,0.84)");
      ctx.fillStyle = vignette;
      ctx.fillRect(
        cx - rSphereProj,
        cy - rSphereProj,
        rSphereProj * 2,
        rSphereProj * 2
      );

      // 7. Dual realistic curved glass studio reflections
      // Primary crisp upper-right softbox specular (curved sapphire dome gleam)
      const glareX = vx + vRadius * 0.28 - yaw * R * 0.16;
      const glareY = vy - vRadius * 0.24 - pitch * R * 0.16;

      ctx.save();
      ctx.translate(glareX, glareY);
      ctx.rotate(0.46);
      const glareGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, vRadius * 0.44);
      glareGrad.addColorStop(0, "rgba(255, 255, 255, 0.88)");
      glareGrad.addColorStop(0.18, "rgba(255, 255, 255, 0.46)");
      glareGrad.addColorStop(0.48, "rgba(255, 255, 255, 0.12)");
      glareGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glareGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, vRadius * 0.3, vRadius * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Secondary subtle lower-left fill reflection across the glass curve
      const secX = vx - vRadius * 0.42 - yaw * R * 0.12;
      const secY = vy + vRadius * 0.34 - pitch * R * 0.12;
      const secGrad = ctx.createRadialGradient(
        secX,
        secY,
        1,
        secX,
        secY,
        vRadius * 0.34
      );
      secGrad.addColorStop(0, "rgba(220, 230, 255, 0.22)");
      secGrad.addColorStop(0.5, "rgba(220, 230, 255, 0.06)");
      secGrad.addColorStop(1, "rgba(220, 230, 255, 0)");
      ctx.fillStyle = secGrad;
      ctx.beginPath();
      ctx.arc(secX, secY, vRadius * 0.34, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore(); // end visor clip
      ctx.restore(); // end helmet sphere clip

      // 8. PASS B: Ear cylinder surfaces + anodized coral end-caps in front of horizon
      drawEarPass(ctx, leftEar, "front", zLimb, R, focal);
      drawEarPass(ctx, rightEar, "front", zLimb, R, focal);

      ctx.restore(); // end gimbal roll
      ctx.restore(); // end dpr scale

      rafId = window.requestAnimationFrame(render);
    }

    function startLoop() {
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    function onVisibilityChange() {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    const resizeObserver = new ResizeObserver(() => {
      syncDimensions();
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
      resizeObserver.observe(containerRef.current);
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    startLoop();

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [size]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center select-none aspect-[1/1.1] ${
        className || "w-[260px] sm:w-[320px] lg:w-[420px]"
      }`}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive CoreSpan 3D robot companion tracking your cursor"
        className="w-full h-full cursor-pointer block"
      />
    </div>
  );
}
