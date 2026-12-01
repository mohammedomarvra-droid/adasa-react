import React from 'react'

import { Link, NavLink } from "react-router-dom";
import getNavLinkClass from '../getNavLinkClass/getNavLinkClass';

function Navbar() {
  

  return (
    <header className="sticky top-0 z-50 bg-[#0d0d0d]/95 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        
        <div className="flex items-center gap-3 ">
          <img src="/logo-adasa.png" alt="" className='w-9 h-9 rounded-xl object-cover border border-neutral-700' />
          <div className="flex flex-col leading-tight">
            <span className="text-white font-bold text-base">عدسة</span>
            <span className="text-neutral-400 text-xs">عالم التصوير الفوتوغرافي</span>
          </div>
        </div>


        <nav className="flex items-center gap-2 md:gap-4 border border-gray-500 px-3 py-1.5 rounded-full">
          <NavLink to="/" end className={getNavLinkClass}>
            الرئيسية
          </NavLink>
          <NavLink to="/blog" className={getNavLinkClass}>
            المدونة
          </NavLink>
          <NavLink to="/about" className={getNavLinkClass}>
            من نحن
          </NavLink>
        </nav>

      
        <div className="flex items-center gap-3">
          <Link
            to="/blog"
            className="px-4 py-2 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium no-underline transition"
          >
            ابدأ القراءة
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;