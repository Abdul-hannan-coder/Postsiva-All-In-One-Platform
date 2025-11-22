'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, Send, CheckCircle2, Loader2, X, ArrowLeft, Link2, MessageSquare, Sparkles } from 'lucide-react';
import Link from 'next/link';

const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z
    .string()
    .email('Please enter a valid email address')
    .min(5, 'Email must be at least 5 characters'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const WEBHOOK_URL = 'https://n8n.engrsquad.com/webhook/8b719698-6d50-4946-8343-11858460d30d';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      });

      if (response.status === 200 || response.status === 201) {
        setShowSuccessDialog(true);
        reset();
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(
        'Failed to send your message. Please try again later or contact us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FB]">
      {/* Hero Section with Back Button */}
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
        </div>
      </section>

      <main className="pt-8 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-[#4FAAFF] to-[#2F73FF] mb-6 shadow-lg shadow-[#4FAAFF]/40 animate-pulse">
              <Mail className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              <span className="text-[#6cb8ff]">Get in</span>{' '}
              <span className="bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] bg-clip-text text-transparent">
                Touch
              </span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4 leading-relaxed">
              Have questions about connecting your social media accounts? Want to learn how Postsiva can help streamline your social media workflow? 
              We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
            </p>
          </div>

          {/* Contact Form Card */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border border-slate-100 max-w-2xl mx-auto mb-12 sm:mb-16 transform hover:shadow-2xl transition-all duration-300">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 sm:space-y-7">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="text-base font-semibold text-slate-900">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full h-12 bg-slate-50 rounded-lg px-4 sm:px-5 py-3 placeholder-slate-400 text-slate-900 outline-none focus:ring-2 focus:ring-[#4FAAFF] border border-slate-200 focus:border-[#4FAAFF] transition text-base"
                  {...register('name')}
                  disabled={isSubmitting}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-base font-semibold text-slate-900">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="john.doe@example.com"
                  className="w-full h-12 bg-slate-50 rounded-lg px-4 sm:px-5 py-3 placeholder-slate-400 text-slate-900 outline-none focus:ring-2 focus:ring-[#4FAAFF] border border-slate-200 focus:border-[#4FAAFF] transition text-base"
                  {...register('email')}
                  disabled={isSubmitting}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label className="text-base font-semibold text-slate-900">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="Your message here..."
                  className="w-full min-h-32 max-h-96 bg-slate-50 rounded-lg px-4 sm:px-5 py-3 placeholder-slate-400 text-slate-900 outline-none focus:ring-2 focus:ring-[#4FAAFF] border border-slate-200 focus:border-[#4FAAFF] transition text-base resize-y overflow-y-auto"
                  {...register('message')}
                  disabled={isSubmitting}
                />
                {errors.message && (
                  <p className="text-sm text-red-500">{errors.message.message}</p>
                )}
              </div>

              {/* Error Message */}
              {submitError && (
                <div className="p-4 rounded-lg bg-red-50 border border-red-200">
                  <p className="text-sm text-red-600 font-medium">{submitError}</p>
                </div>
              )}

              {/* Submit Button */}
              <div className="w-full flex justify-center pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-w-40 h-14 bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] text-white px-8 py-3 rounded-lg hover:shadow-lg hover:shadow-[#6cb8ff]/40 transition font-semibold text-base flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Additional Info Section */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-lg hover:border-[#4FAAFF]/30 transition-all duration-300 transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] mb-4 shadow-md">
                <Mail className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2 text-lg">Quick Response</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We typically respond within 24 hours
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-lg hover:border-[#4FAAFF]/30 transition-all duration-300 transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] mb-4 shadow-md">
                <CheckCircle2 className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2 text-lg">Secure & Private</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your information is kept confidential
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-lg hover:border-[#4FAAFF]/30 transition-all duration-300 sm:col-span-2 lg:col-span-1 transform hover:-translate-y-1">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#6cb8ff] to-[#6cb8ff] mb-4 shadow-md">
                <Link2 className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2 text-lg">Social Media Connect</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Get help connecting all your accounts
              </p>
            </div>
          </div>

          {/* Why Contact Postsiva Section */}
          <div className="mt-12 sm:mt-16 bg-gradient-to-br from-[#4FAAFF]/5 to-[#2F73FF]/5 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 border border-slate-100 shadow-sm">
            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-[#6cb8ff]">
                Why Contact Postsiva?
              </h3>
              <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-6">
                Whether you need help connecting your social media accounts, have questions about our platform, 
                or want to learn how Postsiva can automate your social media workflow, we&apos;re here to help. 
                Our team is ready to assist you with all your social media automation needs.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mt-8">
                <div className="flex items-start gap-3 p-4 bg-white/50 rounded-lg">
                  <Link2 className="h-5 w-5 text-[#6cb8ff] mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="font-semibold text-slate-900 mb-1">Account Connection</h4>
                    <p className="text-sm text-slate-600">Get help connecting all your social media accounts</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white/50 rounded-lg">
                  <MessageSquare className="h-5 w-5 text-[#6cb8ff] mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="font-semibold text-slate-900 mb-1">Platform Support</h4>
                    <p className="text-sm text-slate-600">Questions about features and capabilities</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white/50 rounded-lg">
                  <Sparkles className="h-5 w-5 text-[#6cb8ff] mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="font-semibold text-slate-900 mb-1">AI Content Help</h4>
                    <p className="text-sm text-slate-600">Learn about AI-powered content creation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white/50 rounded-lg">
                  <Send className="h-5 w-5 text-[#6cb8ff] mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="font-semibold text-slate-900 mb-1">General Inquiries</h4>
                    <p className="text-sm text-slate-600">Any other questions about Postsiva</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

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
                <Link href="/signin?mode=signup">Get Started for Free</Link>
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

      {/* Success Dialog */}
      {showSuccessDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-300">
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setShowSuccessDialog(false)}
                className="text-slate-400 hover:text-slate-600 transition p-1 rounded-full hover:bg-slate-100"
                aria-label="Close dialog"
              >
                <X size={24} />
              </button>
            </div>
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-green-50 mb-4 animate-bounce">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Message Sent Successfully!</h3>
              <p className="text-base text-slate-600 mb-6 leading-relaxed">
                Thank you for reaching out. We&apos;ve received your message and will
                get back to you as soon as possible. We appreciate your patience!
              </p>
              <button
                onClick={() => setShowSuccessDialog(false)}
                className="bg-gradient-to-r from-[#4FAAFF] to-[#2F73FF] text-white px-8 py-3 rounded-lg hover:shadow-lg hover:shadow-[#4FAAFF]/40 transition font-semibold min-w-32 transform hover:scale-105"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

