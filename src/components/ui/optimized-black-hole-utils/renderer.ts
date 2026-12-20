type RendererOptions = { canvas: HTMLCanvasElement; low?: boolean };

export function createRenderer({ canvas, low = false }: RendererOptions) {
  const context = canvas.getContext("2d", { alpha: false });
  const image = new Image();
  let disposed = false;
  const draw = () => {
    if (!context || disposed || !image.naturalWidth) return;
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, low ? 0.75 : 1.5);
    const w = Math.max(1, Math.round(width * ratio));
    const h = Math.max(1, Math.round(height * ratio));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
    const iw = image.naturalWidth * scale, ih = image.naturalHeight * scale;
    context.drawImage(image, w - iw, (h - ih) / 2, iw, ih);
  };
  let finish: (value: boolean) => void = () => {};
  const ready = new Promise<boolean>((resolve) => {
    finish = resolve;
    image.onload = () => { draw(); resolve(Boolean(context)); };
    image.onerror = () => resolve(false);
  });
  image.src = low ? "/images/black-hole-low.png" : "/images/black-hole.png";
  const resize = new ResizeObserver(draw);
  resize.observe(canvas);
  return {
    ready,
    dispose() {
      disposed = true;
      resize.disconnect();
      image.onload = null;
      image.onerror = null;
      finish(false);
    },
  };
}
