'use client';

import { Linkedin, Users, Building2, Briefcase, TrendingUp, Share2, MessageSquare, BarChart3, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function LinkedInPage() {
  const features = [
    {
      icon: Share2,
      title: 'Professional Network Sharing',
      description: 'Connect your LinkedIn account and share professional content, articles, and updates with your network. Postsiva optimizes your posts for maximum professional engagement.',
    },
    {
      icon: Building2,
      title: 'Company Page Management',
      description: 'Manage both your personal LinkedIn profile and company pages from one dashboard. Schedule posts, share updates, and engage with your professional community.',
    },
    {
      icon: MessageSquare,
      title: 'AI-Powered Content',
      description: 'Generate professional LinkedIn posts, articles, and updates using AI. Create engaging content that resonates with your professional network and industry peers.',
    },
    {
      icon: TrendingUp,
      title: 'Industry Insights',
      description: 'Share industry insights, thought leadership content, and professional achievements. Postsiva helps you maintain a consistent professional presence on LinkedIn.',
    },
    {
      icon: BarChart3,
      title: 'Professional Analytics',
      description: 'Track your LinkedIn engagement, connection growth, and content performance. Get insights on what resonates with your professional network.',
    },
    {
      icon: Users,
      title: 'Network Engagement',
      description: 'Automate engagement with your LinkedIn network. Schedule posts at optimal times when your professional connections are most active.',
    },
  ];

  const benefits = [
    {
      title: 'Professional Brand Building',
      description: 'Build and maintain a strong professional brand on LinkedIn with consistent, high-quality content that showcases your expertise and achievements.',
    },
    {
      title: 'B2B Lead Generation',
      description: 'Use LinkedIn to generate B2B leads and connect with potential clients, partners, and industry professionals through strategic content sharing.',
    },
    {
      title: 'Thought Leadership',
      description: 'Establish yourself as a thought leader in your industry by sharing valuable insights, articles, and professional updates that position you as an expert.',
    },
    {
      title: 'Career Growth',
      description: 'Leverage LinkedIn to advance your career by sharing achievements, engaging with industry content, and building meaningful professional relationships.',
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
          
          <div className="text-center mb-12 sm:mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                <Linkedin className="h-12 w-12 sm:h-14 sm:w-14 text-white" />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight text-white">
              Connect Your <span className="bg-gradient-to-r from-[#ffffff] to-[#ffffff] bg-clip-text text-transparent">LinkedIn</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-slate-100/90 max-w-3xl mx-auto">
              Automate your professional presence on LinkedIn. Share content, engage with your network, and build your professional brand with Postsiva.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
              <span className="text-[#6cb8ff]">LinkedIn</span>{' '}
              <span className="bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] bg-clip-text text-transparent">
                Features
              </span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
              Everything you need to manage and grow your professional presence on LinkedIn.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-[#4FAAFF]/30"
                >
                  <div className="mb-4 sm:mb-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#4FAAFF]/10 to-[#2F73FF]/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-[#4FAAFF]" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#6cb8ff] mb-2 sm:mb-3">{feature.title}</h3>
                  </div>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-[#F7F9FB]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
              <span className="bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] bg-clip-text text-transparent">
                Why LinkedIn Matters
              </span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
              Leverage LinkedIn to build your professional brand and grow your network.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-[#4FAAFF]/5 to-[#2F73FF]/5 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#6cb8ff] mb-3 sm:mb-4">{benefit.title}</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-br from-[#4FAAFF]/10 via-[#6EB9FF]/10 to-[#F7F9FB]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
            <span className="text-[#6cb8ff]">Ready to Connect Your</span>{' '}
            <span className="bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] bg-clip-text text-transparent">
              LinkedIn Account?
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto px-4">
            Start automating your LinkedIn presence today and see the difference Postsiva can make for your professional brand.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <a
              href="#"
              className="w-full sm:w-auto bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] text-white px-8 py-3 sm:py-4 rounded-lg hover:shadow-lg hover:shadow-[#4FAAFF]/40 transition font-medium text-base sm:text-lg"
            >
              Connect LinkedIn
            </a>
            <a
              href="#"
              className="w-full sm:w-auto border-2 border-slate-300 text-slate-700 px-8 py-3 sm:py-4 rounded-lg hover:border-[#4FAAFF] hover:text-[#4FAAFF] transition font-medium text-base sm:text-lg"
            >
              Learn More
            </a>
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

