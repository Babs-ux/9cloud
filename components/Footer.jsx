// components/Footer.jsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Instagram, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  const pages = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const company = [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Support', href: '/support' },
    { label: 'Help Desk', href: '/help' },
    { label: 'FAQ', href: '/faq' },
  ];

  return (
    <footer className="bg-slate-50 text-slate-700">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-10">
        {/* Four-column layout on md+ so you can have Logo, Pages, Company, Newsletter */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 items-start">
          {/* Column 1: Logo + Socials */}
          <div className="flex flex-col items-start gap-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="relative w-36 h-10">
                {/* replace /logo.svg with your logo file in public/ */}
                <Image src="/logo.png" alt="9Cloud" fill style={{ objectFit: 'contain' }} priority />
              </div>
            </Link>

            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-slate-100 transition"
              >
                <Facebook size={16} className="text-slate-700" aria-hidden />
              </a>

              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-slate-100 transition"
              >
                <Linkedin size={16} className="text-slate-700" aria-hidden />
              </a>

              <a
                href="https://instagram.com"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-slate-100 transition"
              >
                <Instagram size={16} className="text-slate-700" aria-hidden />
              </a>

              <a
                href="https://x.com/home"
                aria-label="X / Twitter"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-slate-100"
              >
                {/* X icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 14 14"><g fill="none"><g clip-path="url(#SVGG1Ot4cAD)"><path fill="currentColor" d="M11.025.656h2.147L8.482 6.03L14 13.344H9.68L6.294 8.909l-3.87 4.435H.275l5.016-5.75L0 .657h4.43L7.486 4.71zm-.755 11.4h1.19L3.78 1.877H2.504z"/></g><defs><clipPath id="SVGG1Ot4cAD">
                    <path fill="#fff" d="M0 0h14v14H0z"/></clipPath></defs></g>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Pages */}
          <nav aria-label="Pages" className="flex flex-col gap-2">
            <h4 className="text-sm font-semibold text-slate-900">Pages</h4>
            <ul className="mt-2 flex flex-col gap-2 text-sm">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="text-slate-600 hover:text-slate-900">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Company */}
          <nav aria-label="Company" className="flex flex-col gap-2">
            <h4 className="text-sm font-semibold text-slate-900">Company</h4>
            <ul className="mt-2 flex flex-col gap-2 text-sm">
              {company.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-slate-600 hover:text-slate-900">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/*  Newsletter (the subscription column) */}
          <FooterNewsletterColumn />
        </div>

        {/* Motto */}
        <div className="mt-6 md:mt-8">
          <p className="text-right text-sm font-semibold text-slate-800">
            Elevate. Innovate. Accelerate...with 9Cloud
          </p>
        </div>

        {/* Divider */}
        <div className="mt-6 border-t border-slate-600" />

        {/* Copyright */}
        <div className="pt-6 text-center text-sm text-slate-500">
          <span>Copyright © {new Date().getFullYear()} 9cloud. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

/* Newsletter column component */
function FooterNewsletterColumn() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error');
      return;
    }

    try {
      setStatus('loading');
      
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    } finally {
      setTimeout(() => setStatus('idle'), 3000);
    }
  }

  return (
    <div className="flex flex-col items-start gap-4">
      <h4 className="text-sm font-semibold text-slate-900">Subscribe to our Newsletters</h4>

      <form onSubmit={handleSubmit} className="flex items-center gap-3 w-full">
        <label htmlFor="footer-email" className="sr-only">Your email</label>

        <input
          id="footer-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          required
          className="flex-1 h-10 px-3 rounded-full border border-slate-200 bg-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-300"
        />

        <button
          type="submit"
          className="h-10 px-6 rounded-full bg-sky-400 text-white text-sm font-medium hover:brightness-95 transition"
          aria-live="polite"
        >
          {status === 'loading' ? '...' : 'Subscribe'}
        </button>
      </form>

      {/* Status message */}
      {status === 'success' && <p className="text-sm text-green-600 mt-1">Thanks — you're subscribed!</p>}
      {status === 'error' && <p className="text-sm text-rose-600 mt-1">Please enter a valid email.</p>}
    </div>
  );
}
