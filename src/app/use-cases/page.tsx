'use client';

import { ArrowLeft, Linkedin, Instagram, Facebook, Music, Youtube, Twitter, Share2, Calendar, BarChart3, Sparkles, MessageSquare, Image as ImageIcon, Video, Hash, Zap, TrendingUp, Globe } from 'lucide-react';
import Link from 'next/link';

export default function UseCasesPage() {
  const platformUseCases = [
    {
      icon: Linkedin,
      platform: 'LinkedIn',
      description: 'Professional networking and B2B marketing platform for business growth and career development.',
      useCases: [
        'Post professional articles and industry insights',
        'Share company updates and achievements',
        'Publish thought leadership content',
        'Engage with professional network',
        'Schedule posts for optimal B2B engagement times',
        'Track professional content performance',
      ],
      color: 'from-[#0077B5] to-[#004182]',
      iconBg: 'bg-[#0077B5]',
    },
    {
      icon: Instagram,
      platform: 'Instagram',
      description: 'Visual content platform perfect for showcasing products, lifestyle, and creative content.',
      useCases: [
        'Post photos and carousel posts',
        'Share Instagram Stories and Reels',
        'Schedule posts for peak engagement hours',
        'Optimize hashtags for maximum reach',
        'Cross-post to Instagram and Facebook',
        'Track visual content performance metrics',
      ],
      color: 'from-[#833AB4] via-[#FD1D1D] to-[#FCAF45]',
      iconBg: 'bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45]',
    },
    {
      icon: Facebook,
      platform: 'Facebook',
      description: 'Social media marketing platform for community building and brand awareness.',
      useCases: [
        'Post status updates and announcements',
        'Share photos, videos, and links',
        'Schedule posts for Facebook Pages and Groups',
        'Create and manage Facebook Events',
        'Engage with comments and messages',
        'Analyze Facebook post engagement and reach',
      ],
      color: 'from-[#1877F2] to-[#0C5FCC]',
      iconBg: 'bg-[#1877F2]',
    },
    {
      icon: Music,
      platform: 'TikTok',
      description: 'Short-form video platform for viral content and trend-based marketing.',
      useCases: [
        'Create and schedule short video posts',
        'Jump on trending challenges and hashtags',
        'Post behind-the-scenes content',
        'Engage with TikTok community',
        'Schedule videos for optimal viewing times',
        'Track video views, likes, and shares',
      ],
      color: 'from-[#000000] to-[#333333]',
      iconBg: 'bg-black',
    },
    {
      icon: Youtube,
      platform: 'YouTube',
      description: 'Video content platform for long-form content, tutorials, and channel growth.',
      useCases: [
        'Schedule video uploads and premieres',
        'Post video descriptions and thumbnails',
        'Share video announcements across platforms',
        'Engage with YouTube community comments',
        'Optimize video titles and descriptions for SEO',
        'Track video performance and subscriber growth',
      ],
      color: 'from-[#FF0000] to-[#CC0000]',
      iconBg: 'bg-[#FF0000]',
    },
    {
      icon: Twitter,
      platform: 'Twitter (X)',
      description: 'Real-time micro-blogging platform for news, updates, and quick engagement.',
      useCases: [
        'Post tweets and thread content',
        'Share news and real-time updates',
        'Engage in trending conversations',
        'Schedule tweets for optimal engagement',
        'Retweet and quote tweet management',
        'Track tweet impressions and engagement rates',
      ],
      color: 'from-[#000000] to-[#1DA1F2]',
      iconBg: 'bg-black',
    },
  ];

  const industries = [
    {
      name: 'Technology',
      description: 'Tech companies use Postsiva to showcase products and engage developer communities.',
    },
    {
      name: 'Healthcare',
      description: 'Healthcare providers connect with patients and share health information.',
    },
    {
      name: 'Education',
      description: 'Educational institutions engage students and share valuable content.',
    },
    {
      name: 'Real Estate',
      description: 'Real estate agents showcase properties and connect with potential buyers.',
    },
    {
      name: 'Food & Beverage',
      description: 'Restaurants and cafes promote menus and engage with food lovers.',
    },
    {
      name: 'Fashion & Beauty',
      description: 'Fashion brands showcase collections and connect with style enthusiasts.',
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Save Time',
      description: 'Reduce content creation time by up to 80% with AI-powered automation.',
    },
    {
      icon: TrendingUp,
      title: 'Increase Engagement',
      description: 'Boost your engagement rates with optimized content and perfect timing.',
    },
    {
      icon: Globe,
      title: 'Multi-Platform Reach',
      description: 'Manage all your social media accounts from one unified dashboard.',
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Schedule posts at optimal times based on your audience analytics.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FB]">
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

          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight text-white">
              Use Cases
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-slate-100/90 max-w-3xl mx-auto mb-8">
              Learn how to use Postsiva for posting and managing content across all major social media platforms. Automate your posting workflow and grow your presence on LinkedIn, Instagram, Facebook, TikTok, YouTube, Twitter, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Platform Use Cases Grid */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
              <span className="text-[#6cb8ff]">Social Media Platform</span>{' '}
              <span className="bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] bg-clip-text text-transparent">
                Use Cases
              </span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
              Discover how to use Postsiva for posting and managing content on each social media platform. Connect your accounts and automate your posting workflow.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {platformUseCases.map((platform, index) => {
              const Icon = platform.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-[#4FAAFF]/30 hover:-translate-y-1"
                >
                  <div className="mb-4 sm:mb-6">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 ${platform.iconBg} rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#6cb8ff] mb-2 sm:mb-3">{platform.platform}</h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">{platform.description}</p>
                  </div>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Use Cases:</h4>
                    <ul className="space-y-2">
                      {platform.useCases.map((useCase, useCaseIndex) => (
                        <li key={useCaseIndex} className="flex items-start gap-2 text-sm text-slate-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#4FAAFF] mt-2 flex-shrink-0"></div>
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Features for All Platforms */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-[#F7F9FB]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
              <span className="bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] bg-clip-text text-transparent">
                Features for All Platforms
              </span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
              Postsiva provides powerful posting and automation features that work across all social media platforms.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Share2,
                title: 'Cross-Platform Posting',
                description: 'Create content once and post it to multiple platforms simultaneously with platform-specific optimizations.',
              },
              {
                icon: Calendar,
                title: 'Smart Scheduling',
                description: 'Schedule posts for optimal engagement times on each platform based on your audience analytics.',
              },
              {
                icon: Sparkles,
                title: 'AI Content Generation',
                description: 'Generate platform-optimized captions, hashtags, and content suggestions using AI.',
              },
              {
                icon: BarChart3,
                title: 'Performance Analytics',
                description: 'Track post performance, engagement rates, and growth metrics across all connected platforms.',
              },
              {
                icon: ImageIcon,
                title: 'Media Management',
                description: 'Upload and manage images, videos, and graphics optimized for each platform\'s requirements.',
              },
              {
                icon: Hash,
                title: 'Hashtag Optimization',
                description: 'Get AI-powered hashtag suggestions tailored for each platform to maximize reach and engagement.',
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:border-[#4FAAFF]/30"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-[#6cb8ff] to-[#4FAAFF] rounded-lg flex items-center justify-center mb-3">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[#4FAAFF] mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
              <span className="text-[#6cb8ff]">Key Benefits for</span>{' '}
              <span className="bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] bg-clip-text text-transparent">
                Your Business
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="text-center bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-100 hover:border-[#4FAAFF]/30 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[#6cb8ff] mb-2">{benefit.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white">
            Ready to Transform Your Social Media?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses using Postsiva to automate their social media workflow and grow their online presence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signin?mode=signup"
              className="bg-white text-[#4FAAFF] px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Get Started Free
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition"
            >
              Contact Sales
            </Link>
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
                  <span className="h-4 w-4 rounded-xl bg-gradient-to-br from-[#6cb8ff] to-[#6cb8ff]"></span>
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

