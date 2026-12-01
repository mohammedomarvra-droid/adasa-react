import React from 'react'

import { useState } from "react";
import { Link } from "react-router-dom";
import { RxLinkedinLogo } from "react-icons/rx";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";


function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleEmailChange(e) {
    setEmail(e.target.value);
  }

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) {
      return;
    }
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer
      dir="rtl"
      className="bg-[#0a0a0a] text-neutral-300 border-t border-neutral-800/90 pt-14 pb-7 px-4"
    >
      <div className="max-w-5xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-neutral-800/90">

          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white font-bold">
                ع
              </div>
              <div className="text-xl font-extrabold text-white">عدسة</div>
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed mt-4">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>

            <div className="flex items-center gap-2.5 mt-5">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-orange-500/60 text-neutral-400 hover:text-white flex items-center justify-center text-xs font-bold  transition"
              >
                <FaXTwitter/>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-orange-500/60 text-neutral-400 hover:text-white flex items-center justify-center text-xs font-bold  transition"
              >
                < FaGithub/>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-orange-500/60 text-neutral-400 hover:text-white flex items-center justify-center text-xs font-bold  transition"
              >
                <RxLinkedinLogo />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-orange-500/60 text-neutral-400 hover:text-white flex items-center justify-center text-xs font-bold  transition"
              >
                <FaYoutube />
              </a>
            </div>
          </div>


          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-0.5 bg-orange-500 rounded-full"></span>
              <h3 className="text-white font-bold text-sm m-0">استكشف</h3>
            </div>

            <ul className="space-y-3 text-sm list-none p-0 m-0">
              <li>
                <Link
                  to="/"
                  className="text-neutral-400 hover:text-orange-400  transition"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-neutral-400 hover:text-orange-400  transition"
                >
                  المدونة
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-neutral-400 hover:text-orange-400  transition"
                >
                  من نحن
                </Link>
              </li>
            </ul>
          </div>


          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-0.5 bg-orange-500 rounded-full"></span>
              <h3 className="text-white font-bold text-sm m-0">التصنيفات</h3>
            </div>

            <ul className="space-y-3 text-sm list-none p-0 m-0">
              <li>
                <Link
                  to="/blog"
                  className="text-neutral-400 hover:text-orange-400  transition"
                >
                  إضاءة
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-neutral-400 hover:text-orange-400  transition"
                >
                  بورتريه
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-neutral-400 hover:text-orange-400  transition"
                >
                  مناظر طبيعية
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-neutral-400 hover:text-orange-400  transition"
                >
                  تقنيات
                </Link>
              </li>
            </ul>
          </div>


          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-0.5 bg-orange-500 rounded-full"></span>
              <h3 className="text-white font-bold text-sm m-0">ابق على اطلاع</h3>
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-orange-500 focus:outline-none text-sm text-white placeholder:text-neutral-500"
              />
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold text-sm transition cursor-pointer"
              >
                اشترك
              </button>
            </form>

            {subscribed && (
              <p className="text-orange-400 text-xs mt-2 m-0">
                تم تسجيل بريدك بنجاح!
              </p>
            )}
          </div>
        </div>

        
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="m-0 flex">
            © 2026 عدسة. صنع بكل <span className="text-orange-500"><FaHeart/></span> جميع الحقوق محفوظة.
          </div>

          <div className="flex items-center gap-5">
            <Link
              to="/privacy"
              className="text-neutral-500 hover:text-neutral-300  transition"
            >
              سياسة الخصوصية
            </Link>
            <Link
              to="/terms"
              className="text-neutral-500 hover:text-neutral-300  transition"
            >
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;