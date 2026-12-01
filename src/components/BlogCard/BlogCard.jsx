import React from 'react'

import { Link } from "react-router-dom";

function BlogCard(props) {
  const post = props.post;

  return (
    <article className="bg-[#141414] border border-neutral-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-orange-500/60 transition">
      <div>
        <Link to={`/blog/${post.slug}`} className="block ">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-48 object-cover"
          />
        </Link>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2 text-xs mb-3">
            <span className="px-3 py-1 rounded-full bg-orange-500/15 text-orange-400 font-medium">
              {post.category}
            </span>
            <span className="text-neutral-400">
              {post.date} • {post.readTime}
            </span>
          </div>

          <Link to={`/blog/${post.slug}`} >
            <h3 className="text-lg font-bold !text-white hover:!text-orange-400 transition mb-2 line-clamp-2">
              {post.title}
            </h3>
          </Link>

          <p className="text-neutral-300 text-sm leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="px-5 py-3.5 border-t border-neutral-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="leading-tight">
            <p className="text-xs font-semibold text-white">{post.author.name}</p>
            <p className="text-[11px] text-neutral-400">{post.author.role}</p>
          </div>
        </div>

        <Link
          to={`/blog/${post.slug}`}
          className="text-xs font-medium text-orange-400 hover:text-orange-300 !no-underline"
        >
          اقرأ المزيد ←
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;