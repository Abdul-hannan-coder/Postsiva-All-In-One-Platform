  'use client';

  import { 
    BarChart3, Shield, Globe, TrendingUp, Settings, Rocket,
    Link2, Share2, MessageSquare, Image as ImageIcon, Calendar, Hash,
    ArrowLeft
  } from 'lucide-react';
  import Link from 'next/link';

  export default function FeaturesPage() {
    const features = [
      {
        icon: Link2,
        title: 'Social Media Connect',
        description: 'Connect all your social media accounts in one place. Link Facebook, Instagram, Twitter, LinkedIn, and more with a single click. Postsiva makes it easy to manage all your platforms from one dashboard.',
      },
      {
        icon: Share2,
        title: 'Multi-Platform Posting',
        description: 'Create content once and share it across all your connected social media platforms. No need to manually post to each platform—Postsiva handles it all automatically.',
      },
      {
        icon: MessageSquare,
        title: 'AI Content Creation',
        description: 'Generate engaging posts, captions, and hashtags with AI-powered content creation. Let Postsiva craft the perfect message for each platform while maintaining your brand voice.',
      },
      {
        icon: ImageIcon,
        title: 'Visual Content Management',
        description: 'Upload your images, videos, and graphics once. Postsiva automatically formats and optimizes them for each social media platform\'s requirements.',
      },
      {
        icon: Calendar,
        title: 'Smart Scheduling',
        description: 'Schedule your posts for optimal engagement times across all platforms. Postsiva analyzes your audience data to post when your followers are most active.',
      },
      {
        icon: Hash,
        title: 'Hashtag Optimization',
        description: 'AI-generated hashtags tailored for each platform to maximize your reach and engagement. Get trending hashtags that match your content and audience.',
      },
    ];

    const advancedCapabilities = [
      {
        icon: BarChart3,
        title: 'Cross-Platform Analytics',
        description: 'Track performance across all your connected social media accounts. Get comprehensive insights on engagement, reach, and growth metrics in one unified dashboard.',
      },
      {
        icon: Shield,
        title: 'Secure Connections',
        description: 'Bank-level encryption and security to protect your social media accounts. Your credentials are safe with Postsiva\'s enterprise-grade security protocols.',
      },
      {
        icon: Globe,
        title: 'Multi-Account Management',
        description: 'Manage multiple social media accounts and pages from a single Postsiva dashboard. Switch between accounts seamlessly without logging in and out.',
      },
      {
        icon: TrendingUp,
        title: 'Engagement Growth',
        description: 'AI-powered recommendations to boost your reach and engagement across all platforms. Postsiva learns what works best for your audience and suggests improvements.',
      },
      {
        icon: Settings,
        title: 'Custom Automation',
        description: 'Build custom workflows and automation rules for your social media content. Set up templates, auto-responses, and content queues tailored to your needs.',
      },
      {
        icon: Rocket,
        title: 'API Integration',
        description: 'Connect Postsiva with your favorite tools and platforms through our robust API. Integrate with CRM systems, analytics tools, and more.',
      },
    ];

    const whyChoose = [
      {
        title: 'Unified Social Media Hub',
        description: 'Connect all your social media accounts in one place. Postsiva eliminates the need to switch between multiple platforms and tools.',
      },
      {
        title: '24/7 Content Automation',
        description: 'Never miss an opportunity to engage. Postsiva works around the clock to schedule and publish your content across all connected platforms.',
      },
      {
        title: 'Easy Content Creation',
        description: 'Create content once and share it everywhere. No technical skills required—Postsiva handles the formatting and optimization for each platform.',
      },
      {
        title: 'Scalable Platform',
        description: 'Start with one social media account and scale to managing hundreds. Postsiva grows with your business without changing tools or workflows.',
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
            
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight text-white">
                Connect Your Social Media
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-8">
                Postsiva makes it easy to connect all your social media accounts and create content that engages your audience across every platform.
              </p>
            </div>
          </div>
        </section>

        {/* Powerful Features Section */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
                <span className="text-[#6cb8ff]">Powerful</span>{' '}
                <span className="bg-gradient-to-r from-[#4FAAFF] to-[#2F73FF] bg-clip-text text-transparent">
                  Features
                </span>
              </h2>
              <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
                Everything you need to connect your social media accounts and automate your content creation with Postsiva.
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

        {/* Advanced Capabilities Section */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-[#F7F9FB]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
                <span className="bg-gradient-to-r from-[#4FAAFF] to-[#2F73FF] bg-clip-text text-transparent">
                  Advanced Capabilities
                </span>
              </h2>
              <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
                Take your social media management to the next level with Postsiva&apos;s enterprise-grade features.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
              {advancedCapabilities.map((capability, index) => {
                const Icon = capability.icon;
                return (
                  <div
                    key={index}
                    className="group bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-[#4FAAFF]/30"
                  >
                    <div className="mb-4 sm:mb-6">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#4FAAFF]/10 to-[#2F73FF]/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-[#4FAAFF]" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#6cb8ff] mb-2 sm:mb-3">{capability.title}</h3>
                    </div>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{capability.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Postsiva Section */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#6cb8ff] font-bold mb-3 sm:mb-4 leading-tight">
                Why Choose <span className="bg-gradient-to-r from-[#4FAAFF] to-[#6cb8ff] bg-clip-text text-transparent">Postsiva</span>?
              </h2>
              <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
                Discover what makes Postsiva the leading choice for social media connection and content automation.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
              {whyChoose.map((reason, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-[#4FAAFF]/5 to-[#2F73FF]/5 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <h3 className="text-lg sm:text-xl font-bold text-[#6cb8ff] mb-3 sm:mb-4">{reason.title}</h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ready to Experience Section */}
        <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-br from-[#4FAAFF]/10 via-[#6EB9FF]/10 to-[#F7F9FB]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
              <span className="text-[#6cb8ff]">Ready to Connect Your</span>{' '}
                <span className="bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] bg-clip-text text-transparent">
                Social Media?
              </span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto px-4">
              Start connecting your social media accounts today and see the difference Postsiva can make for your content creation and engagement.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <a
                href="#"
                className="w-full sm:w-auto bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] text-white px-8 py-3 sm:py-4 rounded-lg hover:shadow-lg hover:shadow-[#4FAAFF]/40 transition font-medium text-base sm:text-lg"
              >
                Get Started Free
              </a>
              <a
                href="#"
                className="w-full sm:w-auto border-2 border-slate-300 text-slate-700 px-8 py-3 sm:py-4 rounded-lg hover:border-[#4FAAFF] hover:text-[#4FAAFF] transition font-medium text-base sm:text-lg"
              >
                Schedule a Demo
              </a>
            </div>
          </div>
        </section>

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
                  <span className="text-sm font-semibold tracking-tight text-[#6cb8ff]">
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
                  <p className="font-semibold text-[#6cb8ff] tracking-tight">
                    1000+
                  </p>
                  <p>Businesses</p>
                </div>
                <div>
                  <p className="font-semibold text-[#6cb8ff] tracking-tight">
                    100+
                  </p>
                  <p>Agents</p>
                </div>
                <div>
                  <p className="font-semibold text-[#6cb8ff] tracking-tight">
                    4.9/5
                  </p>
                  <p>Average rating</p>
                </div>
                <div>
                    <p className="font-semibold text-[#6cb8ff] tracking-tight">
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

