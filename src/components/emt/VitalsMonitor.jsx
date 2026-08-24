import React, { useEffect, useRef } from 'react';
import { Activity, Heart, Thermometer, Droplet, Wind } from 'lucide-react';

export const VitalsMonitor = ({ vitals }) => {
  const canvasRef = useRef(null);

  // Animated canvas ECG trace
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let x = 0;

    const width = canvas.width;
    const height = canvas.height;
    const midY = height / 2;

    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, width, height);

    const render = () => {
      // Draw lead grid lines
      ctx.strokeStyle = 'rgba(14, 165, 233, 0.15)';
      ctx.lineWidth = 0.5;

      // Clear small leading slice
      ctx.fillStyle = '#090d16';
      ctx.fillRect(x, 0, 15, height);

      // Draw ECG PQRST complex
      ctx.beginPath();
      ctx.strokeStyle = '#10b981'; // Green ECG trace line
      ctx.lineWidth = 2;
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 4;

      const prevX = x - 1 < 0 ? width : x - 1;
      ctx.moveTo(prevX, midY);

      // Pattern cycle every 80px
      const cycle = x % 80;
      let y = midY;
      if (cycle > 25 && cycle < 30) y = midY - 6; // P wave
      else if (cycle >= 35 && cycle < 38) y = midY + 8; // Q wave
      else if (cycle >= 38 && cycle < 44) y = midY - 38; // R spike
      else if (cycle >= 44 && cycle < 48) y = midY + 14; // S wave
      else if (cycle >= 55 && cycle < 65) y = midY - 10; // T wave

      ctx.lineTo(x, y);
      ctx.stroke();

      x = (x + 2) % width;
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase flex items-center">
          <Activity className="w-4 h-4 mr-1.5 animate-pulse text-emerald-400" />
          Real-Time Live Telemetry Stream
        </h4>
        <span className="text-[10px] font-mono text-slate-400 font-semibold">LEAD II ECG TELEMETRY</span>
      </div>

      {/* Canvas ECG Waveform */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
        <canvas ref={canvasRef} width={600} height={100} className="w-full h-24 block" />
        <div className="absolute top-2 right-3 text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
          ST ELEVATION PATTERN DETECTED
        </div>
      </div>

      {/* Vitals Numeric Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[10px] font-mono text-slate-400 block">HEART RATE</span>
          <div className="text-xl font-mono font-black text-emerald-400">{vitals.hr} <span className="text-xs font-normal">bpm</span></div>
        </div>
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[10px] font-mono text-slate-400 block">BLOOD PRESSURE</span>
          <div className="text-xl font-mono font-black text-rose-400">{vitals.bpSystolic}/{vitals.bpDiastolic}</div>
        </div>
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[10px] font-mono text-slate-400 block">SpO2 SATURATION</span>
          <div className="text-xl font-mono font-black text-sky-400">{vitals.spo2}%</div>
        </div>
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[10px] font-mono text-slate-400 block">RESPIRATORY RATE</span>
          <div className="text-xl font-mono font-black text-amber-300">{vitals.rr} <span className="text-xs font-normal">/min</span></div>
        </div>
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[10px] font-mono text-slate-400 block">TEMPERATURE</span>
          <div className="text-xl font-mono font-black text-white">{vitals.temp}°F</div>
        </div>
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center">
          <span className="text-[10px] font-mono text-slate-400 block">GLUCOSE (BGL)</span>
          <div className="text-xl font-mono font-black text-slate-200">{vitals.glucose} <span className="text-xs font-normal">mg/dL</span></div>
        </div>
      </div>

      <div className="text-[10px] text-slate-400 font-mono text-center">
        * Simulated live patient telemetry for demonstration purposes.
      </div>
    </div>
  );
};
