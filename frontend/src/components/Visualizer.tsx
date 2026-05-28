// src/components/Visualizer.tsx
import { useEffect, useRef } from "react";
import { useVisualizerStore } from "@/stores/useVisualizerStore";

const hexToRgb = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
};

const Visualizer = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const { type, primaryColor, secondaryColor, backgroundColor } = useVisualizerStore();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let analyzer: AnalyserNode | null = null;
    let dataArray = new Uint8Array(0) as Uint8Array<ArrayBuffer>;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);

      if (!analyzer) {
        analyzer = (window as any).analyzer ?? null;
        if (!analyzer) {
          ctx.fillStyle = backgroundColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          return;
        }
        dataArray = new Uint8Array(analyzer.frequencyBinCount);
      }

      const audioContext: AudioContext = (window as any).audioContext;
      if (audioContext?.state === "suspended") audioContext.resume();

      analyzer.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (type === "none") return;
      if (type === "bars") drawBars(ctx, canvas, dataArray, primaryColor, secondaryColor);
      if (type === "wave") drawWave(ctx, canvas, dataArray, primaryColor);
      if (type === "circle") drawCircle(ctx, canvas, dataArray, primaryColor, secondaryColor);
      if (type === "particles") drawParticles(ctx, canvas, dataArray, primaryColor);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [type, primaryColor, secondaryColor, backgroundColor]);

  // --- Drawing functions ---

  function drawBars(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    dataArray: Uint8Array,
    primary: string,
    secondary: string
  ) {
    const barWidth = (canvas.width / dataArray.length) * 2.5;
    let x = 0;
    for (let i = 0; i < dataArray.length; i++) {
      const barHeight = (dataArray[i] / 255) * canvas.height;
      ctx.fillStyle = primary;
      ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
      if (i % 4 === 0) {
        ctx.fillStyle = secondary;
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight * 0.3);
      }
      x += barWidth + 1;
    }
  }

  function drawWave(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    dataArray: Uint8Array,
    primary: string
  ) {
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = primary;
    const sliceWidth = canvas.width / dataArray.length;
    let x = 0;
    for (let i = 0; i < dataArray.length; i++) {
      const y = (dataArray[i] / 255) * (canvas.height / 2);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      x += sliceWidth;
    }
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
  }

  function drawCircle(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    dataArray: Uint8Array,
    primary: string,
    secondary: string
  ) {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) * 0.35;

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = secondary;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < dataArray.length; i++) {
      const angle = (i / dataArray.length) * 2 * Math.PI;
      const value = dataArray[i] / 255;
      const pointRadius = value * radius * 0.2;
      const hue = (i / dataArray.length) * 360;
      const x = cx + Math.cos(angle) * (radius + pointRadius * 0.5);
      const y = cy + Math.sin(angle) * (radius + pointRadius * 0.5);
      ctx.beginPath();
      ctx.arc(x, y, Math.max(pointRadius, 0.5), 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${hue}, 100%, ${50 + value * 30}%)`;
      ctx.fill();
    }
  }

  function drawParticles(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    dataArray: Uint8Array,
    primary: string
  ) {
    for (let i = 0; i < 100; i++) {
      const index = Math.floor((i / 100) * dataArray.length);
      const value = dataArray[index] / 255;
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        2 + value * 8,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = `rgba(${hexToRgb(primary)}, ${0.5 + value * 0.5})`;
      ctx.fill();
    }
  }

  return (
    <canvas
      ref={canvasRef}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
};

export default Visualizer;