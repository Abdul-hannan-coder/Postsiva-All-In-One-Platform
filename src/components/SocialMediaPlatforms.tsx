"use client";

interface PlatformCardProps {
  title: string;
  description: string;
}

const PlatformCard = ({ title, description }: PlatformCardProps) => {
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8 hover:shadow-xl transition-all hover:scale-[1.02] hover:border-[#0084d1]/30">
      <h3 className="text-xl sm:text-2xl font-bold text-[#6cb8ff] mb-3 sm:mb-4 leading-tight">
        {title}
      </h3>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default function SocialMediaPlatforms() {
  const platforms = [
    {
      title: "LinkedIn Integration",
      description:
        "Connect your LinkedIn account and publish professional content with AI-optimized captions and hashtags for maximum engagement.",
    },
    {
      title: "Instagram Integration",
      description:
        "Automatically generate optimized titles, descriptions, and hashtags using artificial intelligence to boost your reach.",
    },
    {
      title: "Facebook Integration",
      description:
        "Schedule posts for optimal publishing times based on audience analytics and engagement patterns across all your pages.",
    },
    {
      title: "YouTube Integration",
      description:
        "Direct integration with YouTube API for seamless video content publishing and management with automated optimization.",
    },
    {
      title: "TikTok Integration",
      description:
        "Track performance metrics and get actionable insights for content optimization across all platforms in real-time.",
    },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#6cb8ff] mb-3 sm:mb-4 px-4">
            Our Application Purpose
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4 leading-relaxed">
            Connect all your social media platforms in one place and manage your
            content effortlessly with AI-powered automation.
          </p>
        </div>

        {/* First Row - 3 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
          {platforms.slice(0, 3).map((platform, index) => (
            <PlatformCard
              key={index}
              title={platform.title}
              description={platform.description}
            />
          ))}
        </div>

        {/* Second Row - 2 cards (centered) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {platforms.slice(3, 5).map((platform, index) => (
            <PlatformCard
              key={index + 3}
              title={platform.title}
              description={platform.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
