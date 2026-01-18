import { FC } from "react";
import "../../app/global.css";
import { FaUserCircle } from "react-icons/fa";

const Header: FC = () => {
  return (
    <header className="w-full h-10 sticky-top bg-white flex items-center justify-between  py-4 ">
      <h1 className="text-xl font-bold text-[#3b000f] ">Sultansoft Academy</h1>
      <div className="flex justify-end">
        <div className="flex items-center gap-2">
          <FaUserCircle className="text-black text-2xl" />
          <div className="text-right leading-tight">
            <p className="text-[12px] text-black font-medium">Mustapha Hussein</p>
            <p className="text-xs opacity-80 text-black">Student</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
