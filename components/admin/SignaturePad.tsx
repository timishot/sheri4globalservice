"use client";

/* eslint-disable @next/next/no-img-element -- data URL preview */
import { useRef, useState } from "react";
import { Eraser, PenLine, Upload, X } from "lucide-react";

const WIDTH = 500;
const HEIGHT = 160;

/** Draw a signature with finger/mouse, or upload a photo of one. Produces a PNG data URL. */
export default function SignaturePad({ value, onChange }: { value: string; onChange: (dataUrl: string) => void }) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const drawing = useRef(false);
    const [drawMode, setDrawMode] = useState(false);
    const [hasInk, setHasInk] = useState(false);

    const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        return { x: ((e.clientX - rect.left) / rect.width) * WIDTH, y: ((e.clientY - rect.top) / rect.height) * HEIGHT };
    };

    const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
        const ctx = canvas.current?.getContext("2d");
        if (!ctx) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drawing.current = true;
        const { x, y } = point(e);
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = "#0a1f8f";
        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
        if (!drawing.current) return;
        const ctx = canvas.current?.getContext("2d");
        if (!ctx) return;
        const { x, y } = point(e);
        ctx.lineTo(x, y);
        ctx.stroke();
        setHasInk(true);
    };

    const end = () => {
        drawing.current = false;
    };

    const clear = () => {
        canvas.current?.getContext("2d")?.clearRect(0, 0, WIDTH, HEIGHT);
        setHasInk(false);
    };

    const useDrawing = () => {
        if (canvas.current && hasInk) onChange(canvas.current.toDataURL("image/png"));
        setDrawMode(false);
        setHasInk(false);
    };

    const upload = (file: File | undefined) => {
        if (!file) return;
        const img = new Image();
        img.onload = () => {
            // Downscale so the stored image stays small.
            const scale = Math.min(1, 600 / img.width, 240 / img.height);
            const c = document.createElement("canvas");
            c.width = Math.round(img.width * scale);
            c.height = Math.round(img.height * scale);
            c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
            onChange(c.toDataURL("image/png"));
            URL.revokeObjectURL(img.src);
        };
        img.src = URL.createObjectURL(file);
    };

    if (drawMode) {
        return (
            <div className="space-y-2">
                <canvas
                    ref={canvas}
                    width={WIDTH}
                    height={HEIGHT}
                    onPointerDown={start}
                    onPointerMove={move}
                    onPointerUp={end}
                    onPointerLeave={end}
                    className="w-full touch-none rounded-md border-2 border-dashed border-slate-300 bg-white"
                    style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
                />
                <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={useDrawing} disabled={!hasInk} className="btn-sm bg-primary text-white disabled:opacity-50">Use signature</button>
                    <button type="button" onClick={clear} className="btn-sm border border-slate-300 text-slate-700"><Eraser className="h-3.5 w-3.5" /> Clear</button>
                    <button type="button" onClick={() => setDrawMode(false)} className="btn-sm text-slate-500">Cancel</button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {value ? (
                <div className="flex items-center gap-3 rounded-md border border-slate-200 bg-white p-2">
                    <img src={value} alt="Signature" className="h-14 max-w-[200px] object-contain" />
                    <button type="button" onClick={() => onChange("")} className="btn-sm ml-auto text-red-600 hover:bg-red-50"><X className="h-3.5 w-3.5" /> Remove</button>
                </div>
            ) : (
                <p className="text-xs text-slate-500">No signature. A blank signing line will be shown.</p>
            )}
            <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => setDrawMode(true)} className="btn-sm border border-slate-300 text-slate-700 hover:bg-slate-50"><PenLine className="h-3.5 w-3.5" /> Draw</button>
                <label className="btn-sm cursor-pointer border border-slate-300 text-slate-700 hover:bg-slate-50">
                    <Upload className="h-3.5 w-3.5" /> Upload image
                    <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
                </label>
            </div>
        </div>
    );
}
