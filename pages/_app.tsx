import type { AppProps } from "next/app";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import '../app/global.css'

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className="flex min-h-screen bg-neutral-100">
      {/* Sidebar: full height */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto">
          <Component {...pageProps} />
        </main>
      </div>
    </div>
  );
}
