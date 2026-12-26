import type { SVGProps } from "react";

const CSS =
  ".float{animation:float 4.5s ease-in-out infinite alternate}@keyframes float{to{transform:translateY(-14px)}}.sway{animation:sway 3.6s ease-in-out infinite alternate}@keyframes sway{to{transform:translateX(6px)}}@media (prefers-reduced-motion: reduce){.float,.sway{animation:none}}";

/** the About hero's illustration: a building on a site slab with a crane, drums and a floating molecule (its own CSS runs the float and sway) */
export function AboutHeroArt({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      role="img"
      aria-label="Illustration: a building on a site slab with a crane, drums of product and a floating molecule"
      viewBox="20 -70 570 620"
      className={className}
    >
      <style>{CSS}</style>
      <defs>
        <filter id="blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <ellipse
        cx="300"
        cy="380"
        rx="270"
        ry="70"
        fill="#000"
        opacity="0.18"
        filter="url(#blur)"
      />
      <polygon
        points="300.0,224.0 570.2,380.0 300.0,536.0 29.8,380.0"
        fill="#ffffff"
      />
      <polygon
        points="29.8,398.2 300.0,554.2 300.0,536.0 29.8,380.0"
        fill="#d7e8e4"
      />
      <polygon
        points="570.2,398.2 300.0,554.2 300.0,536.0 570.2,380.0"
        fill="#b9d6d1"
      />
      <line
        x1="300.0"
        y1="224.0"
        x2="29.8"
        y2="380.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="300.0"
        y1="224.0"
        x2="570.2"
        y2="380.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="345.0"
        y1="250.0"
        x2="74.8"
        y2="406.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="255.0"
        y1="250.0"
        x2="525.2"
        y2="406.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="390.1"
        y1="276.0"
        x2="119.9"
        y2="432.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="209.9"
        y1="276.0"
        x2="480.1"
        y2="432.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="435.1"
        y1="302.0"
        x2="164.9"
        y2="458.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="164.9"
        y1="302.0"
        x2="435.1"
        y2="458.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="480.1"
        y1="328.0"
        x2="209.9"
        y2="484.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="119.9"
        y1="328.0"
        x2="390.1"
        y2="484.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="525.2"
        y1="354.0"
        x2="255.0"
        y2="510.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <line
        x1="74.8"
        y1="354.0"
        x2="345.0"
        y2="510.0"
        stroke="#cfe3df"
        strokeWidth="1"
      />
      <polygon
        points="300.0,-36.0 311.3,-29.5 300.0,-23.0 288.7,-29.5"
        fill="#3a5a7a"
      />
      <polygon
        points="288.7,256.5 300.0,263.0 300.0,-23.0 288.7,-29.5"
        fill="#1d4166"
      />
      <polygon
        points="311.3,256.5 300.0,263.0 300.0,-23.0 311.3,-29.5"
        fill="#0b2a4a"
      />
      <polygon
        points="288.7,-52.9 468.9,51.1 457.6,57.6 277.5,-46.4"
        fill="#3bb5a5"
      />
      <polygon
        points="277.5,-36.0 457.6,68.0 457.6,57.6 277.5,-46.4"
        fill="#12998a"
      />
      <polygon
        points="468.9,61.5 457.6,68.0 457.6,57.6 468.9,51.1"
        fill="#0b6f65"
      />
      <polygon
        points="255.0,-80.2 288.7,-60.7 277.5,-54.2 243.7,-73.7"
        fill="#3a5a7a"
      />
      <polygon
        points="243.7,-55.5 277.5,-36.0 277.5,-54.2 243.7,-73.7"
        fill="#1d4166"
      />
      <polygon
        points="288.7,-42.5 277.5,-36.0 277.5,-54.2 288.7,-60.7"
        fill="#0b2a4a"
      />
      <polygon
        points="300.0,263.0 435.1,341.0 300.0,419.0 164.9,341.0"
        fill="#ffffff"
      />
      <polygon
        points="164.9,380.0 300.0,458.0 300.0,419.0 164.9,341.0"
        fill="#e6efed"
      />
      <polygon
        points="435.1,380.0 300.0,458.0 300.0,419.0 435.1,341.0"
        fill="#c9dbe0"
      />
      <polygon
        points="178.4,378.7 205.4,394.3 205.4,373.5 178.4,357.9"
        fill="#3bb5a5"
      />
      <polygon
        points="421.6,378.7 394.6,394.3 394.6,373.5 421.6,357.9"
        fill="#12998a"
      />
      <polygon
        points="221.2,403.4 248.2,419.0 248.2,398.2 221.2,382.6"
        fill="#1d4166"
      />
      <polygon
        points="378.8,403.4 351.8,419.0 351.8,398.2 378.8,382.6"
        fill="#0b2a4a"
      />
      <polygon
        points="264.0,428.1 291.0,443.7 291.0,422.9 264.0,407.3"
        fill="#1d4166"
      />
      <polygon
        points="336.0,428.1 309.0,443.7 309.0,422.9 336.0,407.3"
        fill="#12998a"
      />
      <polygon
        points="300.0,251.8 441.9,333.7 300.0,415.6 158.1,333.7"
        fill="#3bb5a5"
      />
      <polygon
        points="158.1,341.0 300.0,422.9 300.0,415.6 158.1,333.7"
        fill="#12998a"
      />
      <polygon
        points="441.9,341.0 300.0,422.9 300.0,415.6 441.9,333.7"
        fill="#0b6f65"
      />
      <polygon
        points="300.0,216.7 435.1,294.7 300.0,372.7 164.9,294.7"
        fill="#ffffff"
      />
      <polygon
        points="164.9,333.7 300.0,411.7 300.0,372.7 164.9,294.7"
        fill="#e6efed"
      />
      <polygon
        points="435.1,333.7 300.0,411.7 300.0,372.7 435.1,294.7"
        fill="#c9dbe0"
      />
      <polygon
        points="178.4,332.4 205.4,348.0 205.4,327.2 178.4,311.6"
        fill="#1d4166"
      />
      <polygon
        points="421.6,332.4 394.6,348.0 394.6,327.2 421.6,311.6"
        fill="#0b2a4a"
      />
      <polygon
        points="221.2,357.1 248.2,372.7 248.2,351.9 221.2,336.3"
        fill="#1d4166"
      />
      <polygon
        points="378.8,357.1 351.8,372.7 351.8,351.9 378.8,336.3"
        fill="#12998a"
      />
      <polygon
        points="264.0,381.8 291.0,397.4 291.0,376.6 264.0,361.0"
        fill="#3bb5a5"
      />
      <polygon
        points="336.0,381.8 309.0,397.4 309.0,376.6 336.0,361.0"
        fill="#0b2a4a"
      />
      <polygon
        points="300.0,205.5 441.9,287.4 300.0,369.3 158.1,287.4"
        fill="#3bb5a5"
      />
      <polygon
        points="158.1,294.7 300.0,376.6 300.0,369.3 158.1,287.4"
        fill="#12998a"
      />
      <polygon
        points="441.9,294.7 300.0,376.6 300.0,369.3 441.9,287.4"
        fill="#0b6f65"
      />
      <polygon
        points="300.0,170.4 435.1,248.4 300.0,326.4 164.9,248.4"
        fill="#ffffff"
      />
      <polygon
        points="164.9,287.4 300.0,365.4 300.0,326.4 164.9,248.4"
        fill="#e6efed"
      />
      <polygon
        points="435.1,287.4 300.0,365.4 300.0,326.4 435.1,248.4"
        fill="#c9dbe0"
      />
      <polygon
        points="178.4,286.1 205.4,301.7 205.4,280.9 178.4,265.3"
        fill="#1d4166"
      />
      <polygon
        points="421.6,286.1 394.6,301.7 394.6,280.9 421.6,265.3"
        fill="#12998a"
      />
      <polygon
        points="221.2,310.8 248.2,326.4 248.2,305.6 221.2,290.0"
        fill="#3bb5a5"
      />
      <polygon
        points="378.8,310.8 351.8,326.4 351.8,305.6 378.8,290.0"
        fill="#0b2a4a"
      />
      <polygon
        points="264.0,335.5 291.0,351.1 291.0,330.3 264.0,314.7"
        fill="#1d4166"
      />
      <polygon
        points="336.0,335.5 309.0,351.1 309.0,330.3 336.0,314.7"
        fill="#12998a"
      />
      <polygon
        points="300.0,159.3 441.9,241.2 300.0,323.1 158.1,241.2"
        fill="#3bb5a5"
      />
      <polygon
        points="158.1,248.4 300.0,330.3 300.0,323.1 158.1,241.2"
        fill="#12998a"
      />
      <polygon
        points="441.9,248.4 300.0,330.3 300.0,323.1 441.9,241.2"
        fill="#0b6f65"
      />
      <polygon
        points="300.0,124.2 435.1,202.2 300.0,280.2 164.9,202.2"
        fill="#ffffff"
      />
      <polygon
        points="164.9,241.2 300.0,319.2 300.0,280.2 164.9,202.2"
        fill="#e6efed"
      />
      <polygon
        points="435.1,241.2 300.0,319.2 300.0,280.2 435.1,202.2"
        fill="#c9dbe0"
      />
      <polygon
        points="178.4,239.9 205.4,255.5 205.4,234.7 178.4,219.1"
        fill="#3bb5a5"
      />
      <polygon
        points="421.6,239.9 394.6,255.5 394.6,234.7 421.6,219.1"
        fill="#0b2a4a"
      />
      <polygon
        points="221.2,264.6 248.2,280.2 248.2,259.4 221.2,243.8"
        fill="#1d4166"
      />
      <polygon
        points="378.8,264.6 351.8,280.2 351.8,259.4 378.8,243.8"
        fill="#12998a"
      />
      <polygon
        points="264.0,289.3 291.0,304.9 291.0,284.1 264.0,268.5"
        fill="#1d4166"
      />
      <polygon
        points="336.0,289.3 309.0,304.9 309.0,284.1 336.0,268.5"
        fill="#0b2a4a"
      />
      <polygon
        points="300.0,113.0 441.9,194.9 300.0,276.8 158.1,194.9"
        fill="#3bb5a5"
      />
      <polygon
        points="158.1,202.2 300.0,284.1 300.0,276.8 158.1,194.9"
        fill="#12998a"
      />
      <polygon
        points="441.9,202.2 300.0,284.1 300.0,276.8 441.9,194.9"
        fill="#0b6f65"
      />
      <polygon
        points="300.0,109.9 441.9,191.8 300.0,273.7 158.1,191.8"
        fill="#8fd3c5"
      />
      <polygon
        points="158.1,194.9 300.0,276.8 300.0,273.7 158.1,191.8"
        fill="#3bb5a5"
      />
      <polygon
        points="441.9,194.9 300.0,276.8 300.0,273.7 441.9,191.8"
        fill="#12998a"
      />
      <g className="sway">
        <line
          x1="425.0"
          y1="42.6"
          x2="425.0"
          y2="131.0"
          stroke="#7f97a8"
          strokeWidth="1.5"
        />
        <polygon
          points="423.8,116.1 450.9,131.7 426.1,146.0 399.1,130.4"
          fill="#f6d47a"
        />
        <polygon
          points="399.1,148.6 426.1,164.2 426.1,146.0 399.1,130.4"
          fill="#e2c35a"
        />
        <polygon
          points="450.9,149.9 426.1,164.2 426.1,146.0 450.9,131.7"
          fill="#c9a73f"
        />
      </g>
      <rect x="301.4" y="443.7" width="28.7" height="39.0" fill="#12998a" />
      <rect x="315.8" y="443.7" width="14.3" height="39.0" fill="#0b6f65" />
      <ellipse cx="315.8" cy="482.7" rx="14.3" ry="8.3" fill="#0b6f65" />
      <path
        d="M301.4 482.7 A14.3 8.3 0 0 0 315.8 491.0 V443.7 H301.4 Z"
        fill="#12998a"
      />
      <path
        d="M301.4 456.7 A14.3 8.3 0 0 0 330.1 456.7"
        fill="none"
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="2"
      />
      <path
        d="M301.4 469.7 A14.3 8.3 0 0 0 330.1 469.7"
        fill="none"
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="2"
      />
      <ellipse cx="315.8" cy="443.7" rx="14.3" ry="8.3" fill="#3bb5a5" />
      <rect x="351.0" y="441.1" width="28.7" height="39.0" fill="#1d4166" />
      <rect x="365.3" y="441.1" width="14.3" height="39.0" fill="#0b2a4a" />
      <ellipse cx="365.3" cy="480.1" rx="14.3" ry="8.3" fill="#0b2a4a" />
      <path
        d="M351.0 480.1 A14.3 8.3 0 0 0 365.3 488.4 V441.1 H351.0 Z"
        fill="#1d4166"
      />
      <path
        d="M351.0 454.1 A14.3 8.3 0 0 0 379.6 454.1"
        fill="none"
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="2"
      />
      <path
        d="M351.0 467.1 A14.3 8.3 0 0 0 379.6 467.1"
        fill="none"
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="2"
      />
      <ellipse cx="365.3" cy="441.1" rx="14.3" ry="8.3" fill="#3a5a7a" />
      <rect x="267.7" y="460.6" width="28.7" height="39.0" fill="#1d4166" />
      <rect x="282.0" y="460.6" width="14.3" height="39.0" fill="#0b2a4a" />
      <ellipse cx="282.0" cy="499.6" rx="14.3" ry="8.3" fill="#0b2a4a" />
      <path
        d="M267.7 499.6 A14.3 8.3 0 0 0 282.0 507.9 V460.6 H267.7 Z"
        fill="#1d4166"
      />
      <path
        d="M267.7 473.6 A14.3 8.3 0 0 0 296.3 473.6"
        fill="none"
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="2"
      />
      <path
        d="M267.7 486.6 A14.3 8.3 0 0 0 296.3 486.6"
        fill="none"
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="2"
      />
      <ellipse cx="282.0" cy="460.6" rx="14.3" ry="8.3" fill="#3a5a7a" />
      <rect x="317.2" y="463.2" width="28.7" height="39.0" fill="#12998a" />
      <rect x="331.5" y="463.2" width="14.3" height="39.0" fill="#0b6f65" />
      <ellipse cx="331.5" cy="502.2" rx="14.3" ry="8.3" fill="#0b6f65" />
      <path
        d="M317.2 502.2 A14.3 8.3 0 0 0 331.5 510.5 V463.2 H317.2 Z"
        fill="#12998a"
      />
      <path
        d="M317.2 476.2 A14.3 8.3 0 0 0 345.9 476.2"
        fill="none"
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="2"
      />
      <path
        d="M317.2 489.2 A14.3 8.3 0 0 0 345.9 489.2"
        fill="none"
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="2"
      />
      <ellipse cx="331.5" cy="463.2" rx="14.3" ry="8.3" fill="#3bb5a5" />
      <g transform="translate(96 40)">
        <g className="float">
          <line
            x1="-46"
            y1="-26"
            x2="0"
            y2="0"
            stroke="#12998a"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="0"
            y1="0"
            x2="48"
            y2="30"
            stroke="#12998a"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="-46" cy="-26" r="9" fill="#12998a" />
          <circle cx="48" cy="30" r="9" fill="#12998a" />
          <path
            d="M28 0 L14 24.2 L-14 24.2 L-28 0 L-14 -24.2 L14 -24.2 Z"
            fill="#12998a"
          />
          <circle cx="0" cy="0" r="10" fill="#ffffff" />
        </g>
      </g>
    </svg>
  );
}
