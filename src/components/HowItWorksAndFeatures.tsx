"use client";

import { useState } from "react";
import {
  Upload,
  Sparkles,
  Calendar,
  Clock,
  Search,
  Zap,
  Users,
  Image as ImageIcon,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

interface StepCardProps {
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const StepCard = ({ step, title, description, icon }: StepCardProps) => {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 hover:shadow-xl transition-all hover:scale-[1.02] hover:border-[#4FAAFF]/30">
      <div className="h-14 w-14 bg-gradient-to-br from-[#6cb8ff] to-[#6cb8ff] rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-[#4FAAFF]/20">
        {icon}
      </div>
      <div className="text-sm font-semibold text-[#6cb8ff] mb-2">{step}</div>
        <h3 className="text-xl sm:text-2xl font-bold text-[#6cb8ff] mb-3">{title}</h3>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 hover:shadow-xl transition-all hover:scale-[1.02] hover:border-[#4FAAFF]/30">
      <div className="h-12 w-12 bg-gradient-to-br from-[#6cb8ff] to-[#6cb8ff] rounded-full flex items-center justify-center mb-4 shadow-lg shadow-[#4FAAFF]/20">
        {icon}
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-[#6cb8ff] mb-3">{title}</h3>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
};

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem = ({ question, answer, isOpen, onClick }: FAQItemProps) => {
  return (
    <div className="border border-slate-200 rounded-xl bg-white overflow-hidden">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 sm:p-6 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="text-base sm:text-lg font-semibold text-slate-900 pr-4">
          {question}
        </span>
        <ChevronDown
          className={`h-5 w-5 text-slate-500 flex-shrink-0 transition-transform ${
            isOpen ? "transform rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-5 sm:px-6 pb-5 sm:pb-6">
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
};

export default function HowItWorksAndFeatures() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const steps = [
    {
      step: "Step 1",
      title: "Connect Your Platforms",
      description:
        "Simply connect your LinkedIn, Instagram, Facebook, YouTube, and TikTok accounts with one click. Our secure integration ensures your data stays protected.",
      icon: <Upload className="text-white" size={28} />,
    },
    {
      step: "Step 2",
      title: "AI Content Generation",
      description:
        "Our AI analyzes your content and generates optimized captions, hashtags, and descriptions tailored for each platform's unique audience and algorithm.",
      icon: <Sparkles className="text-white" size={28} />,
    },
    {
      step: "Step 3",
      title: "Schedule & Publish",
      description:
        "Schedule your content for optimal posting times across all platforms or publish immediately with one click. Manage everything from a single dashboard.",
      icon: <Calendar className="text-white" size={28} />,
    },
  ];

  const features = [
    {
      icon: <Clock className="text-white" size={24} />,
      title: "Time Saving",
      description:
        "Reduce content creation time by 80%. Focus on creating while we handle the optimization, scheduling, and publishing across all platforms.",
    },
    {
      icon: <Search className="text-white" size={24} />,
      title: "SEO Optimization",
      description:
        "AI-generated titles and descriptions optimized for each platform's algorithm and search. Boost your visibility and reach organically.",
    },
    {
      icon: <Zap className="text-white" size={24} />,
      title: "Smart Scheduling",
      description:
        "Schedule content for peak engagement times based on your audience analytics. Maximize reach when your followers are most active.",
    },
    {
      icon: <Users className="text-white" size={24} />,
      title: "Audience Insights",
      description:
        "Get detailed analytics on what content performs best with your audience. Track engagement, reach, and growth across all platforms.",
    },
    {
      icon: <ImageIcon className="text-white" size={24} />,
      title: "AI Thumbnails",
      description:
        "Generate eye-catching thumbnails and images that increase click-through rates. AI-powered visuals optimized for each platform's format.",
    },
    {
      icon: <CheckCircle2 className="text-white" size={24} />,
      title: "Bulk Operations",
      description:
        "Process multiple posts at once and manage your entire content pipeline. Upload, schedule, and publish across all platforms simultaneously.",
    },
  ];

  const faqs = [
    {
      question: "How accurate is the AI-generated content?",
      answer:
        "Our AI uses advanced machine learning models trained on millions of successful social media posts. The content is optimized for each platform's algorithm and audience, with accuracy rates above 90% for engagement optimization. You can always review and edit the AI-generated content before publishing.",
    },
    {
      question: "What social media platforms are supported?",
      answer:
        "We currently support LinkedIn, Instagram, Facebook, YouTube, and TikTok. We're continuously adding new platforms based on user demand. All major platforms are connected through secure API integrations.",
    },
    {
      question: "Can I schedule posts for specific times?",
      answer:
        "Yes! You can schedule posts for specific dates and times across all platforms. Our smart scheduling feature also suggests optimal posting times based on your audience analytics to maximize engagement.",
    },
    {
      question: "Is there a free trial available?",
      answer:
        "Absolutely! We offer a 14-day free trial with full access to all features. No credit card required. You can connect all your platforms and start automating your social media management immediately.",
    },
    {
      question: "How secure is my content and data?",
      answer:
        "Security is our top priority. We use enterprise-grade encryption, OAuth 2.0 authentication, and comply with GDPR and SOC 2 standards. Your content and credentials are encrypted and stored securely. We never share your data with third parties.",
    },
    {
      question: "Can I customize the AI-generated content?",
      answer:
        "Yes! All AI-generated content is fully editable. You can modify captions, hashtags, descriptions, and scheduling before publishing. You can also set custom preferences and brand voice guidelines for the AI to follow.",
    },
  ];

  return (
    <>
      {/* How It Works Section */}
      <section className="bg-[#F7F9FB] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#6cb8ff] mb-3 sm:mb-4">
              How It Works
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Three simple steps to transform your social media workflow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((step, index) => (
              <StepCard
                key={index}
                step={step.step}
                title={step.title}
                description={step.description}
                icon={step.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Powerful Features Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#6cb8ff] mb-3 sm:mb-4">
              Powerful Features
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need to scale your social media presence
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#F7F9FB] py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#6cb8ff] mb-3 sm:mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need to know about our platform
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === index}
                onClick={() => toggleFAQ(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#6cb8ff] py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Ready to Transform Your Social Media?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 sm:mb-10 max-w-2xl mx-auto">
            Join thousands of creators and businesses who have already automated their social media success
          </p>
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#4FAAFF] text-base sm:text-lg font-semibold px-8 sm:px-10 py-3 sm:py-4 shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
            <Link href="/signin?mode=signup">Start Your Free Trial</Link>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    </>
  );
}

