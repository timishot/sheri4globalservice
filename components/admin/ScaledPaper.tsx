"use client";

import { useEffect, useRef, useState } from "react";

const PAPER_WIDTH = 794;

/** Shrinks the A4 paper preview to fit its column. */
export default function ScaledPaper({ children }: { children: React.ReactNode }) {
    const outer = useRef<HTMLDivElement>(null);
    const inner = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);
    const [height, setHeight] = useState<number>();

    useEffect(() => {
        const update = () => {
            if (!outer.current || !inner.current) return;
            const s = Math.min(1, outer.current.clientWidth / PAPER_WIDTH);
            setScale(s);
            setHeight(inner.current.offsetHeight * s);
        };
        update();
        const ro = new ResizeObserver(update);
        if (outer.current) ro.observe(outer.current);
        if (inner.current) ro.observe(inner.current);
        return () => ro.disconnect();
    }, []);

    return (
        <div ref={outer} className="w-full overflow-hidden" style={{ height }}>
            <div ref={inner} style={{ width: PAPER_WIDTH, transform: `scale(${scale})`, transformOrigin: "top left", margin: scale === 1 ? "0 auto" : undefined }}>
                {children}
            </div>
        </div>
    );
}
