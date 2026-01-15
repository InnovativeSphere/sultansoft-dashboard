import { FC } from "react";
import clsx from "clsx";
import '../../app/global.css'

interface ProgressBarProps {
  value: number; 
  className?: string;
}

const ProgressBar: FC<ProgressBarProps> = ({ value, className }) => {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div
      className={clsx(
        "w-full h-2 sm:h-2.5 rounded-full bg-gray-200 overflow-hidden",
        className
      )}
    >
      <div
        className="h-full rounded-full bg-maroon transition-none"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
};

export default ProgressBar;
