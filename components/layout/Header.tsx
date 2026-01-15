import { FC } from "react";
import '../../app/global.css'

const Header: FC = () => {
  return (
    <header className="w-full h-16 bg-white flex items-center justify-between px-8 py-4 shadow-md">
      <h1 className="text-xl font-bold text-[#3b000f] ">Sultansoft Academy</h1>
    </header>
  );
};

export default Header;
