"use client";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // 1. Create the state for the mobile menu
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="fixed top-0 left-0 right-0 z-60">
        {/* 2. Pass the toggle function to the Navbar */}
        <Navbar onMenuClick={() => setSidebarOpen(!isSidebarOpen)} />
      </div>

      <div className="flex pt-16">
        {/* Sidebar - Right aligned for RTL */}
        <aside 
          className={`
            fixed top-16 bottom-0 right-0 z-50 bg-white border-l border-slate-200 transition-transform duration-300
            w-64 lg:translate-x-0 
            ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          <Sidebar onItemClick={() => setSidebarOpen(false)} />
        </aside>

        {/* Content - Pushed to the left because of mr-64 */}
        <main className="flex-1 lg:mr-64 p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}