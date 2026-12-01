import React from 'react'

import blogsData from "../../data/blogs.json";
import BlogCard from "../../components/BlogCard/BlogCard";

function Blog() {
  const allPosts = blogsData.posts;

  return (
    <section
      dir="rtl"
      className="min-h-screen bg-[#0a0a0a] text-white py-14 px-4"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/15 text-orange-400 text-sm font-medium mb-4">
            المدونة
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            استكشف مقالات <span className="text-orange-500">عدسة</span>
          </h1>
          <p className="text-neutral-300 text-base sm:text-lg">
            مقالات ودروس متخصصة في أسرار التصوير الفوتوغرافي، الإضاءة، والتكوين.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allPosts.map(function (post) {
            return <BlogCard key={post.id} post={post} />;
          })}
        </div>
      </div>
    </section>
  );
}

export default Blog;