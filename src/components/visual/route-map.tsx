"use client";

import { motion, useReducedMotion } from "motion/react";

const ARC = "M 130 250 C 260 40, 540 40, 670 250";
const SEA = "M 130 262 C 270 372, 530 372, 670 262";

/** Toronto to Dhaka: the Balaka egret flies the air route, a box travels the sea route. */
export function RouteMap({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 800 380"
      className={className}
      role="img"
      aria-label="Shipping route between Toronto and Dhaka, by air and by sea"
    >
      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={i}
          cx="400"
          cy="250"
          rx={360 - i * 75}
          ry={190 - i * 40}
          fill="none"
          stroke="#fff"
          strokeOpacity="0.07"
        />
      ))}
      <motion.path
        d={ARC}
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 1.8, ease: [0.16, 1, 0.3, 1] }}
      />
      <path
        d={SEA}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="3 9"
        strokeLinecap="round"
      />
      <text
        x="400"
        y="64"
        textAnchor="middle"
        fill="#fff"
        className="text-[28px] sm:text-[17px]"
        fontWeight="700"
      >
        By air
      </text>
      <text
        x="400"
        y="372"
        textAnchor="middle"
        fill="#fff"
        fillOpacity="0.75"
        className="text-[28px] sm:text-[17px]"
        fontWeight="700"
      >
        By sea
      </text>

      {/* Hidden by CSS under reduced motion, so server and client markup match. */}
      <g
        className="route-egret motion-reduce:hidden"
        style={{ offsetPath: `path("${ARC}")` }}
      >
        <image
          href="/brand/mark-light.svg"
          x="-48"
          y="-34"
          width="96"
          height="34"
        />
      </g>
      <g
        className="route-box motion-reduce:hidden"
        style={{ offsetPath: `path("${SEA}")` }}
      >
        <rect x="-13" y="-13" width="26" height="24" fill="#e0b27a" />
        <rect x="-4" y="-13" width="8" height="24" fill="#c18f55" />
      </g>

      {[
        { x: 130, name: "Toronto" },
        { x: 670, name: "Dhaka" },
      ].map((c) => (
        <g key={c.name}>
          <circle
            cx={c.x}
            cy="256"
            r="10"
            fill="#da171d"
            className="route-ping"
            style={{ transformOrigin: `${c.x}px 256px` }}
          />
          <circle
            cx={c.x}
            cy="256"
            r="10"
            fill="#da171d"
            stroke="#fff"
            strokeWidth="3"
          />
          <text
            x={c.x}
            y="306"
            textAnchor="middle"
            fill="#fff"
            className="text-[38px] sm:text-[26px]"
            fontWeight="800"
          >
            {c.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
