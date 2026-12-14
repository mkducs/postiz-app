'use client';

export const Logo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      className="mt-[8px] min-w-[60px] min-h-[60px]"
    >
      <defs>
        <linearGradient id="logoMarkStem" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#93C5FD" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id="logoMarkBowl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DBEAFE" />
          <stop offset="1" stopColor="#93C5FD" />
        </linearGradient>
      </defs>
      <rect
        x="10"
        y="6"
        width="14"
        height="48"
        rx="5"
        fill="url(#logoMarkStem)"
      />
      <path
        d="M10 41L24 31V49C24 51.76 21.76 54 19 54H15C12.24 54 10 51.76 10 49V41Z"
        fill="#2DD4BF"
      />
      <path
        d="M20 6H36C44.84 6 52 13.16 52 22C52 30.84 44.84 38 36 38H24V28H35.5C38.81 28 41.5 25.31 41.5 22C41.5 18.69 38.81 16 35.5 16H20V6Z"
        fill="url(#logoMarkBowl)"
      />
      <g transform="rotate(-10 38 24)">
        <rect x="31" y="16" width="14" height="15" rx="1.5" fill="#FDE68A" />
        <rect
          x="34"
          y="20"
          width="8"
          height="1.4"
          rx="0.7"
          fill="#A16207"
          fillOpacity="0.6"
        />
        <rect
          x="34"
          y="23.5"
          width="8"
          height="1.4"
          rx="0.7"
          fill="#A16207"
          fillOpacity="0.6"
        />
        <rect
          x="34"
          y="27"
          width="5.5"
          height="1.4"
          rx="0.7"
          fill="#A16207"
          fillOpacity="0.6"
        />
        <circle cx="38" cy="16" r="1.6" fill="#2563EB" />
      </g>
    </svg>
  );
};
