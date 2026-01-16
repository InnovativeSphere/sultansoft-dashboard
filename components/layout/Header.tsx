import { FC } from "react";
import "../../app/global.css";
import { FaUserCircle } from "react-icons/fa";

const Header: FC = () => {
  return (
    <header className="w-full h-10 sticky-top bg-white flex items-center justify-between  py-4 ">
      <h1 className="text-xl font-bold text-[#3b000f] ">Sultansoft Academy</h1>
    
    </header>
  );
};

export default Header;
