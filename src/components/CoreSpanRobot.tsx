"use client";

import { useEffect, useRef } from "react";

interface CoreSpanRobotProps {
  size?: number;
  className?: string;
}

/**
 * Sculptural 3D-projected studio robot head with spring-damped 3-axis gimbal
 * tracking (yaw, pitch, roll), key-lit satin-obsidian spherical helmet, 2-ring
 * metallic neck bellows, recessed curved glass visor, studio softbox glare,
 * periodic blink, and a spherical 9x7 (+) LED matrix.
 */
export function CoreSpanRobot({ size = 340, className = "" }: CoreSpanRobotProps) {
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

    let rafId = 0;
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
    let blinkProgress = -1; // 0 -> 1 -> 0 over ~160ms

    const maxYaw = 0.56;
    const maxPitch = 0.36;

    function updatePointer(clientX: number, clientY: number) {
      if (!canvas || prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.44;

      const dx = (clientX - cx) / Math.max(window.innerWidth * 0.4, 240);
      const dy = (clientY - cy) / Math.max(window.innerHeight * 0.4, 220);

      targetYaw = Math.max(-1, Math.min(1, dx)) * maxYaw;
      targetPitch = Math.max(-1, Math.min(1, dy)) * maxPitch;
      lastMoveTime = performance.now();

      const dist = Math.hypot(clientX - cx, clientY - cy);
      isHovering = dist < rect.width * 0.42;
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

    function rotate3D(x: number, y: number, z: number, yAng: number, pAng: number) {
      // Pitch around X
      const cp = Math.cos(pAng);
      const sp = Math.sin(pAng);
      const y1 = y * cp - z * sp;
      const z1 = y * sp + z * cp;

      // Yaw around Y
      const cy = Math.cos(yAng);
      const sy = Math.sin(yAng);
      const x2 = x * cy + z1 * sy;
      const z2 = -x * sy + z1 * cy;

      return { x: x2, y: y1, z: z2 };
    }

    function drawEarModule(
      c: CanvasRenderingContext2D,
      side: -1 | 1,
      cx: number,
      cy: number,
      R: number,
      yAng: number,
      pAng: number
    ) {
      const inner = rotate3D(side * R * 0.93, R * 0.05, 0, yAng, pAng);
      const outer = rotate3D(side * R * 1.13, R * 0.05, 0, yAng, pAng);
      const depthScale = 0.9 + (outer.z / R) * 0.12;

      const midX = cx + (inner.x + outer.x) * 0.5;
      const midY = cy + (inner.y + outer.y) * 0.5;
      const podH = R * 0.47 * depthScale;
      const podW = Math.max(R * 0.19, Math.abs(outer.x - inner.x) * 1.12);

      c.save();
      c.translate(midX, midY);
      c.rotate(pAng * side * 0.16);

      // Cylindrical satin-black metallic housing with horizon specular band
      const bodyGrad = c.createLinearGradient(0, -podH / 2, 0, podH / 2);
      bodyGrad.addColorStop(0, "#17181c");
      bodyGrad.addColorStop(0.22, "#4b4e57");
      bodyGrad.addColorStop(0.36, "#1f2025");
      bodyGrad.addColorStop(0.72, "#08080a");
      bodyGrad.addColorStop(1, "#25272d");

      c.fillStyle = bodyGrad;
      c.beginPath();
      c.roundRect(-podW * 0.58, -podH / 2, podW * 1.16, podH, podH * 0.24);
      c.fill();

      // Subtle inner seam line
      c.strokeStyle = "rgba(255,255,255,0.12)";
      c.lineWidth = 1;
      c.stroke();

      // Vibrant coral-orange anodized end-cap (signature silhouette accent)
      const capW = podW * 0.24;
      const capH = podH * 0.78;
      const capX = side > 0 ? podW * 0.44 : -podW * 0.44 - capW;
      const capGrad = c.createLinearGradient(0, -capH / 2, 0, capH / 2);
      capGrad.addColorStop(0, "#FF7652");
      capGrad.addColorStop(0.45, "#F24423");
      capGrad.addColorStop(1, "#A61C08");

      c.fillStyle = capGrad;
      c.beginPath();
      c.roundRect(capX, -capH / 2, capW, capH, capW * 0.48);
      c.fill();

      c.restore();
    }

    function drawNeckPedestal(
      c: CanvasRenderingContext2D,
      cx: number,
      baseTopY: number,
      R: number,
      cssH: number,
      yAng: number
    ) {
      c.save();
      const shiftX = yAng * R * 0.04;

      // Lower sculptural bust shoulder fading seamlessly into #F9F9F9 page surface
      const bustTopY = baseTopY + R * 0.34;
      const bustBotY = cssH * 0.99;
      const bustGrad = c.createLinearGradient(cx, bustTopY, cx, bustBotY);
      bustGrad.addColorStop(0, "rgba(182, 184, 190, 0.78)");
      bustGrad.addColorStop(0.45, "rgba(214, 216, 220, 0.45)");
      bustGrad.addColorStop(0.85, "rgba(240, 241, 243, 0.14)");
      bustGrad.addColorStop(1, "rgba(249, 249, 249, 0)");

      c.fillStyle = bustGrad;
      c.beginPath();
      c.moveTo(cx - R * 0.56 + shiftX * 0.4, bustTopY);
      c.bezierCurveTo(
        cx - R * 0.68,
        bustTopY + R * 0.16,
        cx - R * 0.98,
        bustBotY - R * 0.08,
        cx - R * 1.08,
        bustBotY
      );
      c.lineTo(cx + R * 1.08, bustBotY);
      c.bezierCurveTo(
        cx + R * 0.98,
        bustBotY - R * 0.08,
        cx + R * 0.68,
        bustTopY + R * 0.16,
        cx + R * 0.56 + shiftX * 0.4,
        bustTopY
      );
      c.closePath();
      c.fill();

      // Ring 2 (lower articulated metallic neck ring)
      const r2W = R * 1.14;
      const r2H = R * 0.18;
      const r2Y = baseTopY + R * 0.19;
      const r2Grad = c.createLinearGradient(cx - r2W / 2, r2Y, cx + r2W / 2, r2Y);
      r2Grad.addColorStop(0, "#8f9299");
      r2Grad.addColorStop(0.22, "#c8cbd2");
      r2Grad.addColorStop(0.46, "#eef0f4");
      r2Grad.addColorStop(0.74, "#9ea2aa");
      r2Grad.addColorStop(1, "#72757c");

      c.fillStyle = r2Grad;
      c.beginPath();
      c.roundRect(cx - r2W / 2 + shiftX * 0.5, r2Y, r2W, r2H, r2H * 0.48);
      c.fill();

      // Dark recessed shadow groove between ring 1 and ring 2
      c.fillStyle = "rgba(18, 19, 23, 0.55)";
      c.beginPath();
      c.roundRect(
        cx - r2W * 0.44 + shiftX * 0.6,
        r2Y - R * 0.035,
        r2W * 0.88,
        R * 0.06,
        6
      );
      c.fill();

      // Ring 1 (upper articulated charcoal-metallic collar directly under helmet)
      const r1W = R * 1.1;
      const r1H = R * 0.19;
      const r1Y = baseTopY + R * 0.01;
      const r1Grad = c.createLinearGradient(cx - r1W / 2, r1Y, cx + r1W / 2, r1Y);
      r1Grad.addColorStop(0, "#4f5259");
      r1Grad.addColorStop(0.24, "#8a8e96");
      r1Grad.addColorStop(0.48, "#c2c5cc");
      r1Grad.addColorStop(0.76, "#6d7078");
      r1Grad.addColorStop(1, "#3f4147");

      c.fillStyle = r1Grad;
      c.beginPath();
      c.roundRect(cx - r1W / 2 + shiftX * 0.75, r1Y, r1W, r1H, r1H * 0.46);
      c.fill();

      // Cast shadow from spherical helmet chin onto Ring 1
      const chinShadow = c.createRadialGradient(
        cx + shiftX,
        baseTopY,
        R * 0.1,
        cx + shiftX,
        baseTopY + R * 0.06,
        R * 0.62
      );
      chinShadow.addColorStop(0, "rgba(5, 6, 8, 0.82)");
      chinShadow.addColorStop(0.65, "rgba(5, 6, 8, 0.35)");
      chinShadow.addColorStop(1, "rgba(5, 6, 8, 0)");
      c.fillStyle = chinShadow;
      c.fillRect(cx - r1W / 2, r1Y - 4, r1W, r1H);

      c.restore();
    }

    function render(now: number) {
      if (!canvas || !ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const measuredW = containerRef.current?.clientWidth || size;
      const cssW = Math.max(160, Math.round(measuredW));
      const cssH = Math.round(cssW * 1.12);
      if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
        canvas.width = cssW * dpr;
        canvas.height = cssH * dpr;
      }

      // Natural idle micro-look when pointer hasn't moved
      const idleSec = (now - lastMoveTime) / 1000;
      let goalY = targetYaw;
      let goalP = targetPitch;
      if (!prefersReducedMotion && idleSec > 2.8) {
        goalY = Math.sin(now * 0.0009) * 0.22 + Math.sin(now * 0.0021) * 0.06;
        goalP = Math.cos(now * 0.0007) * 0.09;
      }

      // Spring-damper integration for physical weight & silky settle
      const stiffness = 0.075;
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
      // Eyelid openness: 1 = open, 0.05 = closed at midpoint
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
      const R = cssW * 0.365;
      const roll = -yaw * 0.11;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cssW, cssH);

      // 1. Sculpted metallic neck rings & studio bust base
      drawNeckPedestal(ctx, cx, cy + R * 0.86, R, cssH, yaw);

      // Apply subtle 3D head gimbal roll around neck pivot
      ctx.save();
      ctx.translate(cx, cy + R * 0.65);
      ctx.rotate(roll);
      ctx.translate(-cx, -(cy + R * 0.65));

      // 2. Far ear-pod behind sphere
      const leftEarZ = rotate3D(-R, 0, 0, yaw, pitch).z;
      const rightEarZ = rotate3D(R, 0, 0, yaw, pitch).z;
      if (leftEarZ < 0) drawEarModule(ctx, -1, cx, cy, R, yaw, pitch);
      if (rightEarZ < 0) drawEarModule(ctx, 1, cx, cy, R, yaw, pitch);

      // 3. Satin-anodized 3D spherical helmet shell
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);

      // Base deep charcoal-obsidian body gradient with studio upper-left key light
      const keyX = cx - R * 0.38 - yaw * R * 0.18;
      const keyY = cy - R * 0.42 - pitch * R * 0.18;
      const shellGrad = ctx.createRadialGradient(
        keyX,
        keyY,
        R * 0.04,
        cx + R * 0.1,
        cy + R * 0.12,
        R * 1.22
      );
      shellGrad.addColorStop(0, "#858992");
      shellGrad.addColorStop(0.16, "#464952");
      shellGrad.addColorStop(0.38, "#1b1c21");
      shellGrad.addColorStop(0.7, "#090a0c");
      shellGrad.addColorStop(0.92, "#050507");
      shellGrad.addColorStop(1, "#26282e");

      ctx.fillStyle = shellGrad;
      ctx.fill();
      ctx.clip();

      // Sweeping studio rim/brow sheen arc along upper-left contour
      const browSheen = ctx.createRadialGradient(
        cx - R * 0.32,
        cy - R * 0.34,
        R * 0.55,
        cx - R * 0.15,
        cy - R * 0.15,
        R * 1.02
      );
      browSheen.addColorStop(0, "rgba(255,255,255,0)");
      browSheen.addColorStop(0.76, "rgba(255,255,255,0.14)");
      browSheen.addColorStop(0.92, "rgba(255,255,255,0.04)");
      browSheen.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = browSheen;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Subtle bottom chin bounce reflection from metallic collar
      const chinBounce = ctx.createLinearGradient(cx, cy + R * 0.55, cx, cy + R);
      chinBounce.addColorStop(0, "rgba(255,255,255,0)");
      chinBounce.addColorStop(1, "rgba(210,214,224,0.18)");
      ctx.fillStyle = chinBounce;
      ctx.fillRect(cx - R, cy + R * 0.55, R * 2, R * 0.45);

      // 4. Wide recessed curved visor housing
      const vCenter = rotate3D(0, R * 0.03, R * 0.86, yaw, pitch);
      const vx = cx + vCenter.x * 0.94;
      const vy = cy + vCenter.y * 0.94;
      const vRx = R * 0.77 * Math.cos(yaw * 0.48);
      const vRy = R * 0.65 * Math.cos(pitch * 0.45);

      // Machined outer bezel lip (dark top inner shadow, crisp lower-left metallic catchlight)
      const bezelGrad = ctx.createLinearGradient(
        vx,
        vy - vRy * 1.06,
        vx,
        vy + vRy * 1.06
      );
      bezelGrad.addColorStop(0, "#020203");
      bezelGrad.addColorStop(0.55, "#15161a");
      bezelGrad.addColorStop(1, "#4a4d55");

      ctx.fillStyle = bezelGrad;
      ctx.beginPath();
      ctx.ellipse(vx, vy, vRx * 1.035, vRy * 1.04, 0, 0, Math.PI * 2);
      ctx.fill();

      // Visor interior glass cavity
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(vx, vy, vRx, vRy, 0, 0, Math.PI * 2);

      const glassBase = ctx.createRadialGradient(
        vx,
        vy,
        R * 0.05,
        vx,
        vy,
        vRx * 1.08
      );
      glassBase.addColorStop(0, "#170b09");
      glassBase.addColorStop(0.58, "#090607");
      glassBase.addColorStop(1, "#020203");
      ctx.fillStyle = glassBase;
      ctx.fill();
      ctx.clip();

      // Warm sub-surface LED bloom inside visor cavity
      const cavityBloom = ctx.createRadialGradient(
        vx + yaw * R * 0.16,
        vy + pitch * R * 0.16,
        2,
        vx,
        vy,
        vRx * 0.95
      );
      cavityBloom.addColorStop(
        0,
        `rgba(242, 68, 35, ${0.22 + hoverAmt * 0.1})`
      );
      cavityBloom.addColorStop(0.6, "rgba(140, 24, 12, 0.08)");
      cavityBloom.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = cavityBloom;
      ctx.fillRect(vx - vRx, vy - vRy, vRx * 2, vRy * 2);

      // 5. Spherical 9x7 (+) LED Matrix extending cleanly right to the visor rim
      const colsHalf = 4;
      const rowsHalf = 3;
      const stepTheta = 0.205;
      const stepPhi = 0.205;
      const pulseBreathe = 0.9 + Math.sin(now * 0.003) * 0.1;

      for (let row = -rowsHalf; row <= rowsHalf; row++) {
        // Blink shutter: rows further from vertical center extinguish first during blink
        const rowNorm = Math.abs(row) / (rowsHalf + 0.5);
        if (rowNorm > blinkOpen * 1.05) continue;

        for (let col = -colsHalf; col <= colsHalf; col++) {
          const theta = col * stepTheta;
          const phi = row * stepPhi;

          const sx = Math.sin(theta) * Math.cos(phi) * R * 0.97;
          const sy = Math.sin(phi) * R * 0.97;
          const sz = Math.cos(theta) * Math.cos(phi) * R * 0.97;

          // Parallax: LED array sits slightly inside glass dome and tracks cursor keenly
          const p = rotate3D(sx, sy, sz, yaw * 1.06, pitch * 1.06);
          if (p.z <= R * 0.12) continue;

          const facing = Math.max(0, p.z / R);
          const px = cx + p.x;
          const py = cy + p.y + R * 0.025;

          // Gaze hotspot boost: LEDs aligned with look vector shine brightest
          const gazeDist = Math.hypot(
            col * 0.22 - yaw * 0.55,
            row * 0.22 - pitch * 0.55
          );
          const gazeBoost = Math.max(0, 1 - gazeDist * 0.85) * 0.28;

          // Click ripple wave
          let ripple = 0;
          if (pulseWave >= 0) {
            const d = Math.abs(Math.hypot(col, row) * 0.42 - pulseWave);
            if (d < 0.48) ripple = (1 - d / 0.48) * 0.85;
          }

          const alpha = Math.min(
            1,
            (0.32 + facing * 0.62 + gazeBoost) * pulseBreathe + ripple * 0.45
          );
          const arm = (3.3 + facing * 2.35 + ripple * 1.4) * (cssW / 320);

          ctx.save();
          ctx.translate(px, py);
          // Slight foreshortening tilt near spherical edges
          ctx.scale(0.72 + facing * 0.28, (0.72 + facing * 0.28) * blinkOpen);

          const isRippleTeal = ripple > 0.38;
          ctx.shadowColor = isRippleTeal
            ? `rgba(18, 184, 134, ${alpha * 0.9})`
            : `rgba(255, 68, 32, ${alpha * 0.85})`;
          ctx.shadowBlur = (7 + hoverAmt * 4) * (cssW / 320);
          ctx.strokeStyle = isRippleTeal
            ? `rgba(45, 226, 172, ${alpha})`
            : `rgba(255, ${Math.round(82 + gazeBoost * 95)}, ${Math.round(
                52 + gazeBoost * 45
              )}, ${alpha})`;
          ctx.lineWidth = Math.max(1.3, 1.95 * (cssW / 320));
          ctx.lineCap = "round";

          ctx.beginPath();
          ctx.moveTo(-arm, 0);
          ctx.lineTo(arm, 0);
          ctx.moveTo(0, -arm);
          ctx.lineTo(0, arm);
          ctx.stroke();

          // Tiny hot filament center dot for crisp physical LED realism
          if (facing > 0.72) {
            ctx.fillStyle = isRippleTeal
              ? `rgba(210, 255, 240, ${alpha * 0.75})`
              : `rgba(255, 210, 190, ${alpha * 0.65})`;
            ctx.beginPath();
            ctx.arc(0, 0, Math.max(0.75, 1.05 * (cssW / 320)), 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      }

      // 6. Inner visor edge vignette (sells deep curved smoked glass thickness)
      const vignette = ctx.createRadialGradient(
        vx,
        vy,
        vRx * 0.62,
        vx,
        vy,
        vRx * 1.02
      );
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(0.75, "rgba(0,0,0,0.28)");
      vignette.addColorStop(1, "rgba(0,0,0,0.78)");
      ctx.fillStyle = vignette;
      ctx.fillRect(vx - vRx * 1.05, vy - vRy * 1.05, vRx * 2.1, vRy * 2.1);

      // 7. Crisp curved studio softbox reflection on upper-right glass dome (like Hailespace!)
      const glareX = vx + vRx * 0.36 - yaw * R * 0.24;
      const glareY = vy - vRy * 0.28 - pitch * R * 0.2;
      const glareGrad = ctx.createRadialGradient(
        glareX,
        glareY,
        1,
        glareX,
        glareY,
        vRx * 0.56
      );
      glareGrad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
      glareGrad.addColorStop(0.18, "rgba(255, 255, 255, 0.52)");
      glareGrad.addColorStop(0.45, "rgba(255, 255, 255, 0.14)");
      glareGrad.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.save();
      ctx.translate(glareX, glareY);
      ctx.rotate(0.42);
      ctx.fillStyle = glareGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, vRx * 0.36, vRy * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore(); // end visor glass clip
      ctx.restore(); // end helmet sphere clip

      // 8. Near ear-pod in front of sphere
      if (leftEarZ >= 0) drawEarModule(ctx, -1, cx, cy, R, yaw, pitch);
      if (rightEarZ >= 0) drawEarModule(ctx, 1, cx, cy, R, yaw, pitch);

      ctx.restore(); // end head roll
      ctx.restore(); // end dpr scale

      rafId = window.requestAnimationFrame(render);
    }

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [size]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center select-none aspect-[1/1.12] ${
        className || "w-[220px] sm:w-[270px] lg:w-[330px]"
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
