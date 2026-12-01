import React from 'react'

import { useParams, Link } from "react-router-dom";
import blogsData from "../../data/blogs.json";

function parseContentBlocks(rawContent) {
  if (!rawContent) {
    return [];
  }

  const parts = String(rawContent)
    .split("##")
    .map(function (part) {
      return part.trim();
    })
    .filter(function (part) {
      return part.length > 0;
    });

  return parts.map(function (part, index) {
    const lines = part
      .split("\n")
      .map(function (line) {
        return line.trim();
      })
      .filter(function (line) {
        return line.length > 0;
      });

    if (index === 0 && !String(rawContent).trim().startsWith("##")) {
      return {
        id: "section-" + index,
        title: "",
        body: lines.join(" "),
      };
    }

    const title = lines[0] || "قسم " + index;
    const body = lines.slice(1).join(" ");

    return {
      id: "section-" + index,
      title: title,
      body: body,
    };
  });
}

function BlogDetails() {

  const { slug } = useParams();


  const post = blogsData.posts.find(function (item) {
    return item.slug === slug;
  });

  if (!post) {
    return (
      <section
        dir="rtl"
        className="min-h-screen bg-[#0a0a0a] text-white py-20 px-4 text-center"
      >
        <h2 className="text-2xl font-bold mb-4">المقال غير موجود</h2>
        <Link
          to="/blog"
          className="px-6 py-3 rounded-full bg-orange-500 !text-white font-semibold "
        >
          العودة إلى المقالات
        </Link>
      </section>
    );
  }

  const blocks = parseContentBlocks(post.content);
  const tocItems = blocks.filter(function (block) {
    return block.title !== "";
  });
  const tags = Array.isArray(post.tags) ? post.tags : [];
  const author = post.author || {};

  return (
    <article dir="rtl" className="min-h-screen bg-[#0a0a0a] text-white pb-20">
      
      <div className="relative w-full min-h-[420px] flex items-end overflow-hidden border-b border-neutral-800">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/75 to-black/40"></div>

        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 py-10">
          <div className="mb-4">
            <Link
              to="/blog"
              className="text-sm text-neutral-300 hover:text-orange-400 "
            >
              المدونة / {post.category}
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-neutral-300 mb-4">
            <span className="px-3 py-1 rounded-full bg-orange-500 text-white font-semibold">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white max-w-4xl leading-tight mb-6">
            {post.title}
          </h1>

          <div className="inline-flex items-center gap-3 bg-[#141414]/90 border border-neutral-800 rounded-2xl px-4 py-2.5">
            <img
              src={author.avatar}
              alt={author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-bold text-white">{author.name}</p>
              <p className="text-xs text-neutral-400">{author.role}</p>
            </div>
          </div>
        </div>
      </div>

      
      <div className="max-w-6xl mx-auto px-4 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
    
        <div className="lg:col-span-8 space-y-8">
          {post.excerpt && (
            <div className="bg-orange-500/10 border border-orange-500/40 rounded-2xl p-5 text-orange-100 text-base leading-relaxed">
              "{post.excerpt}"
            </div>
          )}

          {blocks.map(function (block, idx) {
            return (
              <div
                key={block.id}
                id={block.id}
                className="scroll-mt-24 space-y-3"
              >
                {block.title && (
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-orange-500"></span>
                    <span>{block.title}</span>
                  </h2>
                )}
                {block.body && (
                  <p className="text-neutral-300 text-base sm:text-lg leading-loose">
                    {idx === 0 && !block.title ? block.body : block.body}
                  </p>
                )}
              </div>
            );
          })}

          {tags.length > 0 && (
            <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-5">
              <h3 className="text-sm font-bold text-white mb-3">الوسوم</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map(function (tag, idx) {
                  return (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300"
                    >
                      #{tag}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-5 flex items-center gap-4">
            <img
              src={author.avatar}
              alt={author.name}
              className="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <span className="text-xs text-orange-400 font-semibold">
                كاتب المقال
              </span>
              <h3 className="text-lg font-bold text-white">{author.name}</h3>
              <p className="text-xs text-neutral-400 mb-1">{author.role}</p>
              {author.bio && (
                <p className="text-sm text-neutral-300">{author.bio}</p>
              )}
            </div>
          </div>
        </div>

    
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          {tocItems.length > 0 && (
            <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-5">
              <h3 className="text-base font-bold text-white mb-4">
                محتويات المقال
              </h3>
              <ul className="space-y-2.5 text-sm text-neutral-300">
                {tocItems.map(function (item, index) {
                  return (
                    <li key={item.id}>
                      <a
                        href={"#" + item.id}
                        className="flex items-center gap-2 text-neutral-300 hover:text-orange-400  transition"
                      >
                        <span className="text-xs font-bold text-orange-400">
                          {index + 1}
                        </span>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-4 text-center">
              <p className="text-sm font-bold text-white">{post.date}</p>
              <p className="text-xs text-neutral-400 mt-1">تاريخ النشر</p>
            </div>
            <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-4 text-center">
              <p className="text-sm font-bold text-white">{post.readTime}</p>
              <p className="text-xs text-neutral-400 mt-1">وقت القراءة</p>
            </div>
          </div>

          <div className="bg-gradient-to-b from-orange-500/20 to-[#141414] border border-orange-500/40 rounded-2xl p-5 text-center">
            <h3 className="text-base font-bold text-white mb-1">
              لا تفوّت جديدنا
            </h3>
            <p className="text-xs text-neutral-300 mb-4">
              اشترك للحصول على أحدث المقالات
            </p>
            <Link
              to="/blog"
              className="inline-block w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 !text-white text-sm font-semibold transition"
            >
              تصفح المزيد
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}

export default BlogDetails;