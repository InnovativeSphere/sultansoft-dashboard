"use client";

import type { AppProps } from "next/app";
import { useState } from "react";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import "../app/global.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-neutral-100">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col transition-all duration-200 ease-in-out">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white ">
          <Header />
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto lg:overflow-hidden">
          <Component {...pageProps} />
        </main>
      </div>
    </div>
  );
}
