// Platform authentication hooks
export { default as useTwitterAuth } from './twitter/useTwitterAuth';
export { default as useLinkedinAuth } from './linkedin/useLinkedinAuth';
export { default as useYoutubeAuth } from './youtube/useYoutubeAuth';
export { default as useInstagramAuth } from './instagram/useInstagramAuth';
export { default as useTiktokAuth } from './tiktok/useTiktokAuth';
export { default as usePinterestAuth } from './pinterest/usePinterestAuth';

// Type exports for TypeScript support
export type { TwitterAuthState, TwitterCreateTokenResponse, TwitterAuthAction } from './twitter/types/twitterTypes';
export type { LinkedInAuthState, LinkedInCreateTokenResponse, LinkedInAuthAction } from './linkedin/types/linkedinTypes';
export type { YoutubeAuthState, YoutubeCreateTokenResponse, YoutubeAuthAction } from './youtube/types/youtubeTypes';
export type { InstagramAuthState, InstagramCreateTokenResponse, InstagramAuthAction } from './instagram/types/instagramTypes';
export type { TikTokAuthState, TikTokCreateTokenResponse, TikTokAuthAction } from './tiktok/types/tiktokTypes';
export type { PinterestAuthState, PinterestCreateTokenResponse, PinterestAuthAction } from './pinterest/types/pinterestTypes';

