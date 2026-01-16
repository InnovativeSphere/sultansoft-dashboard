"use client";

import type { AppProps } from "next/app";
import { useState } from "react";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import "../app/global.css";
import { FaRegWindowRestore } from "react-icons/fa6";

export default function MyApp({ Component, pageProps }: AppProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
  <div className="flex min-h-screen bg-neutral-100">
  {/* Sidebar */}
  <Sidebar isOpen={sidebarOpen} />

  {/* Main content column */}
<div className="flex-1 flex flex-col transition-all duration-200 ease-in-out">
  {/* Sticky Header */}
  <div className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white shadow-sm w-full">
    {/* Header content */}
    <Header />

    {/* Sidebar toggle moved to the right */}
    <button
      onClick={() => setSidebarOpen((prev) => !prev)}
      className="flex items-center justify-center w-10 h-10 rounded-lg hover:text-gray-300 transition-colors"
      aria-label="Toggle sidebar"
    >
      <FaRegWindowRestore className="text-2xl rotate-90 text-neutral-700" />
    </button>
  </div>

  <main className="flex-1 overflow-y-auto lg:overflow-hidden">
    <Component {...pageProps} />
  </main>
</div>

</div>

  );
}
