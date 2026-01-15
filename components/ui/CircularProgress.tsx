import { FC } from "react";
import clsx from "clsx";
import '../../app/global.css'

interface CircularProgressProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

const CircularProgress: FC<CircularProgressProps> = ({
  value,
  size = 96,
  strokeWidth = 8,
  className,
}) => {
  const safeValue = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeValue / 100) * circumference;

  return (
    <div
      className={clsx("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="rotate-[-90deg]">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          className="fill-none stroke-gray-200"
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="fill-none stroke-maroon"
          strokeLinecap="round"
        />
      </svg>

      <span className="absolute text-sm sm:text-base font-semibold text-gray-800">
        {safeValue}%
      </span>
    </div>
  );
};

export default CircularProgress;
