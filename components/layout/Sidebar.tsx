"use client";

import { FC } from "react";
import { useRouter } from "next/router";
import {
  FaThLarge,
  FaBook,
  FaFolderOpen,
  FaEnvelope,
  FaCompass,
  FaSignOutAlt,
} from "react-icons/fa";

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
}

const Sidebar: FC<SidebarProps> = ({ isOpen }) => {
  const router = useRouter();

  return (
    <aside
      className={`
        sticky top-0
        flex flex-col justify-between
        bg-[#3b000f] text-white
        h-screen
        transition-all duration-500 ease-in-out
        ${isOpen ? "w-44 px-6" : "w-0 px-0"}
        overflow-hidden
      `}
    >
      {/* Top */}
      <div className="flex flex-col gap-12 py-8">
        {/* Greeting */}
        <h2 className="text-xl font-semibold whitespace-nowrap">
          Hello, student
        </h2>

        {/* Navigation */}
        <nav className="flex flex-col gap-7">
          {navItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              active={router.pathname === item.path}
              onClick={() => router.push(item.path)}
            />
          ))}
        </nav>
      </div>

      {/* Bottom */}
      <div className="pb-8">
        <button
          onClick={() => router.push("/")}
          className="
            w-full flex items-center gap-3
            px-4 py-3
            rounded-lg
            bg-red-600 hover:bg-red-700
            text-white text-sm font-semibold
            transition-colors
          "
        >
          <FaSignOutAlt />
          <span className="whitespace-nowrap">Sign out</span>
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
}

const NavItem: FC<NavItemProps> = ({ icon: Icon, label, active, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        flex items-center gap-4
        text-sm cursor-pointer
        whitespace-nowrap
        transition-all duration-200
        ${active ? "font-semibold opacity-100" : "opacity-80 hover:opacity-100"}
        hover:translate-x-1
      `}
    >
      <Icon className="text-base" />
      <span>{label}</span>
    </div>
  );
};

export default Sidebar;
