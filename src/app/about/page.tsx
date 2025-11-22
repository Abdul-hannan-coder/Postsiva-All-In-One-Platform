'use client';

import { Sparkles, Calendar, BarChart3, Share2, TrendingUp, Link2 } from 'lucide-react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  const purposes = [
    {
      icon: Link2,
      title: 'Social Media Connect',
      description: 'Connect all your social media accounts in one place. Link Facebook, Instagram, Twitter, LinkedIn, and more with Postsiva.',
    },
    {
      icon: Sparkles,
      title: 'AI Content Generation',
      description: 'Automatically generate optimized posts, captions, and visuals using artificial intelligence for all your connected platforms.',
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Schedule posts for optimal publishing times across all your social media platforms based on audience analytics.',
    },
    {
      icon: Share2,
      title: 'Multi-Platform Integration',
      description: 'Direct integration with major social media APIs for seamless content publishing across all platforms.',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Track performance metrics across all connected platforms and get actionable insights for content optimization.',
    },
    {
      icon: TrendingUp,
      title: 'Growth Optimization',
      description: 'Optimize your social media content for growth and engagement across all your connected accounts.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#4FAAFF] via-[#6EB9FF] to-[#F7F9FB] pt-20 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Back to Home Button */}
          <div className="mb-8">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-white hover:text-slate-100 transition-colors text-sm sm:text-base font-medium"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              Back to Home
            </Link>
          </div>
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white sm:mb-6 leading-tight">
              About <span className="bg-gradient-to-r from-[#4FAAFF] to-[#ffffff] bg-clip-text text-white">Postsiva</span>
            </h2>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-5xl mx-auto">

            {/* Application Purpose Section */}
            <div className="mb-12 sm:mb-16">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-[#6cb8ff]">
                Our Application Purpose
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
                {purposes.map((purpose, index) => {
                  const Icon = purpose.icon;
                  return (
                    <div
                      key={index}
                      className="group bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#4FAAFF]/30"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="flex items-center justify-center mb-4 sm:mb-6">
                          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-[#4FAAFF]/10 to-[#2F73FF]/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform group-hover:from-[#4FAAFF]/20 group-hover:to-[#2F73FF]/20">
                            <Icon className="h-7 w-7 sm:h-8 sm:w-8 text-[#4FAAFF]" />
                          </div>
                        </div>
                          <h4 className="font-semibold text-lg sm:text-xl mb-2 sm:mb-3 text-[#6cb8ff]">{purpose.title}</h4>
                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                          {purpose.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Why Postsiva Exists */}
            <div className="bg-gradient-to-br from-[#4FAAFF]/5 to-[#2F73FF]/5 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 border border-slate-100 shadow-sm">
              <div className="text-center">
                <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-[#6cb8ff]">
                  Why Postsiva Exists
                </h3>
                <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                  We help social media marketers and businesses save time by connecting all their accounts in one place and automating repetitive tasks while maintaining 
                  high-quality, optimized content that performs better across all platforms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F7F9FB] border-t border-slate-200/60 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div className="">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                Ready to launch your first AI agent?
              </h3>
              <p className="mt-2 text-base text-slate-600">
                Start for free, connect your tools, and go live in under an hour.
                Your customers are waiting.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="inline-flex items-center justify-center rounded-full bg-sky-500 text-white text-sm font-semibold px-5 py-2.5 shadow-md shadow-sky-500/30 hover:bg-sky-600 transition">
                Get Started for Free
              </button>
              <button className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white text-sm font-medium text-slate-800 px-5 py-2.5 hover:bg-slate-50 transition">
                Talk to sales
              </button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-4 mb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                  <span className="h-4 w-4 rounded-xl bg-gradient-to-br from-[#4FAAFF] to-[#2F73FF]"></span>
                </div>
                <span className="text-sm font-semibold tracking-tight text-slate-900">
                  Postsiva
                </span>
              </div>
              <p className="text-sm text-slate-600">
                AI-native conversations for support, sales, and everything in
                between.
              </p>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                Platform
              </p>
              <a href="/features" className="block hover:text-slate-900">
                Features
              </a>
              <a href="#" className="block hover:text-slate-900">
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

