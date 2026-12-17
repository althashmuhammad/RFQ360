import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { prefersReducedMotion } from './data';

// Square 1000×1000 drawing space; the sphere is 36% of the frame so its glow fits.
const CX = 500, CY = 500, R = 360, TAU = Math.PI * 2, DEG = Math.PI / 180;
const sphere = (lat: number, lon: number) => [Math.cos(lat * DEG) * Math.sin(lon * DEG), Math.sin(lat * DEG), Math.cos(lat * DEG) * Math.cos(lon * DEG)];
const wireLines: number[][][] = [];
for (let lat = -75; lat <= 75; lat += 15) { const line = []; for (let lon = 0; lon <= 360; lon += 3) line.push(sphere(lat, lon)); wireLines.push(line); }
for (let lon = 0; lon < 360; lon += 15) { const line = []; for (let lat = -90; lat <= 90; lat += 3) line.push(sphere(lat, lon)); wireLines.push(line); }
const lineStyles = ['rgba(124,77,255,.09)', 'rgba(124,77,255,.26)', 'rgba(118,64,245,.44)', 'rgba(108,48,232,.66)'];

/** Lines-only globe on a canvas: auto-spins, drags 360° with momentum, and follows the parallax CSS vars. */
@Component({
  selector: 'app-wire-globe',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Sized by the --frame / --gap variables that feature-cards sets, so cards and globe share one geometry.
  host: { class: 'absolute top-[calc(var(--lift,0px)_+_var(--gap)_-_var(--frame)*0.14)] left-1/2 size-[var(--frame)] -translate-x-1/2 [perspective:1400px]' },
  template: `
    <div class="absolute inset-0 will-change-transform" style="transform: translate3d(calc(var(--px) * 18px), calc(var(--sy) * 0.25px + var(--py) * 12px), 0) rotateY(calc(var(--px) * 4deg)) rotateX(calc(var(--py) * -3deg)) scale(calc(1 - var(--sy) * 0.00015))">
      <canvas #canvas aria-label="Wireframe globe. Drag to rotate." role="img" class="pointer-events-auto absolute inset-0 size-full touch-pan-y select-none"></canvas>
    </div>
  `,
})
export class WireGlobeComponent {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.destroyRef.onDestroy(this.start(this.canvasRef().nativeElement)));
  }

  /** Sets up drawing, animation and dragging; returns the teardown. Runs outside change detection (no signals touched). */
  private start(canvas: HTMLCanvasElement): () => void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    const reduce = prefersReducedMotion();
    const baseTilt = 0.42;
    const autoSpin = reduce ? 0 : 0.13; // rad per second (~7.5°/s)
    const state = { yaw: 0.6, pitch: baseTilt, vYaw: autoSpin, vPitch: 0, dragging: false, lastX: 0, lastY: 0, lastT: 0 };
    let scale = 1, dpr = 1, raf = 0, last = 0, visible = true;

    // The glow, sphere body, rim and shine never change while spinning, so they are painted once per size
    // into two cached layers (behind and in front of the lines). Each frame then only strokes the wires.
    const back = document.createElement('canvas'), front = document.createElement('canvas');
    const paintLayers = () => {
      for (const layer of [back, front]) { layer.width = canvas.width; layer.height = canvas.height; }
      const b = back.getContext('2d'), f = front.getContext('2d');
      if (!b || !f) return;
      b.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      f.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);

      const atmosphere = b.createRadialGradient(CX, CY, R * 0.92, CX, CY, R * 1.38);
      atmosphere.addColorStop(0, 'rgba(167,139,250,.42)'); atmosphere.addColorStop(.45, 'rgba(196,170,255,.18)'); atmosphere.addColorStop(1, 'rgba(240,232,255,0)');
      b.fillStyle = atmosphere; b.beginPath(); b.arc(CX, CY, R * 1.38, 0, TAU); b.fill();

      const body = b.createRadialGradient(CX, CY - R * 0.75, 0, CX, CY, R);
      body.addColorStop(0, 'rgba(255,255,255,.9)'); body.addColorStop(.42, 'rgba(240,234,255,.62)'); body.addColorStop(.86, 'rgba(205,190,255,.42)'); body.addColorStop(1, 'rgba(255,255,255,.7)');
      b.fillStyle = body; b.beginPath(); b.arc(CX, CY, R, 0, TAU); b.fill();

      f.save();
      f.shadowColor = 'rgba(168,85,247,.6)'; f.shadowBlur = 26 * dpr;
      f.strokeStyle = 'rgba(255,255,255,.95)'; f.lineWidth = 2.2 / scale;
      f.beginPath(); f.arc(CX, CY, R, 0, TAU); f.stroke();
      f.restore();

      const shine = f.createRadialGradient(CX - R * 0.1, CY - R * 0.92, 0, CX - R * 0.1, CY - R * 0.92, R * 0.55);
      shine.addColorStop(0, 'rgba(255,255,255,.75)'); shine.addColorStop(1, 'rgba(255,255,255,0)');
      f.fillStyle = shine; f.beginPath(); f.arc(CX, CY, R, 0, TAU); f.fill();
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(back, 0, 0);
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw), cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);

      // Bucket every segment by depth so the far side fades and the near side reads crisp.
      const paths = lineStyles.map(() => new Path2D());
      for (const line of wireLines) {
        let px = 0, py = 0, pz = 0;
        line.forEach(([x, y, z], index) => {
          const rx = x * cy + z * sy, rz = -x * sy + z * cy;
          const ry = y * cp - rz * sp, depth = y * sp + rz * cp;
          const X = CX + R * rx, Y = CY - R * ry;
          if (index > 0) {
            const mid = (depth + pz) / 2;
            const path = paths[mid < 0 ? 0 : mid < 0.35 ? 1 : mid < 0.7 ? 2 : 3];
            path.moveTo(px, py); path.lineTo(X, Y);
          }
          px = X; py = Y; pz = depth;
        });
      }
      ctx.lineWidth = 1.05 / scale;
      ctx.lineCap = 'round';
      paths.forEach((path, index) => { ctx.strokeStyle = lineStyles[index]; ctx.stroke(path); });

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(front, 0, 0);
    };

    // Caps the backing store near 2000px square: past that, extra pixels cost far more than they show.
    const MAX_SIDE = 2048;
    const resize = () => {
      const width = canvas.clientWidth;
      if (!width) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2, MAX_SIDE / width);
      scale = width / 1000;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      paintLayers();
      draw();
    };

    const frame = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      if (!state.dragging) {
        const friction = Math.pow(0.95, dt * 60);
        state.vYaw = autoSpin + (state.vYaw - autoSpin) * friction;
        state.vPitch *= friction;
        state.yaw += state.vYaw * dt;
        state.pitch += state.vPitch * dt;
        state.pitch += (baseTilt - state.pitch) * (1 - Math.pow(0.985, dt * 60));
        state.pitch = Math.max(-1.4, Math.min(1.4, state.pitch));
      }
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const onSphere = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return Math.hypot(event.clientX - rect.left - CX * scale, event.clientY - rect.top - CY * scale) <= R * scale * 1.04;
    };
    const down = (event: PointerEvent) => {
      if (!onSphere(event)) return;
      state.dragging = true;
      state.lastX = event.clientX; state.lastY = event.clientY; state.lastT = performance.now();
      state.vYaw = 0; state.vPitch = 0;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = 'grabbing';
      start();
    };
    const move = (event: PointerEvent) => {
      if (!state.dragging) { canvas.style.cursor = onSphere(event) ? 'grab' : ''; return; }
      const now = performance.now(), dt = Math.max((now - state.lastT) / 1000, 0.008);
      const dYaw = (event.clientX - state.lastX) / (R * scale);
      const dPitch = (event.clientY - state.lastY) / (R * scale);
      state.yaw += dYaw;
      state.pitch = Math.max(-1.4, Math.min(1.4, state.pitch + dPitch));
      state.vYaw = state.vYaw * 0.4 + (dYaw / dt) * 0.6;
      state.vPitch = state.vPitch * 0.4 + (dPitch / dt) * 0.6;
      state.lastX = event.clientX; state.lastY = event.clientY; state.lastT = now;
    };
    const up = (event: PointerEvent) => {
      if (!state.dragging) return;
      state.dragging = false;
      if (performance.now() - state.lastT > 90) { state.vYaw = autoSpin; state.vPitch = 0; }
      if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
      canvas.style.cursor = 'grab';
    };

    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else stop(); });
    watcher.observe(canvas);
    const visibility = () => { if (document.hidden) stop(); else start(); };
    document.addEventListener('visibilitychange', visibility);
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    resize();
    start();
    return () => {
      stop();
      resizer.disconnect();
      watcher.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
    };
  }
}
