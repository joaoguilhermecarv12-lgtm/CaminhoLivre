type RendererOptions = { canvas: HTMLCanvasElement; low?: boolean };

export function createRenderer({ canvas, low = false }: RendererOptions) {
  const context = canvas.getContext("2d", { alpha: false });
  const image = new Image();
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const host = canvas.closest("footer") ?? canvas.parentElement;
  let disposed = false, visible = true, frame = 0, last = 0;
  let width = 0, height = 0, scale = 1;
  let pointer: { x: number; y: number } | null = null;
  let pulse: { x: number; y: number; time: number } | null = null;
  const stars = Array.from({ length: 90 }, (_, i) => ({
    x: ((i * 137.508) % 1000) / 1000,
    y: ((i * 73.719 + 21) % 997) / 997,
  }));

  const draw = (now: number) => {
    if (!context || disposed || !image.naturalWidth || !width || !height) return;
    const iw = image.naturalWidth * scale, ih = image.naturalHeight * scale;
    context.drawImage(image, width - iw, (height - ih) / 2, iw, ih);
    if (low || motion.matches) return;
    const t = now / 1000;
    const cx = width - iw + iw * 0.892, cy = (height - ih) / 2 + ih * 0.43;
    // Orbiting points trace the tilted accretion disk.
    for (let i = 0; i < 150; i++) {
      const radius = ih * (0.29 + (i % 19) / 19 * 0.55);
      const angle = i * 2.39996 + t * (0.16 + 0.10 / (0.3 + radius / ih));
      const dx = Math.cos(angle) * radius;
      const x = cx + dx, y = cy + Math.sin(angle) * radius * 0.205 - dx * 0.20;
      if (Math.hypot(x - cx, y - cy) < ih * 0.265 &&
        (y - cy + (x - cx) * 0.20) < ih * 0.055) continue;
      const previousAngle = angle - 0.045;
      const previousDx = Math.cos(previousAngle) * radius;
      context.strokeStyle = `rgba(255,255,255,${0.12 + 0.10 * Math.sin(t * 1.5 + i)})`;
      context.lineWidth = Math.max(0.6, ih / 950);
      context.beginPath();
      context.moveTo(cx + previousDx, cy + Math.sin(previousAngle) * radius * 0.205 - previousDx * 0.20);
      context.lineTo(x, y);
      context.stroke();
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
    if (now - last >= 33) { draw(now); last = now; }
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
    width = Math.max(1, Math.round(rect.width * Math.min(devicePixelRatio || 1, low ? 0.75 : 1.5)));
    height = Math.max(1, Math.round(rect.height * Math.min(devicePixelRatio || 1, low ? 0.75 : 1.5)));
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
      document.removeEventListener("visibilitychange", wake);
      motion.removeEventListener("change", wake);
      image.onload = null; image.onerror = null; finish(false);
    },
  };
}
