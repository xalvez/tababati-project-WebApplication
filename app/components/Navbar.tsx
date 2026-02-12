"use client";
import { useState, useRef, useEffect } from "react";
import Logotababati from "../../assets/image/logo/tababati-logo.png";
import searchbar_image from "../../assets/image/component/navbar/searchbar/searchbar.png";
import noti_icon from "../../assets/image/component/navbar/notification-icon/not-icon.png";


// Import your placeholder image for empty notifications
import EmptyNotiImage from "../../assets/image/component/navbar/notification-icon/notification-empty.png";

export default function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const [isNotiOpen, setIsNotiOpen] = useState(false);
  const [notifications, setNotifications] = useState([]); // Empty array to show the "No Notifications" state
  const notiRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notiRef.current && !notiRef.current.contains(event.target as Node)) {
        setIsNotiOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="h-20 w-full bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between shadow-sm relative z-50"
      dir="rtl"
    >
      {/* 1. RIGHT SIDE: Logo */}
      <div className="flex items-center">
        <div className="w-32 md:w-40 flex items-center justify-center">
          <img
            src={Logotababati.src}
            alt="Tababati Logo"
            className="object-contain"
          />
        </div>
      </div>

      {/* 2. CENTER: Search Bar */}
      <div className="flex-1 max-w-xl mx-4 md:mx-12 hidden md:block">
        <div className="relative group">
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
            <img
              src={searchbar_image.src}
              alt="Search Icon"
              className="object-contain w-5"
            />
          </span>
          <input
            type="text"
            placeholder="ابحث عن دكتور , مشفى ..."
            className="w-full h-10 bg-slate-50 border border-slate-200 rounded-[10px] py-2 pr-12 pl-4 text-sm text-gray-700 focus:ring-2 focus:ring-blue-300 outline-none text-right"
          />
        </div>
      </div>

      <div className="flex items-center gap-3" ref={notiRef}>
        {/* Notification Icon & Dropdown Container */}
        <div className=" absolute left-50">
          <div
            onClick={() => setIsNotiOpen(!isNotiOpen)}
            className=" p-3 text-slate-600 bg-white shadow-[0_5px_25px_-4px_rgba(0,0,0,0.3),0_8px_10px_-6px_rgba(0,0,0,0.3)] hover:bg-gray-50 transition-all duration-300 rounded-full cursor-pointer left-0.5"
          >
            <img
              src={noti_icon.src}
              alt="Notification Icon"
              className="object-contain w-5"
            />
            {/* Red dot if there are notifications */}
            {notifications.length > 0 && (
              <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
            )}
          </div>

          {/* Notification Window */}
          {isNotiOpen && (
            <div className="absolute top-full mt-2 left-0 w-150 bg-white border border-slate-100 rounded-2xl shadow-2xl py-6 px-4 animate-in fade-in zoom-in-95 duration-200">
              <h3 className="text-right font-bold text-slate-800 mb-4 px-2">
                الإشعارات
              </h3>

              <div className="flex flex-col items-center justify-center min-h-50">
                {notifications.length > 0 ? (
                  <div className="w-full space-y-3">
                    <p className="text-sm text-slate-600 text-right p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
                      إشعار جديد: تم حجز موعد جديد
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center">
                    <div className="w-50 h-50 mb-4 bg-slate-50 rounded-full flex items-center justify-center">
                      <img
                        src={EmptyNotiImage.src}
                        alt="No Notifications"
                        className="w-40"
                      />
                    </div>
                    <p className="text-slate-400 text-sm font-medium">
                      لا توجد إشعارات حالياً
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Hamburger Button */}
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-slate-100 rounded-lg lg:hidden text-slate-600"
        >
          ☰
        </button>
      </div>
    </header>
  );
}
