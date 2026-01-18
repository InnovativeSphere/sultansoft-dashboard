"use client";

import { FC } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import {
  FaThLarge,
  FaBook,
  FaFolderOpen,
  FaEnvelope,
  FaCompass,
  FaSignOutAlt,
} from "react-icons/fa";

import menu from "@/assets/images/menu.jpg";
import "../../app/global.css";

const navItems = [
  { label: "Overview", icon: FaThLarge, path: "/" },
  { label: "Courses", icon: FaBook, path: "/courses" },
  { label: "Materials", icon: FaFolderOpen, path: "/studyMaterial" },
  { label: "Messages", icon: FaEnvelope, path: "/messages" },
  { label: "Explore", icon: FaCompass, path: "/explore" },
];

interface SidebarProps {
  isOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: FC<SidebarProps> = ({ isOpen, setSidebarOpen }) => {
  const router = useRouter();

  return (
    <aside
      className={`
        sticky top-0
        flex flex-col justify-between
        bg-[#3b000f] text-white
        h-screen
        transition-all duration-500 ease-in-out
        ${isOpen ? "w-44" : "w-14"}
        relative
        overflow-hidden
      `}
    >
      {/* Toggle bubble */}
      <button
        onClick={() => setSidebarOpen((prev) => !prev)}
        aria-label="Toggle navigation"
        className="
    absolute top-8 -right-5
    w-8 h-8
    rounded-full
    bg-white
    flex items-center justify-center
    shadow-md
    ring-2 ring-transparent
    hover:ring-red-800
    transition-all duration-300
    hover:scale-110
    z-50
  "
      >
        <Image src={menu} alt="Toggle navigation" width={14} height={14} />
      </button>

      <div className="flex flex-col py-8 gap-4">
        {isOpen && (
          <h2 className="text-xl font-semibold whitespace-nowrap mx-2">
            Hello, student
          </h2>
        )}

        {/* Navigation */}
        <nav className="flex flex-col gap-4">
          {navItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              active={router.pathname === item.path}
              onClick={() => router.push(item.path)}
              isOpen={isOpen}
            />
          ))}
        </nav>
      </div>

      {/* Bottom: Sign out */}
      <div className="pb-8 flex justify-center">
        <button
          onClick={() => router.push("/")}
          className={`
      flex items-center
      ${isOpen ? "justify-start pl-3 pr-3 gap-2" : "justify-center"}
      bg-red-600 hover:bg-red-700
      text-white text-sm font-semibold
      rounded-md
      w-full h-10
      mx-2
      transition-colors
    `}
        >
          <FaSignOutAlt className="text-base" />
          {isOpen && (
            <span className="text-xs whitespace-nowrap">Sign out</span>
          )}
        </button>
      </div>
    </aside>
  );
};

interface NavItemProps {
  icon: FC<{ className?: string }>;
  label: string;
  active?: boolean;
  onClick?: () => void;
  isOpen: boolean;
}

const NavItem: FC<NavItemProps> = ({
  icon: Icon,
  label,
  active,
  onClick,
  isOpen,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        flex items-center justify-left
        w-full h-10
        cursor-pointer
        transition-all duration-200
        ${active ? "font-semibold opacity-100" : "opacity-80 hover:opacity-100"}
        hover:translate-x-1
        mt-2
        mx-3
      `}
    >
      <Icon className="text-base" />
      {isOpen && <span className="ml-3 text-sm">{label}</span>}
    </div>
  );
};

export default Sidebar;
