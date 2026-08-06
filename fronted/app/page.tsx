'use client';

import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ThemeToggle';
import { useState, useEffect } from 'react';

export default function Home() {

  const heroImages = ['/images/hero.jpg', '/images/hero2.jpg', '/images/hero3.jpg', '/images/hero4.jpg'];
  const interiorImages = ['/images/interior.jpg', '/images/interior2.jpg'];

  const [heroImage, setHeroImage] = useState(heroImages[0]);
  const [interiorImage, setInteriorImage] = useState(interiorImages[0]);

  useEffect(() => {
 
    setHeroImage(heroImages[Math.floor(Math.random() * heroImages.length)]);
    setInteriorImage(interiorImages[Math.floor(Math.random() * interiorImages.length)]);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col font-sans text-slate-800 dark:text-slate-100 transition-colors duration-300">

      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-end items-center gap-4">
          <ThemeToggle />
          <Link
            href="/login"
            className="px-6 py-2.5 rounded-full bg-[#F98866] text-white font-medium hover:bg-[#e07a5f] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div className="space-y-8 relative z-10">
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#2A9D8F]/10 text-[#2A9D8F] font-semibold text-sm tracking-wide uppercase">
              The Future of Living
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] text-[#264653] dark:text-slate-100">
              Find Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2A9D8F] to-[#264653]">
                Perfect Sanctuary
              </span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
              Seamlessly connect with premium properties. Experience a new standard of rental management where comfort meets technology.
            </p>
            <div className="flex gap-4 pt-4">
              <Link
                href="/login"
                className="px-8 py-4 rounded-full bg-[#F98866] text-white font-bold text-lg hover:bg-[#e07a5f] transition-all shadow-lg hover:shadow-orange-200 transform hover:-translate-y-1"
              >
                Get Started
              </Link>
              <button className="px-8 py-4 rounded-full bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-lg hover:border-[#264653] hover:text-[#264653] dark:hover:border-[#2A9D8F] dark:hover:text-[#2A9D8F] transition-all">
                Learn More
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-700">
              <Image
                src={heroImage}
                alt="Modern Interior"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-bold text-lg">Premium Lofts</p>
                <p className="text-sm opacity-90">Nairobi, Kenya</p>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#F98866] rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#2A9D8F] rounded-full blur-3xl opacity-20"></div>
          </div>
        </div>
      </section>

      {/* Feature Section (Mockup) */}
      <section className="py-24 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-[#264653] dark:text-slate-100 mb-4">Why Choose Smart Rentals?</h2>
            <p className="text-slate-600 dark:text-slate-300">We prioritize your comfort and security with our state-of-the-art management platform.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Verified Listings', desc: 'Every property is personally inspected by our team.', icon: 'Verified' },
              { title: 'Instant Booking', desc: 'Secure your dream home with just a few clicks.', icon: 'Flash' },
              { title: '24/7 Support', desc: 'Our dedicated team is always here to help you.', icon: 'Support' },
            ].map((feature, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 hover:border-[#2A9D8F]/30 hover:shadow-xl transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#264653]/10 dark:bg-[#264653]/20 text-[#264653] dark:text-[#2A9D8F] flex items-center justify-center mb-6 group-hover:bg-[#264653] group-hover:text-white transition-colors">
                  <span className="font-bold">{idx + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-[#264653] dark:text-slate-100 mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#264653] text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">Smart<span className="text-[#2A9D8F]">Rentals</span></h3>
            <p className="text-slate-400 text-sm">© 2026 All Rights Reserved.</p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2 text-slate-300">
            <p className="flex items-center gap-2">
              <span>📧</span> inyangalapaul5@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <span>📞</span> 0794012427
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
