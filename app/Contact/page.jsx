// app/contact/page.jsx  OR  pages/contact.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Facebook, Linkedin, Instagram, X } from 'lucide-react';

import CTASection from '@/components/CTA';
import Footer from '@/components/Footer';


export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');

    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', phone: '', service: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    } finally {
      setTimeout(() => setStatus(null), 3000);
    }
  }

  const socials = [
    { label: 'Follow us on Facebook', icon: <Facebook size={18} />, href: 'https://facebook.com' },
    { label: 'Follow us on LinkedIn', icon: <Linkedin size={18} />, href: 'https://linkedin.com' },
    { label: 'Follow us on X', icon:
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 14 14"><g fill="none"><g clip-path="url(#SVGG1Ot4cAD)"><path fill="currentColor" d="M11.025.656h2.147L8.482 6.03L14 13.344H9.68L6.294 8.909l-3.87 4.435H.275l5.016-5.75L0 .657h4.43L7.486 4.71zm-.755 11.4h1.19L3.78 1.877H2.504z"/></g><defs><clipPath id="SVGG1Ot4cAD">
            <path fill="#fff" d="M0 0h14v14H0z"/></clipPath></defs></g>
        </svg>, href: 'https://x.com' },
    { label: 'Follow us on Instagram', icon: <Instagram size={18} />, href: 'https://instagram.com' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      {/* HERO */}
      <header 
      className="pt-30 bg-white pb-12 lg:mt-10 sm:mt-4"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url('/wave.svg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
      }}>
        <div className="max-w-6xl mx-auto px-6 lg:mb-30 sm:mb-auto md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Contact Us</h1>
          <p className="mt-4 text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
            Have a question, project idea, or need expert cloud support? <br /> We're here to help you build smarter and scale faster.
          </p>
        </div>
      </header>

      {/* MAIN: contact form + left info */}
      <main className="max-w-8xl mx-auto px-6 md:px-8 lg:mt-30 mt-8 md:mt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* LEFT: contact info */}
          <div className="space-y-6 lg:ml-25">
            <h2 className="text-3xl font-bold">Get In Touch With Us</h2>
            <p className="text-slate-600 leading-relaxed max-w-lg">
              Reach out to us via this form, or connect at <br /> support@9cloud.tech. We're here to help <br /> you build smarter and scale faster.
            </p>

            <div className="space-y-3 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-800">Email Address</div>
                  <div className="text-sm"><a href="mailto:support@9cloud.tech" className="text-black hover:underline hover:text-sky-400">support@9cloud.tech</a></div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-800">Phone</div>
                  <div className="text-sm">(+1) 800-999-34256</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-800">Address</div>
                  <div className="text-sm">Jared, Texas</div>
                </div>
              </div>
            </div>
          </div>

          {/* RHS: form */}
          <div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl lg:mr-14 lg:ml-[-100px] sm:ml-5 p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col">
                  <span className="sr-only">Full name</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                    className="h-10 px-3 rounded-md border border-slate-200 bg-gray-50 focus:ring-2 focus:ring-sky-300"
                  />
                </label>

                <label className="flex flex-col">
                  <span className="sr-only">Email</span>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                    className="h-10 px-3 rounded-md border border-slate-200 bg-gray-50 focus:ring-2 focus:ring-sky-300"
                  />
                </label>

                <label className="flex flex-col">
                  <span className="sr-only">Phone number</span>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="h-10 px-3 rounded-md border border-slate-200 bg-gray-50 focus:ring-2 focus:ring-sky-300"
                  />
                </label>

                <label className="flex flex-col">
                  <span className="sr-only">Service request</span>
                  <input
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    placeholder="Service Request"
                    className="h-10 px-3 rounded-md border border-slate-200 bg-gray-50 focus:ring-2 focus:ring-sky-300"
                  />
                </label>
              </div>

              <label className="block mt-4">
                <span className="sr-only">How can we help?</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How Can We Help?"
                  rows={6}
                  className="w-full p-3 rounded-md border border-slate-200 bg-gray-100 focus:ring-2 focus:ring-sky-300"
                />
              </label>

              <div className="mt-4 flex items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center px-5 py-2 rounded-md bg-sky-400 text-white font-medium hover:bg-white hover:text-black hover:shadow-2xl transition"
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>

                {status === 'success' && <span className="text-green-600 text-sm">Thanks — we'll be in touch!</span>}
                {status === 'error' && <span className="text-rose-600 text-sm">Something went wrong. Try again.</span>}
              </div>
            </form>
          </div>
        </div>

        {/* SOCIAL MEDIA STUFFS */}
        <section className="mt-12">
            <div className="grid grid-cols-1 sm:grid-cols-2py-4 sm: lg:grid-cols-4 gap-8">
                {socials.map((s, i) => (
                <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block rounded-xl p-6 border bg-white border-black/10 hover:shadow-sm transition"
                    aria-label={s.label}
                >
                    {/* Social Media Logos */}
                    <div className="absolute top-4 left-4 w-9 h-9 rounded-md mb-5 flex items-center justify-center text-black hover:text-gray-500 hover:shadow-2xl transition">
                    {s.icon}
                    </div>

                    {/* COntent*/}
                    <div className="mt-6">
                        <h4 className="text-sm lg:mt-12 sm:mt-6 font-semibold text-slate-900">{s.label}</h4>

                        <p className="mt-5 text-xs text-slate-600">
                            Stay in the loop with our latest posts about cloud solutions and other opportunities.
                        </p>

                        <div className="mt-5">
                            <span className="inline-block px-4 py-1 text-xs bg-sky-600 text-white hover:text-black hover:shadow-2xl hover:bg-gray-300 rounded-full">
                            @9cloud
                            </span>
                        </div>
                    </div>
                </a>
                ))}
            </div>
        </section>
      </main>

      {/* CTA & Footer (imported) */}
      <div className="mt-12">
        <CTASection />
      </div>

      <footer className="mt-8">
        <Footer />
      </footer>
    </div>
  );
}
