'use client';

import React from 'react';
import Image from 'next/image';

const posts = [
  {
    title: '8 Creative ways to repurpose your webinar content',
    tag: 'Inspiration',
    img: '/blog/insp1.jpg',
    alt: 'keyboard and desk flatlay',
    href: '/blog/repurpose-webinar',
  },
  {
    title: 'Why Webinars Are the Underrated Powerhouse of Lead Generation',
    tag: 'Inspiration',
    img: '/blog/insp2.jpg',
    alt: 'notebook and laptop flatlay',
    href: '/blog/webinar-leads',
  },
  {
    title: 'Post-Webinar Strategy: From Leads to Deals',
    tag: 'Inspiration',
    img: '/blog/insp3.jpg',
    alt: 'pink desk keyboard & headphones',
    href: '/blog/post-webinar',
  },
  {
    title: '8 Creative Ways To Repurpose Content (Case Studies)',
    tag: 'Inspiration',
    img: '/blog/insp4.jpg',
    alt: 'neon sign do something great',
    href: '/blog/repurpose-case',
  },
  {
    title: 'The Untapped Power of Webinars for Lead Generation',
    tag: 'Inspiration',
    img: '/blog/insp5.jpg',
    alt: 'coffee and keyboard flatlay',
    href: '/blog/untapped-webinars',
  },
  {
    title: 'What to Do After a Webinar to Drive Real Revenue',
    tag: 'Inspiration',
    img: '/blog/insp6.jpg',
    alt: 'rocket trail in night sky',
    href: '/blog/webinar-revenue',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="w-full scroll-mt-20 bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight">BLOG</h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl mx-auto">
            Navigating Cloud tech <br /> expert tips and tech updates for modern businesses.
          </p>
        </div>

        {/* Grid*/}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.title} className="bg-white rounded-xl shadow-sm overflow-hidden">
              {/* Image  */}
              <div className="relative w-full h-44 sm:h-48 md:h-52 overflow-hidden rounded-t-xl">
                <Image
                  src={post.img}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                  priority={false}
                />
              </div>

              {/* Content below image (separated by small margin) */}
              <div className="p-6">
                {/* Label */}
                <span className="inline-block text-xs px-3 py-1 rounded-full border border-slate-200 text-slate-600 bg-white">
                  {post.tag}
                </span>

                {/* Title / paragraph */}
                <h3 className="mt-4 text-base font-medium text-slate-900 leading-tight">
                  {post.title}
                </h3>

                

                <a
                  href={post.href}
                  className="inline-block mt-4 text-sm text-sky-500 hover:underline"
                >
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
