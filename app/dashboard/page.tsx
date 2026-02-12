"use client";
import React, { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import {
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  Users,
  Building2,
  Hospital,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

import Whoweareimage from "../../assets/image/dashboard/whoweare.png";

// Animation settings
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const dataPie = [
  { name: "Completed", value: 400 },
  { name: "Canceled", value: 150 },
  { name: "Deleted", value: 100 },
];
const COLORS = ["#14b8a6", "#0f766e", "#f43f5e"];

export default function StandaloneDashboard() {
  const [searchTerm, setSearchTerm] = useState("");

  const todayAppointments = [
    { name: "أمير وعد", time: "7:00 مساءً", place: "العيادة", status: "مكتمل" },
    {
      name: "قاسم جمعة",
      time: "8:00 مساءً",
      place: "مشفى المجتهد",
      status: "ملغى",
    },
    {
      name: "أحسن تحسين",
      time: "10:00 مساءً",
      place: "مشفى الجراحي",
      status: "معتذر",
    },
    {
      name: "لؤي جرجس",
      time: "10:30 مساءً",
      place: "مركز أميرة",
      status: "قيد الانتظار",
    },
  ];

  // Filter logic for the search bar
  const filteredAppointments = todayAppointments.filter(
    (app) => app.name.includes(searchTerm) || app.place.includes(searchTerm),
  );

  return (
    <div className="min-h-screen   font-cairo py-6 px-4 md:px-10" dir="rtl">
      {/* --- MAIN GRID LAYOUT --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT AREA: Banner and Statistics (8 Columns) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Section: About Us Banner */}
          <motion.div
            {...fadeIn}
            className="bg-[#14818E17] p-2 flex flex-col md:flex-row items-center justify-between relative overflow-hidden min-h-5"
          >
            <div className="z-10 text-center md:text-right">
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">
                تعرف علينا
              </h2>
              <p className="text-slate-700 text-lg mb-8 max-w-xs leading-relaxed">
                نحن نوفر لك الأدوات الذكية لإدارة مواعيدك ومرضاك بكفاءة عالية.
              </p>
              <button className="bg-[#4db6ac] text-white px-10 py-3 rounded-xl font-bold shadow-lg hover:scale-105 transition-transform">
                هنا من اجلك
              </button>
            </div>
            <img
              src={Whoweareimage.src}
              alt="Doctor"
              className="h-30 md:h-50 object-contain mt-6 md:mt-0 relative z-10"
            />
          </motion.div>

          {/* Section: Pie Chart & Small Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Small Statistics Cards (Stacked Right of Chart in RTL) */}
            <motion.div
              {...fadeIn}
              transition={{ delay: 0.3 }}
              className="md:col-span-5 flex flex-col justify-between gap-4"
            >
              {[
                {
                  label: "بالمشفى",
                  count: 45,
                  color: "text-blue-500",
                  bg: "bg-blue-50",
                  icon: <Hospital />,
                },
                {
                  label: "بالعيادة",
                  count: 67,
                  color: "text-teal-500",
                  bg: "bg-teal-50",
                  icon: <Users />,
                },
                {
                  label: "بالمركز",
                  count: 136,
                  color: "text-orange-500",
                  bg: "bg-orange-50",
                  icon: <Building2 />,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white flex-1 p-5 rounded-3xl shadow-sm border border-slate-50 flex items-center justify-between hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-12 h-12 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center`}
                  >
                    {item.icon}
                  </div>
                  <p className="text-xs font-bold text-gray-400">
                    {item.label}
                  </p>
                  <div className="text-left">
                    <p className="text-2xl font-black text-slate-800 leading-none">
                      {item.count}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Chart Area */}
            <motion.div
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="md:col-span-7 bg-white rounded-[30px] p-6 shadow-sm border border-slate-50"
            >
              <h3 className="font-bold text-slate-800 text-center mb-4">
                إحصائيات المواعيد
              </h3>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dataPie}
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {dataPie.map((_, index) => (
                        <Cell key={index} fill={COLORS[index]} stroke="none" />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-6 text-xs font-bold text-slate-400 mt-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#f43f5e]"></span>{" "}
                  محذوف
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#0f766e]"></span>{" "}
                  ملغى
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#14b8a6]"></span>{" "}
                  مكتمل
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Schedule */}
        <motion.div
          {...fadeIn}
          transition={{ delay: 0.4 }}
          className="lg:col-span-4 bg-white rounded-[35px] shadow-sm p-4 flex flex-col min-h-87.5 border border-slate-50"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-slate-800 text-xl">جدول المواعيد</h3>
            <Link
              href="#"
              className="text-teal-500 text-sm font-bold hover:underline"
            >
              عرض الكل
            </Link>
          </div>

          <div className="flex items-center justify-between mb-8 bg-slate-50 p-4 rounded-2xl">
            <div className="flex gap-2">
              <ChevronRight
                size={20}
                className="cursor-pointer text-slate-400 hover:text-teal-500"
              />
              <ChevronLeft
                size={20}
                className="cursor-pointer text-slate-400 hover:text-teal-500"
              />
            </div>
            <span className="font-bold text-slate-700">يناير 2023</span>
          </div>

          <div className="space-y-8 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {[
              {
                name: "وليد محسن",
                time: "10:00AM - 10:30AM",
                day: "14",
                dayName: "Fri",
              },
              {
                name: "أمجد جمعة",
                time: "10:30AM - 11:00AM",
                day: "15",
                dayName: "Sat",
              },
              {
                name: "وائل قحطان",
                time: "11:00AM - 11:30AM",
                day: "15",
                dayName: "Sat",
              },
              {
                name: "أميرة خوجاج",
                time: "11:30AM - 12:00PM",
                day: "15",
                dayName: "Sat",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 group cursor-pointer transition-all"
              >
                <ChevronLeft
                  size={16}
                  className="text-teal-500 group-hover:text-teal-500"
                />
                <div className="flex-1 text-left flex flex-col items-end">
                  <span className="font-bold text-slate-700 group-hover:text-teal-600 transition-colors text-lg">
                    {item.name}
                  </span>
                  <span className="text-xs text-teal-500 font-mono">
                    {item.time}
                  </span>
                </div>
                <div className="min-w-16.25 p-3 bg-teal-500 rounded-2xl border border-slate-100 flex flex-col items-center group-hover:bg-teal-500 group-hover:text-white transition-all shadow-sm">
                  <span className="text-[10px] font-bold uppercase mb-1">
                    {item.dayName}
                  </span>
                  <span className="text-2xl font-black">{item.day}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* --- BOTTOM SECTION: TODAY'S APPOINTMENTS TABLE --- */}
      <motion.div
        {...fadeIn}
        transition={{ delay: 0.5 }}
        className="mt-8 bg-white rounded-[35px] shadow-sm overflow-hidden border border-slate-50"
      >
        <div className="p-3 bg-[#4db6ac] flex justify-between items-center text-white shadow-md">
          <h3 className="font-bold text-lg">مواعيد اليوم</h3>
          <span className="text-xs font-medium opacity-90">
            {" "}
            <Link
              href="#"
              className="text-white-500 text-sm font-bold hover:underline"
            >
              عرض الكل
            </Link>
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="text-slate-500 text-sm bg-[#66BDC5]">
                <th className="p-6 font-bold">اسم صاحب الموعد</th>
                <th className="p-6 font-bold">الوقت</th>
                <th className="p-6 font-bold">المكان</th>
                <th className="p-6 font-bold">الحالة</th>
              </tr>
            </thead>
            <tbody className="text-slate-600 divide-y divide-slate-50">
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((row, i) => (
                  <tr
                    key={i}
                    className="hover:bg-slate-50/80 transition-all cursor-pointer group"
                  >
                    <td className="p-6 font-bold group-hover:text-teal-600">
                      {row.name}
                    </td>
                    <td className="p-6">{row.time}</td>
                    <td className="p-6 text-slate-500">{row.place}</td>
                    <td className="p-6">
                      <span
                        className={`px-4 py-1.5 rounded-full text-[10px] font-bold ${
                          row.status === "مكتمل"
                            ? "bg-green-50 text-green-600"
                            : "bg-orange-50 text-orange-600"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="p-10 text-center text-slate-400 italic"
                  >
                    لا توجد مواعيد تطابق بحثك
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
