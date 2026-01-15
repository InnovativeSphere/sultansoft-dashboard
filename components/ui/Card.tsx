import { FC, ReactNode } from "react";
import clsx from "clsx";
import '../../app/global.css'

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card: FC<CardProps> = ({ children, className }) => {
  return (
    <div
      className={clsx(
        "w-full rounded-xl  p-4 sm:p-5 shadow-sm border border-gray-200",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
