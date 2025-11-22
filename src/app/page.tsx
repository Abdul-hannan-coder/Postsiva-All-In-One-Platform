"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SocialMediaPlatforms from "@/components/SocialMediaPlatforms";
import HowItWorksAndFeatures from "@/components/HowItWorksAndFeatures";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header / Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#4FAAFF] via-[#6EB9FF] to-[#F7F9FB]"></div>
        <div className="absolute inset-0 opacity-40">
          <svg
            className="w-full h-full"
            preserveAspectRatio="none"
            viewBox="0 0 1440 600"
          >
            <path
              fill="url(#waveGradient)"
              fillOpacity="0.55"
              d="M0,192L80,186.7C160,181,320,171,480,186.7C640,203,800,245,960,240C1120,235,1280,181,1360,154.7L1440,128L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
            ></path>
            <defs></defs>
          </svg>
        </div>

        <div className="relative z-10">
          {/* Top Nav */}
          <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-2xl bg-white/90 shadow-sm flex items-center justify-center">
                <span className="h-4 w-4 rounded-xl bg-gradient-to-br from-[#6cb8ff] to-[#6cb8ff]"></span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-base font-semibold tracking-tight text-white">
                  Postsiva
                </span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm text-slate-100/90">
              <a href="/features" className="hover:text-white transition-colors">
                Features
              </a>
              <a href="/pricing" className="hover:text-white transition-colors">
                Pricing
              </a>
              <Link href="/use-cases" className="hover:text-white transition-colors">
                Use Cases
              </Link>
              <a
                href="/about"
                className="hover:text-white transition-colors"
              >
                About Us
              </a>
              <a href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/signin" className="hidden sm:inline-flex text-sm font-medium text-slate-100/90 hover:text-white transition-colors">
                Sign in
              </Link>
              <Link href="/signin?mode=signup" className="inline-flex items-center justify-center rounded-full border border-white/70 bg-white text-sky-600 text-sm font-semibold px-4 py-2.5 shadow-sm hover:bg-slate-50 transition">
                Get Started
                <ArrowUpRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </nav>

          {/* Hero */}
          <section className="max-w-3xl mx-auto px-4 pt-10 pb-32 flex flex-col items-center gap-10">
            {/* AI Tag */}
            <div className="">
              <span className="inline-block bg-[#6cb8ff] text-xs font-semibold text-white px-3 py-1 rounded-full">
                AI-Powered Social Media Automation
              </span>
            </div>
            {/* Hero Text */}
            <div className="w-full flex flex-col items-center max-w-3xl text-center">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-3">
                Automate Your Social Media Success
              </h1>
              <p className="mt-4 text-lg sm:text-xl text-slate-100/90 font-semibold">
                Upload your content in one place and let AI craft eye-catching posts, captions, and hashtags for every platform. Connect all your social accounts and schedule with a single click. Grow your reach like never before!
              </p>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-5 items-center justify-center">
                <Link href="/signin?mode=signup" className="inline-flex items-center justify-center rounded-full bg-[#6cb8ff] text-white text-lg font-semibold px-7 py-3 shadow-lg shadow-slate-900/30 hover:bg-sky-500 transition">
                  Get Started Free
                </Link>
                <Link href="/features" className="inline-flex items-center justify-center rounded-full border border-sky-600 text-sky-600 bg-transparent text-lg font-semibold px-7 py-3 hover:bg-sky-100 transition">
                  See How It Works
                </Link>
              </div>
            </div>
          </section>
        </div>
      </header>

      {/* Social Media Platforms Component */}
      <SocialMediaPlatforms />

      {/* How It Works, Features & FAQ Component */}
      <HowItWorksAndFeatures />


      {/* Footer */}
      <footer className="bg-[#F7F9FB] border-t border-slate-200/60 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div className="">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#6cb8ff]">
                Ready to launch your first AI agent?
              </h3>
              <p className="mt-2 text-base text-slate-600">
                Start for free, connect your tools, and go live in under an hour.
                Your customers are waiting.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/signin?mode=signup" className="inline-flex items-center justify-center rounded-full bg-sky-500 text-white text-sm font-semibold px-5 py-2.5 shadow-md shadow-sky-500/30 hover:bg-sky-600 transition">
                Get Started for Free
              </Link>
              <button className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white text-sm font-medium text-slate-800 px-5 py-2.5 hover:bg-slate-50 transition">
                Talk to sales
              </button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-4 mb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                  <span className="h-4 w-4 rounded-xl bg-gradient-to-br from-[#6cb8ff] to-[#6cb8ff]"></span>
                </div>
                <span className="text-sm font-semibold tracking-tight text-slate-900">
                  Postsiva
                </span>
              </div>
              <p className="text-sm text-slate-600">
                Automate your social media platforms and grow your reach like never before.
              </p>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                Platform
              </p>
              <Link href="/features" className="block hover:text-slate-900">
                Features
              </Link>
              <a href="/pricing" className="block hover:text-slate-900">
                Pricing
              </a>
              <a href="#" className="block hover:text-slate-900">
                Security
              </a>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                Resources
              </p>
              <a href="#" className="block hover:text-slate-900">
                Docs
              </a>
              <a href="#" className="block hover:text-slate-900">
                Guides
              </a>
              <a href="#" className="block hover:text-slate-900">
                API Reference
              </a>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                Company
              </p>
              <a href="/about" className="block hover:text-slate-900">
                About
              </a>
              <a href="#" className="block hover:text-slate-900">
                Careers
              </a>
              <a href="/contact" className="block hover:text-slate-900">
                Contact
              </a>
            </div>
          </div>

          <div className="space-y-2 text-sm text-slate-600 mb-6">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Connect Social Media
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              <a href="/linkedin" className="block hover:text-[#6cb8ff] transition-colors">
                LinkedIn
              </a>
              <a href="/facebook" className="block hover:text-[#6cb8ff] transition-colors">
                Facebook
              </a>
              <a href="/tiktok" className="block hover:text-[#6cb8ff] transition-colors">
                TikTok
              </a>
              <a href="/instagram" className="block hover:text-[#6cb8ff] transition-colors">
                Instagram
              </a>
              <a href="/twitter" className="block hover:text-[#6cb8ff] transition-colors">
                Twitter
              </a>
              <a href="/youtube" className="block hover:text-[#6cb8ff] transition-colors">
                YouTube
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-t border-slate-200 pt-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs text-slate-600">
              <div>
                <p className="font-semibold text-slate-900 tracking-tight">
                  1000+
                </p>
                <p>Businesses</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 tracking-tight">
                  100+
                </p>
                <p>Agents</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 tracking-tight">
                  4.9/5
                </p>
                <p>Average rating</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 tracking-tight">
                  Global
                </p>
                <p>Customers</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 text-center md:text-right">
              © 2025 Postsiva, Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
