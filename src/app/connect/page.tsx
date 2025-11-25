'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import {
  useTwitterAuth,
  useLinkedinAuth,
  useYoutubeAuth,
  useInstagramAuth,
  useTiktokAuth,
  usePinterestAuth,
} from '@/lib/hooks/platforms';

export default function ConnectPage() {
  const [selectedPlatform] = useState<string | null>('TikTok');
  const [connectingPlatform, setConnectingPlatform] = useState<string | null>(null);
  const [connectedPlatforms, setConnectedPlatforms] = useState<Set<string>>(new Set());

  // Initialize all platform hooks
  const twitterAuth = useTwitterAuth();
  const linkedinAuth = useLinkedinAuth();
  const youtubeAuth = useYoutubeAuth();
  const instagramAuth = useInstagramAuth();
  const tiktokAuth = useTiktokAuth();
  const pinterestAuth = usePinterestAuth();

  // Map platform IDs to their hooks
  const platformHooks: Record<string, {
    initiateConnect: () => Promise<void>;
    isLoading: boolean;
    error: string | null;
    success: boolean;
  }> = {
    twitter: {
      initiateConnect: twitterAuth.initiateTwitterConnect,
      isLoading: twitterAuth.isLoading,
      error: twitterAuth.error,
      success: twitterAuth.success,
    },
    linkedin: {
      initiateConnect: linkedinAuth.initiateLinkedinConnect,
      isLoading: linkedinAuth.isLoading,
      error: linkedinAuth.error,
      success: linkedinAuth.success,
    },
    youtube: {
      initiateConnect: youtubeAuth.initiateYoutubeConnect,
      isLoading: youtubeAuth.isLoading,
      error: youtubeAuth.error,
      success: youtubeAuth.success,
    },
    instagram: {
      initiateConnect: instagramAuth.initiateInstagramConnect,
      isLoading: instagramAuth.isLoading,
      error: instagramAuth.error,
      success: instagramAuth.success,
    },
    tiktok: {
      initiateConnect: tiktokAuth.initiateTikTokConnect,
      isLoading: tiktokAuth.isLoading,
      error: tiktokAuth.error,
      success: tiktokAuth.success,
    },
    pinterest: {
      initiateConnect: pinterestAuth.initiatePinterestConnect,
      isLoading: pinterestAuth.isLoading,
      error: pinterestAuth.error,
      success: pinterestAuth.success,
    },
  };

  // Update connected platforms when success changes
  useEffect(() => {
    Object.entries(platformHooks).forEach(([platformId, hook]) => {
      if (hook.success) {
        setConnectedPlatforms(prev => new Set(prev).add(platformId));
        setConnectingPlatform(null);
      }
    });
  }, [
    twitterAuth.success,
    linkedinAuth.success,
    youtubeAuth.success,
    instagramAuth.success,
    tiktokAuth.success,
    pinterestAuth.success,
  ]);

  const platforms = [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      description: 'Professional networking and B2B marketing',
      users: '2.3M+ users',
      icon: (
        <div className="w-12 h-12 bg-[#0077B5] rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">in</span>
        </div>
      ),
    },
    {
      id: 'instagram',
      name: 'Instagram',
      description: 'Visual content and influencer marketing',
      users: '1.4B+ users',
      icon: (
        <div className="w-12 h-12 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </div>
      ),
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      description: 'Short-form video content and viral marketing',
      users: '1B+ users',
      icon: (
        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
          <svg className="w-8 h-8 text-black" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
          </svg>
        </div>
      ),
    },
    {
      id: 'youtube',
      name: 'YouTube',
      description: 'Video content creation and channel growth',
      users: '2.7B+ users',
      icon: (
        <div className="w-12 h-12 bg-[#FF0000] rounded-lg flex items-center justify-center">
          <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
        </div>
      ),
    },
    {
      id: 'twitter',
      name: 'Twitter',
      description: 'Real-time updates and micro-blogging',
      users: '450M+ users',
      icon: (
        <div className="w-12 h-12 bg-[#000000] rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </div>
      ),
    },
    {
      id: 'pinterest',
      name: 'Pinterest',
      description: 'Visual discovery and inspiration',
      users: '450M+ users',
      icon: (
        <div className="w-12 h-12 bg-[#E60023] rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19c-.721 0-1.418-.109-2.073-.312.286-.465.713-1.227.93-1.878.085-.359.52-2.186.52-2.186.265.51 1.041.96 1.863.96 2.451 0 4.112-2.28 4.112-5.33 0-2.28-1.923-3.878-4.666-3.878-3.177 0-4.923 1.858-4.923 3.78 0 1.429.541 2.688 1.704 3.16.191.08.219.143.163.44-.056.188-.188.636-.243.812-.08.31-.326.38-.6.28-1.677-.78-2.723-3.23-2.723-5.2 0-4.24 3.08-8.14 8.91-8.14 4.68 0 7.76 2.84 7.76 6.64 0 4.65-2.93 8.38-7.14 8.38z"/>
          </svg>
        </div>
      ),
    },
  ];

  const handleConnect = async (platformId: string) => {
    const platformHook = platformHooks[platformId];
    if (!platformHook) return;

    setConnectingPlatform(platformId);
    
    try {
      await platformHook.initiateConnect();
      // Success is handled by useEffect watching the success state
    } catch (error) {
      console.error(`Failed to connect ${platformId}:`, error);
      setConnectingPlatform(null);
      // Error is already set in the hook state
    }
  };

  const isPlatformConnecting = (platformId: string) => {
    return connectingPlatform === platformId || platformHooks[platformId]?.isLoading;
  };

  const isPlatformConnected = (platformId: string) => {
    return connectedPlatforms.has(platformId) || platformHooks[platformId]?.success;
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-b from-[#4FAAFF] via-[#6EB9FF] to-[#F7F9FB]">
      {/* Starry background effect */}
      <div className="fixed inset-0 opacity-20" style={{
        backgroundImage: `radial-gradient(2px 2px at 20% 30%, white, transparent),
                          radial-gradient(2px 2px at 60% 70%, white, transparent),
                          radial-gradient(1px 1px at 50% 50%, white, transparent),
                          radial-gradient(1px 1px at 80% 10%, white, transparent),
                          radial-gradient(2px 2px at 90% 60%, white, transparent),
                          radial-gradient(1px 1px at 33% 80%, white, transparent),
                          radial-gradient(1px 1px at 55% 20%, white, transparent)`,
        backgroundSize: '200% 200%',
      }}></div>

      <div className="relative z-10 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <div className="mb-8">
            <Link
              href="/signin"
              className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors text-sm font-medium"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </div>

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              Choose Your Platform
            </h1>
            <p className="text-white/90 text-lg sm:text-xl max-w-3xl mx-auto">
              Connect and automate your social media presence across multiple platforms. Select a platform to get started with AI-powered content creation and scheduling.
            </p>
          </div>

          {/* Platform Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {platforms.map((platform) => (
              <div
                key={platform.id}
                className={`bg-white/10 backdrop-blur-md rounded-xl p-6 transition-all duration-300 hover:shadow-xl ${
                  platform.id === 'tiktok'
                    ? 'border-0'
                    : selectedPlatform === platform.name
                    ? 'border-2 border-[#01a6f5] shadow-lg shadow-[#01a6f5]/30 bg-white/20'
                    : 'border-2 border-white/20 hover:border-white/30'
                }`}
              >
                {/* Icon */}
                <div className="mb-4">
                  {platform.icon}
                </div>

                {/* Platform Name */}
                <h3 className="text-xl font-bold text-white mb-2">{platform.name}</h3>

                {/* Description */}
                <p className="text-white/80 text-sm mb-4">{platform.description}</p>

                {/* Users Count */}
                <p className="text-[#01a6f5] text-sm font-medium mb-4">{platform.users}</p>

                {/* Connect Button */}
                <button
                  onClick={() => handleConnect(platform.id)}
                  disabled={isPlatformConnecting(platform.id) || isPlatformConnected(platform.id)}
                  className="w-full py-2.5 px-4 bg-[#01a6f5] hover:bg-[#01a6f5]/90 disabled:bg-[#01a6f5]/70 disabled:cursor-not-allowed text-white rounded-lg font-semibold text-sm transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                >
                  {isPlatformConnecting(platform.id) ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Connecting...
                    </>
                  ) : isPlatformConnected(platform.id) ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Connected
                    </>
                  ) : (
                    `Connect ${platform.name}`
                  )}
                </button>
                
                {/* Error Message */}
                {platformHooks[platform.id]?.error && (
                  <p className="text-red-300 text-xs mt-2">{platformHooks[platform.id].error}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </ProtectedRoute>
  );
}

