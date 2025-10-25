"use client";

import Image from "next/image";
import { useMemo } from "react";
import leavesImg from "@/assets/leaves.png";

type Spec = {
  id: number;
  top: number;
  left: number;
  size: number;
  rot: number;
  opacity: number;
  dur: number;
  delay: number;
};

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

const LeavesPng = ({ count = 8 }: { count?: number }) => {
  const specs: Spec[] = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      top: Number(rand(4, 86).toFixed(2)),
      left: Number(rand(4, 86).toFixed(2)),
      size: Math.round(rand(28, 156)),
      rot: Number(rand(0, 360).toFixed(1)),
      opacity: Number(rand(0.35, 0.95).toFixed(2)),
      dur: Number(rand(6, 14).toFixed(2)),
      delay: Number(rand(0, 6).toFixed(2)),
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0" aria-hidden>
      {specs.map((s) => (
        <div
          key={s.id}
          className="leaf-image"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            transform: `rotate(${s.rot}deg) scale(1)`,
            animation: `leaf-float ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        >
          <Image src={leavesImg} alt="" width={s.size} height={s.size} priority={false} />
        </div>
      ))}
    </div>
  );
};

export default LeavesPng;
