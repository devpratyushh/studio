
'use client'; // Required for useState and useEffect

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { SocialLinks, createSocialLinks, type SocialLink } from '@/components/social-links';
import { LinkButton } from '@/components/link-button';
import { Skeleton } from '@/components/ui/skeleton';
import { Code, Camera, Film, Link as LinkIcon, Rss, Wallpaper, Youtube, ExternalLink } from 'lucide-react';

interface LinkItem {
  href: string;
  label: string;
  icon?: React.ReactNode;
  openInAppScheme?: string;
}

export default function Home() {
  const [isClient, setIsClient] = useState(false);
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);
  const [isYouTubeLoading, setIsYouTubeLoading] = useState(true);

  // YouTube Channel ID - Replace if necessary
  const channelId = "UCiFCEgXA9Jlm_VPSU6f2Ytw";
  const profileImageUrl = "https://picsum.photos/seed/pratyush/300/300";
  const profileName = "Pratyush Sharma";
  const profileBio = "High School Student | Coder | Photographer";

  useEffect(() => {
    setIsClient(true); // Indicate client-side rendering is complete
    // Construct the embed URL on the client-side for YouTube
    const embedUrl = `https://www.youtube.com/embed?listType=user_uploads&list=${channelId}`;
    setIframeSrc(embedUrl);
  }, [channelId]);

  // URLs from the image OCR text
  const allUrls = [
    // Content
    'https://www.youtube.com/@devpratyush',
    'https://www.instagram.com/dev.pratyushh/', // Dev Insta
    'https://unsplash.com/@devpratyush',
    'https://500px.com/p/devpratyush',
    'https://www.playbook.com/s/mishra/wallpapers',
    // Development
    'https://github.com/devpratyushh',
    'https://www.linkedin.com/in/devpratyush', // LinkedIn
    'https://dev.to/devpratyush', // Dev.to
    'https://x.com/DevPratyush1', // Dev X
    'https://links.devpratyush.in.net/', // Links page
    // Socials
    'https://devpratyush.in.net/', // Personal site
    'https://www.instagram.com/mishra.pratyush/', // Personal Insta
    'https://letterboxd.com/devpratyush/',
    'https://x.com/dev_pratyushh', // Personal X
    'https://www.reddit.com/user/devpratyushmishra/',
    'https://t.me/devpratyush',
    'mailto:dev.pratyush@icloud.com', // Email (already formatted)
  ];

  // Specific URLs for the header
  const headerPlatformKeys = [
    'linkedin.com/in/devpratyush',
    'x.com/devpratyush1',
    'dev.to/devpratyush',
    'instagram.com/dev.pratyushh',
  ];
  const headerUrls = allUrls.filter(url =>
    headerPlatformKeys.some(key => url.includes(key))
  );

  // Create social links for the header
  const headerSocialLinks: SocialLink[] = createSocialLinks(headerUrls);
  const neonPlatformNames = ['linkedin', 'x (dev)', 'dev.to', 'instagram (dev)'];

  // Other URLs for potential future use or different sections (optional)
  // const otherUrls = allUrls.filter(url => !headerUrls.includes(url));
  // const otherSocialLinks: SocialLink[] = createSocialLinks(otherUrls);

  // Define links for categories (excluding those in the header)
  const developmentLinks: LinkItem[] = [
    { href: 'https://github.com/devpratyushh', label: 'GitHub', icon: <Code /> },
    { href: 'https://links.devpratyush.in.net/', label: 'Other Links', icon: <LinkIcon /> },
  ];

  const contentLinks: LinkItem[] = [
    { href: 'https://unsplash.com/@devpratyush', label: 'Unsplash', icon: <Camera /> },
    { href: 'https://500px.com/p/devpratyush', label: '500px', icon: <Camera /> },
    { href: 'https://www.playbook.com/s/mishra/wallpapers', label: 'Wallpapers', icon: <Wallpaper /> },
  ];

  const miscLinks: LinkItem[] = [
     { href: 'https://devpratyush.in.net/', label: 'Personal Site', icon: <LinkIcon /> },
     { href: 'https://www.instagram.com/mishra.pratyush/', label: 'Instagram (Personal)', icon: <Instagram /> },
     { href: 'https://letterboxd.com/devpratyush/', label: 'Letterboxd', icon: <Film /> },
     { href: 'https://x.com/dev_pratyushh', label: 'X (Personal)', icon: <Twitter /> },
     { href: 'https://www.reddit.com/user/devpratyushmishra/', label: 'Reddit', icon: <Rss /> }, // Using RSS for Reddit
     { href: 'https://t.me/devpratyush', label: 'Telegram', icon: <Send /> }, // Using Send for Telegram
     { href: 'mailto:dev.pratyush@icloud.com', label: 'Email', icon: <Mail /> },
  ];

  // Combine remaining link categories
  const linkCategories = [
    ...(developmentLinks.length > 0 ? [{ title: "Development & Links", icon: <Code className="text-teal-400" />, links: developmentLinks }] : []),
    ...(contentLinks.length > 0 ? [{ title: "Content & Photography", icon: <Camera className="text-purple-400" />, links: contentLinks }] : []),
    ...(miscLinks.length > 0 ? [{ title: "Other Socials & Misc", icon: <LinkIcon className="text-blue-400" />, links: miscLinks }] : []),
  ];

  return (
    <div className="min-h-screen w-full pt-10 pb-20 flex flex-col items-center space-y-8 bg-white text-black"> {/* Updated background and text color */}

      {/* Header Glassy Container */}
      <div className="glassy w-full max-w-3xl p-4 md:p-6 space-y-4 md:space-y-6">
        {/* Profile Section */}
        <div className="flex flex-col items-center text-center">
          <div className="relative h-24 w-24 md:h-32 md:w-32 mb-4 rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
            <Image
              src={profileImageUrl}
              alt={`Profile picture of ${profileName}`}
              layout="fill"
              objectFit="cover"
              priority
              data-ai-hint="profile picture person"
            />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">{profileName}</h1>
          <p className="text-sm md:text-base text-muted-foreground mt-1 mb-3">{profileBio}</p>
          {/* Specific Social Links for Header with Neon Effect */}
          <SocialLinks
            links={headerSocialLinks}
            applyNeonEffect={(platform) => neonPlatformNames.includes(platform.toLowerCase())}
          />
        </div>
      </div>

      {/* Main Content Glassy Container */}
      <div className="glassy w-full max-w-3xl p-4 md:p-6 space-y-6 md:space-y-8">

        {/* YouTube Embed Section */}
        <div className="w-full space-y-2">
          <h2 className="text-lg md:text-xl font-semibold flex items-center px-0 pt-0 pb-2">
            <Youtube className="mr-2 text-red-500" />
            My YouTube Channel
          </h2>
          <div className="pt-0">
            {isYouTubeLoading && <Skeleton className="w-full aspect-video rounded-md" />}
            {iframeSrc && (
              <div className={`w-full aspect-video overflow-hidden rounded-md border border-white/10 ${isYouTubeLoading ? 'hidden' : 'block'}`}>
                <iframe
                  width="100%"
                  height="100%"
                  src={iframeSrc}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  onLoad={() => setIsYouTubeLoading(false)}
                ></iframe>
              </div>
            )}
          </div>
        </div>

        {/* Link Categories Section */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 md:gap-8">
          {linkCategories.map((category, catIndex) => (
            <div key={catIndex} className="w-full space-y-3">
              <h2 className="text-lg md:text-xl font-semibold flex items-center pb-2 pt-0 px-0">
                {category.icon && <span className="mr-2">{category.icon}</span>}
                {category.title}
              </h2>
              <div className="space-y-3 pt-0">
                {category.links.map((link, linkIndex) => (
                  <LinkButton
                    key={linkIndex}
                    href={link.href}
                    label={link.label}
                    icon={link.icon}
                    openInAppScheme={link.openInAppScheme}
                    // Removed hover handlers as background animation is removed
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div> {/* End Main Content Glassy Container */}
    </div>
  );
}
// Import missing icons
import { Mail, Send, Twitter, Instagram } from 'lucide-react';

    