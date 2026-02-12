"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ChevronDown, X } from "lucide-react"; //

// --- Asset Imports ---
import HomeIcon from "../../assets/image/component/sidebar/HomeIcon.png";
import AppointmentsIcon from "../../assets/image/component/sidebar/AppointmentsIcon.png";
import ProfileIcon from "../../assets/image/component/sidebar/ProfileIcon.png";
import CommunityIcon from "../../assets/image/component/sidebar/CommunityIcon.png";
import DoctorMalePlaceholder from "../../assets/image/component/sidebar/placeholder/MaleDoctor.jpeg";

interface SidebarProps {
  onItemClick: () => void;
  isOpen: boolean;    // Controlled by Navbar/Layout
  onClose: () => void; // Function to close the sidebar
}

export default function Sidebar({ onItemClick, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  
  // States for dropdowns
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isAppointmentsOpen, setIsAppointmentsOpen] = useState(false);
  
  const profileRef = useRef<HTMLDivElement>(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dropdownLinks = [
    { name: "مساعدة", href: "/help" },
    { name: "من نحن", href: "/about" },
    { name: "الإشعارات", href: "/notifications" },
    { name: "تسجيل الخروج", href: "/logout", color: "text-red-500" },
  ];

  return (
    <>
      {/* 1. Mobile Background Overlay (Blur/Darken) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* 2. Responsive Sidebar Container */}
      <nav 
        className={`
          fixed lg:static top-0 right-0 h-screen z-[70] 
          flex flex-col bg-white border-l border-slate-200 shadow-sm transition-transform duration-300
          /* Mobile: min-width 340px, default width 280px */
          w-[280px] min-w-[280px] 
          /* Responsive logic: Slide in from right */
          ${isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
          p-4 pt-10 lg:pt-20 
        `} 
        dir="rtl"
      >
        {/* Mobile Close Button */}
        <button 
          onClick={onClose} 
          className="lg:hidden absolute left-4 top-4 p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        {/* --- Navigation Links Section --- */}
        <div className="space-y-2 flex-1 mt-8 lg:mt-0 overflow-y-auto no-scrollbar">
          
          {/* الرئيسية (Home) */}
          <Link
            href="/dashboard"
            onClick={() => { onItemClick(); onClose(); }}
            className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-semibold ${
              pathname === "/dashboard" 
              ? "bg-(--primary-color) text-white shadow-md shadow-blue-100" 
              : "text-slate-500 hover:bg-[#b7f5ef]"
            }`}
          >
            <div className={`relative w-6 h-6 ${pathname === "/dashboard" ? "brightness-0 invert" : ""}`}>
              <Image src={HomeIcon} alt="الرئيسية" fill className="object-contain" />
            </div>
            <span className="text-sm">الرئيسية</span>
          </Link>

          {/* المواعيد (Appointments Dropdown) */}
          <div className="flex flex-col">
            <button
              onClick={() => setIsAppointmentsOpen(!isAppointmentsOpen)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all font-semibold cursor-pointer hover:bg-[#5AC5C580] ${
                isAppointmentsOpen ? "bg-blue-50 text-gray-600" : "text-slate-500 hover:bg-[#5AC5C580]"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="relative w-6 h-6">
                  <Image src={AppointmentsIcon} alt="المواعيد" fill className="object-contain" />
                </div>
                <span className="text-sm">المواعيد</span>
              </div>
              <ChevronDown 
                size={16} 
                className={`transition-transform duration-200 ${isAppointmentsOpen ? "rotate-180" : ""}`} 
              />
            </button>

            {isAppointmentsOpen && (
              <div className="mr-8 mt-2 space-y-1 animate-in fade-in slide-in-from-top-1 duration-200">
                <Link
                  href="/dashboard/appointments/list"
                  onClick={() => { onItemClick(); onClose(); }}
                  className="block px-4 py-2 text-sm text-slate-500 font-medium hover:bg-[#5AC5C580] rounded-xl transition-all"
                >
                  •   مواعيدي
                </Link>
                <Link
                  href="/dashboard/appointments/add"
                  onClick={() => { onItemClick(); onClose(); }}
                  className="block px-4 py-2 text-sm text-slate-500 font-medium hover:bg-[#b7f5ef] rounded-xl transition-all"
                >
                  •  اعدادات المواعيد
                </Link>
              </div>
            )}
          </div>

          {/* الملف الشخصي (Profile) */}
          <Link
            href="/dashboard/profile"
            onClick={() => { onItemClick(); onClose(); }}
            className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-semibold ${
              pathname === "/dashboard/profile" 
              ? "bg-(--primary-color) text-white shadow-md shadow-blue-100" 
              : "text-slate-500 hover:bg-[#5AC5C580]"
            }`}
          >
            <div className={`relative w-6 h-6 ${pathname === "/dashboard/profile" ? "brightness-0 invert" : ""}`}>
              <Image src={ProfileIcon} alt="الملف الشخصي" fill className="object-contain" />
            </div>
            <span className="text-sm">الملف الشخصي</span>
          </Link>

          {/* منتدى (Community) */}
          <Link
            href="/dashboard/community"
            onClick={() => { onItemClick(); onClose(); }}
            className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-semibold  ${
              pathname === "/dashboard/community" 
              ? "bg-(--primary-color) text-white shadow-md shadow-blue-100" 
              : "text-slate-500 hover:bg-[#5AC5C580]"
            }`}
          >
            <div className={`relative w-6 h-6 ${pathname === "/dashboard/community" ? "brightness-0 invert" : ""}`}>
              <Image src={CommunityIcon} alt="منتدى" fill className="object-contain" />
            </div>
            <span className="text-sm">منتدى</span>
          </Link>
        </div>

        {/* --- Doctor Profile Section --- */}
        <div className="mt-auto border-t border-slate-100 pt-6 mb-10 lg:mb-20 relative" ref={profileRef}>
          {isProfileDropdownOpen && (
            <div className="absolute bottom-full left-0 right-0 mb-4 bg-white border border-slate-100 rounded-2xl shadow-md z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="flex flex-col py-2">
                {dropdownLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-5 py-3 text-sm font-bold hover:bg-[#5AC5C580] transition-colors ${link.color || "text-slate-700"}`}
                    onClick={() => { setIsProfileDropdownOpen(false); onClose(); }}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <button 
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            className={`w-full flex items-center gap-3 cursor-pointer px-2 py-2 rounded-2xl transition-all ${isProfileDropdownOpen ? "bg-slate-50 shadow-inner" : "hover:bg-[#b7f5ef]"}`}
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm shrink-0">
              <Image src={DoctorMalePlaceholder} alt="Doctor Profile" fill className="object-cover" />
            </div>
            <div className="flex flex-col text-right overflow-hidden">
              <span className="text-sm font-bold text-slate-900 truncate">د. مجدي أمين جرجس</span>
              <span className="text-[11px] text-slate-400 font-medium">أخصائي باطنة</span>
            </div>
          </button>
        </div>
      </nav>
    </>
  );
}