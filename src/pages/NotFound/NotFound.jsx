import React from 'react'

import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section
      dir="rtl"
      className="relative min-h-[75vh] bg-[#0a0a0a] text-white flex items-center justify-center px-4 py-16 overflow-hidden"
    >

      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(239,68,68,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,68,68,0.14) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>
      <div className="pointer-events-none absolute w-80 h-80 rounded-full bg-red-600/20 blur-3xl"></div>

      <div className="relative z-10 max-w-xl w-full bg-[#141414]/95 border border-red-500/40 rounded-3xl p-8 sm:p-10 text-center shadow-[0_0_50px_rgba(239,68,68,0.15)]">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/15 border border-red-500/40 text-red-400 text-xs font-bold tracking-wider mb-5">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
          <span>خطأ 404 • إطار غير موجود</span>
        </div>

        <p className="text-6xl sm:text-7xl font-black text-red-500 drop-shadow-[0_0_18px_rgba(239,68,68,0.45)] mb-3 select-none">
          404
        </p>





        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 !text-white text-sm font-bold !no-underline transition shadow-lg shadow-red-600/25"
          >
            العودة للرئيسية
          </Link>

          <Link
            to="/blog"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-red-500/30 text-red-300 text-sm font-semibold !no-underline transition"
          >
            تصفح المقالات
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;