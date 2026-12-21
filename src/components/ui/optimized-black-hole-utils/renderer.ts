type RendererOptions = { canvas: HTMLCanvasElement; low?: boolean };

export function createRenderer({ canvas, low = false }: RendererOptions) {
  const context = canvas.getContext("2d", { alpha: false });
  const image = new Image();
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const host = canvas.closest("footer") ?? canvas.parentElement;
  let disposed = false, visible = true, frame = 0, last = 0;
  let width = 0, height = 0, scale = 1, frameInterval = 33;
  let pointer: { x: number; y: number } | null = null;
  let pulse: { x: number; y: number; time: number } | null = null;
  const stars = Array.from({ length: 90 }, (_, i) => ({
    x: ((i * 137.508) % 1000) / 1000,
    y: ((i * 73.719 + 21) % 997) / 997,
  }));

  // A reusable, seamless disk texture rotates in the disk's own plane.
  let texture: HTMLCanvasElement | null = null;
  const diskTexture = () => {
    if (texture) return texture;
    const surface = document.createElement("canvas");
    const size = 384;
    surface.width = size; surface.height = size;
    const paint = surface.getContext("2d");
    if (!paint) return null;
    const pixels = paint.createImageData(size, size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const dx = (x - size / 2) / (size / 2), dy = (y - size / 2) / (size / 2);
      const r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      if (r < 0.26 || r > 1) continue;
      const edge = Math.min(1, (r - 0.26) * 24, (1 - r) * 7);
      const strands = (1 + Math.sin(r * 180 + 3 * Math.sin(a * 3) + Math.sin(a * 9))) / 2;
      const patches = (1 + Math.sin(a * 5 + r * 27) * Math.cos(a * 3 - r * 19)) / 2;
      const i = (y * size + x) * 4;
      pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = 255;
      pixels.data[i + 3] = Math.round(65 * edge * strands * patches);
    }
    paint.putImageData(pixels, 0, 0);
    texture = surface;
    return surface;
  };

  const draw = (now: number) => {
    if (!context || disposed || !image.naturalWidth || !width || !height) return;
    const iw = image.naturalWidth * scale, ih = image.naturalHeight * scale;
    context.drawImage(image, width - iw, (height - ih) / 2, iw, ih);
    if (low || motion.matches) return;
    const t = now / 1000;
    const cx = width - iw + iw * 0.892, cy = (height - ih) / 2 + ih * 0.43;
    const disk = diskTexture();
    if (disk) {
      const radius = ih * 1.08;
      const paintDisk = () => {
        context.save();
        context.translate(cx, cy);
        context.rotate(-0.20);
        context.scale(1, 0.205);
        context.rotate(t * 0.28);
        context.drawImage(disk, -radius, -radius, radius * 2, radius * 2);
        context.restore();
      };
      // Keep the back of the disk behind the event horizon.
      context.save();
      context.beginPath();
      context.rect(0, 0, width, height);
      context.arc(cx, cy, ih * 0.265, 0, Math.PI * 2);
      context.clip("evenodd");
      paintDisk();
      context.restore();
      // The near side crosses in front of the horizon.
      context.save();
      context.beginPath();
      context.arc(cx, cy, ih * 0.265, 0, Math.PI * 2);
      context.clip();
      context.beginPath();
      const cut = cy + ih * 0.055;
      context.moveTo(0, cut + cx * 0.20);
      context.lineTo(width, cut - (width - cx) * 0.20);
      context.lineTo(width, height);
      context.lineTo(0, height);
      context.closePath();
      context.clip();
      paintDisk();
      context.restore();
    }
    if (pointer) {
      const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 65);
      glow.addColorStop(0, "rgba(255,255,255,.12)");
      glow.addColorStop(1, "rgba(255,255,255,0)");
      context.fillStyle = glow;
      context.fillRect(pointer.x - 65, pointer.y - 65, 130, 130);
    }
    for (const star of stars) {
      const x = star.x * width, y = star.y * height;
      const distance = pointer ? Math.hypot(x - pointer.x, y - pointer.y) : Infinity;
      if (distance < 75) {
        context.fillStyle = `rgba(255,255,255,${(1 - distance / 75) * 0.65})`;
        context.beginPath(); context.arc(x, y, 2, 0, Math.PI * 2); context.fill();
      }
    }
    if (pulse) {
      const age = (now - pulse.time) / 850;
      if (age >= 1) pulse = null;
      else {
        context.strokeStyle = `rgba(255,255,255,${(1 - age) * 0.55})`;
        context.lineWidth = 1.5;
        context.beginPath(); context.arc(pulse.x, pulse.y, 8 + age * 65, 0, Math.PI * 2); context.stroke();
      }
    }
  };
  const loop = (now: number) => {
    frame = 0;
    if (disposed || !visible || document.hidden || low || motion.matches) return;
    if (now - last >= frameInterval) { draw(now); last = now; }
    frame = requestAnimationFrame(loop);
  };
  const wake = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    draw(performance.now());
    if (!low && !motion.matches && image.naturalWidth) frame = requestAnimationFrame(loop);
  };
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const mobile = window.innerWidth <= 600 || window.matchMedia("(pointer: coarse)").matches;
    const ratio = Math.min(window.devicePixelRatio || 1, low ? (mobile ? 0.65 : 0.75) : (mobile ? 1.25 : 1.5));
    frameInterval = mobile ? 42 : 33;
    width = Math.max(1, Math.round(rect.width * ratio));
    height = Math.max(1, Math.round(rect.height * ratio));
    canvas.width = width; canvas.height = height;
    scale = Math.max(width / (image.naturalWidth || 1440), height / (image.naturalHeight || 760));
    wake();
  };
  const locate = (event: PointerEvent) => {
    if (low || motion.matches) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer = { x: (event.clientX - rect.left) * width / rect.width,
      y: (event.clientY - rect.top) * height / rect.height };
  };
  const press = (event: PointerEvent) => {
    locate(event);
    if (pointer && !low && !motion.matches) pulse = { ...pointer, time: performance.now() };
  };
  const leave = () => { pointer = null; };
  const release = (event: PointerEvent) => { if (event.pointerType !== "mouse") leave(); };
  let finish: (value: boolean) => void = () => {};
  const ready = new Promise<boolean>((resolve) => {
    finish = resolve;
    image.onload = () => { resize(); resolve(Boolean(context)); };
    image.onerror = () => resolve(false);
  });
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
  intersection.observe(canvas);
  host?.addEventListener("pointermove", locate, { passive: true });
  host?.addEventListener("pointerdown", press, { passive: true });
  host?.addEventListener("pointerleave", leave);
  host?.addEventListener("pointerup", release);
  host?.addEventListener("pointercancel", leave);
  document.addEventListener("visibilitychange", wake);
  motion.addEventListener("change", wake);
  image.src = low ? "/images/black-hole-low.png" : "/images/black-hole.png";
  return {
    ready,
    dispose() {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect(); intersection.disconnect();
      host?.removeEventListener("pointermove", locate);
      host?.removeEventListener("pointerdown", press);
      host?.removeEventListener("pointerleave", leave);
      host?.removeEventListener("pointerup", release);
      host?.removeEventListener("pointercancel", leave);
      document.removeEventListener("visibilitychange", wake);
      motion.removeEventListener("change", wake);
      image.onload = null; image.onerror = null; finish(false);
    },
  };
}
