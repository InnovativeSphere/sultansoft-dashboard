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

import '../../app/global.css'

const navItems = [
  { label: "Overview", icon: FaThLarge, path: "/" },
  { label: "Courses", icon: FaBook, path: "/courses" },
  { label: "Study materials", icon: FaFolderOpen, path: "/studyMaterial" },
  { label: "Messages", icon: FaEnvelope, path: "/messages" },
  { label: "Explore", icon: FaCompass, path: "/explore" },
];

const Sidebar: FC = () => {
  const router = useRouter();

  return (
    <aside
      className="
        flex flex-col
        justify-between
        w-44
        min-h-screen
        bg-[#3b000f]
        text-white
        px-6
        py-8
        
        
      "
    >
      {/* Top Section: Greeting + Navigation */}
      <div className="flex flex-col gap-12">
        <div>
          <h2 className="text-xl font-semibold">Hello, student</h2>
        </div>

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
           <NavItem
          icon={FaSignOutAlt}
          label="Sign out"
          onClick={() => router.push("/")}
        />
        </nav>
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
        text-sm
        cursor-pointer
        transition-all duration-200
        ${
          active
            ? "font-semibold text-white opacity-100"
            : "opacity-80 hover:opacity-100"
        }
        hover:translate-x-1
      `}
    >
      <Icon className="text-base" />
      <span>{label}</span>
    </div>
  );
};

export default Sidebar;
