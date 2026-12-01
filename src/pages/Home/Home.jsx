import React from 'react'

import { Link } from "react-router-dom";
import blogsData from "../../data/blogs.json";
import BlogCard from "../../components/BlogCard/BlogCard";
import { FaBookBookmark } from "react-icons/fa6";
import { IoIosPerson } from "react-icons/io";
import { BsFolder2 } from "react-icons/bs";
import { FaPenNib } from "react-icons/fa";



function Home() {
  const featuredPosts = blogsData.posts.filter(function (post) {
    return post.featured;
  });

  const postsToShow =
    featuredPosts.length > 0 ? featuredPosts : blogsData.posts.slice(0, 3);

  return (
    <section
      // dir="rtl"
      className="bg-[#0a0a0a] text-white"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-6xl mx-auto px-4">
      
        <div className="min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center text-center py-12">
          <div className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-neutral-900/90 border border-orange-500/40 text-orange-400 text-base sm:text-lg md:text-xl font-semibold mb-7">
            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
            <span>مرحباً بك في عدسة</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.15] max-w-5xl mb-6">
            اكتشف <span className="text-orange-500">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="text-neutral-300 text-lg sm:text-xl md:text-2xl max-w-3xl leading-relaxed mb-10">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

      
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link
              to="/blog"
              className="px-10 py-4 rounded-full bg-orange-500 hover:bg-orange-600 !text-white text-base md:text-lg font-semibold  transition shadow-lg shadow-orange-500/20"
            >
              اكتشف المقالات ←
            </Link>

            <Link
              to="/about"
              className="px-10 py-4 rounded-full bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700 !text-white text-base md:text-lg font-medium  transition"
            >
              اعرف المزيد
            </Link>
          </div>

          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl mx-auto">
            <div className="bg-neutral-900/85 border border-neutral-800 rounded-2xl py-6 px-5 flex flex-col items-center justify-center">
            
              <span className="text-2xl font-extrabold text-orange-400 pb-1"><FaBookBookmark />
</span>
              <span className="text-2xl font-extrabold text-orange-400">50+</span>
              <span className="text-base sm:text-lg font-bold text-white mt-1">
                مقالة
              </span>
            </div>

            <div className="bg-neutral-900/85 border border-neutral-800 rounded-2xl py-6 px-5 flex flex-col items-center justify-center">
              
              <span className="text-2xl font-extrabold text-orange-400 pb-1">
              <IoIosPerson />
              </span>
              <span className="text-2xl font-extrabold text-orange-400">
                +10 ألف
              </span>
              <span className="text-base sm:text-lg font-bold text-white mt-1">
                قارئ
              </span>
            </div>

            <div className="bg-neutral-900/85 border border-neutral-800 rounded-2xl py-6 px-5 flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold text-orange-400 pb-1"><BsFolder2 />
</span>
              <span className="text-2xl font-extrabold text-orange-400">4</span>
              <span className="text-base sm:text-lg font-bold text-white mt-1">
                تصنيفات
              </span>
            </div>

            <div className="bg-neutral-900/85 border border-neutral-800 rounded-2xl py-6 px-5 flex flex-col items-center justify-center">

              <span className="text-2xl font-extrabold text-orange-400 pb-1"><FaPenNib /></span>
              <span className="text-2xl font-extrabold text-orange-400">6</span>
              <span className="text-base sm:text-lg font-bold text-white mt-1">
                كاتب
              </span>
            </div>
          </div>
        </div>

        
        <div className="pt-12 pb-20 border-t border-neutral-900">
          <div className="flex items-center justify-between mb-6">
            <h2 className=" font-bold text-white text-5xl">مقالات مختارة</h2>
            <Link
              to="/blog"
              className="text-sm text-orange-400 hover:text-orange-300  px-10 py-4 rounded-full bg-orange-500 hover:bg-orange-600 !text-white -4"
            >
              عرض الكل ←
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {postsToShow.map(function (post) {
              return <BlogCard key={post.id} post={post} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;