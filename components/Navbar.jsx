'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right- z-50 w-full bg-white border-b border-transparent lg:shadow-sm">
      <div className="absolute left-0 top-0 bottom-0 w-1" aria-hidden="true" />

      <nav className="max-w-7xl mx-auto px-4 md:px-8 py-3 mb-auto  flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 z-20">
            <div className="relative w-16 h-8">
              <Image src="/9cloud.png" alt="9cloud logo" width={160} height={70} style={{ objectFit: 'contain' }} />
            </div>
          
        </div>

        {/* Center navigation (desktop) */}
        <div className="hidden md:flex flex-1 justify-center sticky">
          <ul className="flex items-center space-x-8 text-[16px]  leading-[28px] text-slate-700">
            <li>
              <Link href="/#hero" className="hover:text-sky-400">Home</Link>
            </li>
            <li>
              <Link href="/About" className="hover:text-sky-400">About Us</Link>
            </li>
            <li>
              <Link href="/Services" className="hover:text-sky-400">Services</Link>
            </li>
            <li>
              <Link href="/#blog" className="hover:text-sky-400">Blog</Link>
            </li>
          </ul>
        </div>

        {/* Right: Contact button + Mobile menu button */}
        <div className="flex items-center gap-4 z-20">
          <Link href="/Contact" className="hidden sm:inline-block px-6 py-2 rounded-sm text-sm font-medium bg-sky-400 text-white hover:shadow-sm hover:bg-white hover:text-black transition">
            Contact Us
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 rounded-md hover:bg-slate-100  z-100"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      <div className={`md:hidden absolute left-0 right-0 top-full bg-white shadow-md transform origin-top transition-all duration-200 ${open ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="px-6 pt-4 pb-6">
          <ul className="flex flex-col gap-4 text-slate-700">
            <li>
              <Link href="/#hero" onClick={() => setOpen(false)} className="block">Home</Link>
            </li>
            <li>
              <Link href="/About" onClick={() => setOpen(false)} className="block">About Us</Link>
            </li>
            <li>
              <Link href="/Services" onClick={() => setOpen(false)} className="block">Services</Link>
            </li>
            <li>
              <Link href="/#blog" onClick={() => setOpen(false)} className="block">Blog</Link>
            </li>
            <li>
              <Link href="/Contact" onClick={() => setOpen(false)} className="block mt-2 px-4 py-2 rounded-sm text-center bg-sky-400 text-white">Contact Us</Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
