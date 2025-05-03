'use client'; // Required for useState and useEffect

import React, { useState, useEffect } from 'react';
import { ProfileCard } from '@/components/profile-card';
import { LinkCategory } from '@/components/link-category';
import { YouTubeEmbed } from '@/components/youtube-embed';
import { Code, Camera, Film, Link as LinkIcon, Rss, Wallpaper } from 'lucide-react'; // Import necessary icons
import { createSocialLinks, type SocialLink } from '@/components/social-links'; // Import helper

// Define hover colors
const developmentHoverColor = 'rgba(0, 128, 128, 0.3)'; // Teal subtle
const contentHoverColor = 'rgba(128, 0, 128, 0.3)'; // Purple subtle
const miscHoverColor = 'rgba(0, 0, 255, 0.3)'; // Blue subtle
const youtubeHoverColor = 'rgba(255, 0, 0, 0.3)'; // Red subtle

export default function Home() {
  const [backgroundStyle, setBackgroundStyle] = useState({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // Indicate client-side rendering is complete
    // Set initial background safely on client
    setBackgroundStyle({
        background: 'hsl(var(--background))',
        transition: 'background 0.5s ease-in-out',
    });
  }, []);


  const handleHover = (color: string | null) => {
     if (!isClient) return; // Prevent server-side execution

    if (color) {
       setBackgroundStyle({
         background: `radial-gradient(circle at center, ${color} 0%, hsl(var(--background)) 70%)`,
         transition: 'background 0.5s ease-in-out',
       });
    } else {
       setBackgroundStyle({
         background: 'hsl(var(--background))',
         transition: 'background 0.5s ease-in-out',
       });
    }
  };

  // Extract URLs from the image OCR text
    const allUrls = [
        // Content
        'https://www.youtube.com/@devpratyush',
        'https://www.instagram.com/dev.pratyushh/', // Dev Insta
        'https://unsplash.com/@devpratyush',
        'https://500px.com/p/devpratyush',
        'https://www.playbook.com/s/mishra/wallpapers',
        // Development
        'https://github.com/devpratyushh',
        'https://www.linkedin.com/in/devpratyush',
        'https://dev.to/devpratyush',
        'https://x.com/DevPratyush1', // Dev X
        'https://links.devpratyush.in.net/', // Links page
        // Socials
        'https://devpratyush.in.net/', // Personal site
        'https://www.instagram.com/mishra.pratyush/', // Personal Insta
        'https://letterboxd.com/devpratyush/',
        'https://x.com/dev_pratyushh', // Personal X
        'https://www.reddit.com/user/devpratyushmishra/',
        'https://t.me/devpratyush',
        'dev.pratyush@icloud.com', // Email
    ];

    // Create social links array using the helper function
    const socialLinks: SocialLink[] = createSocialLinks(allUrls);

  // Define links for other categories (excluding those now in socialLinks)
  const developmentLinks = [
    // These are now handled by socialLinks
    // { href: 'https://github.com/devpratyushh', label: 'GitHub', icon: <Github /> },
    // { href: 'https://www.linkedin.com/in/devpratyush', label: 'LinkedIn', icon: <Linkedin /> },
    // { href: 'https://dev.to/devpratyush', label: 'Dev.to', icon: <Code /> },
    // { href: 'https://x.com/DevPratyush1', label: 'X (Dev)', icon: <Twitter /> },
  ];

    const contentLinks = [
        // These are now handled by socialLinks
        // { href: 'https://www.instagram.com/dev.pratyushh/', label: 'Photography Instagram', icon: <Instagram /> },
        // { href: 'https://unsplash.com/@devpratyush', label: 'Unsplash', icon: <Camera /> },
        // { href: 'https://500px.com/p/devpratyush', label: '500px', icon: <Camera /> },
         { href: 'https://www.playbook.com/s/mishra/wallpapers', label: 'Wallpapers', icon: <Wallpaper /> }, // Keep specific ones if desired
    ];

   const miscLinks = [
       // These are now handled by socialLinks
       // { href: 'https://links.devpratyush.in.net/', label: 'All My Links', icon: <LinkIcon /> },
       // { href: 'https://devpratyush.in.net/', label: 'Personal Website', icon: <Rss /> },
       // { href: 'https://www.instagram.com/mishra.pratyush/', label: 'Personal Instagram', icon: <Instagram /> },
       // { href: 'https://letterboxd.com/devpratyush/', label: 'Letterboxd', icon: <Film /> },
       // { href: 'https://x.com/dev_pratyushh', label: 'X (Personal)', icon: <Twitter /> },
       // { href: 'https://www.reddit.com/user/devpratyushmishra/', label: 'Reddit', icon: <Code /> /* Replace with Reddit icon if available or use generic */ },
       // { href: 'https://t.me/devpratyush', label: 'Telegram', icon: <Send /> }, // Assuming Send icon for Telegram
   ];


  return (
    <div className="min-h-screen w-full pt-10 pb-20 flex flex-col items-center" style={isClient ? backgroundStyle : { background: 'hsl(var(--background))' }}>
       <div className="w-full max-w-3xl px-4 space-y-6 md:space-y-8">
         {/* Pass socialLinks to ProfileCard */}
        <ProfileCard
            name="Pratyush Sharma"
            imageUrl="https://picsum.photos/seed/pratyush/300/300"
            socialLinks={socialLinks}
        />

        {/* YouTube Embed - Highlighted */}
        <YouTubeEmbed
            channelId="UCiFCEgXA9Jlm_VPSU6f2Ytw" // Replace with actual channel ID for uploads playlist
            title="My YouTube Channel"
            hoverColor={youtubeHoverColor}
            onHover={handleHover}
         />

        {/* Link Categories - Removed Social Profiles */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 md:gap-8">
            {developmentLinks.length > 0 && (
               <LinkCategory
                title="Development Projects"
                icon={<Code className="text-teal-400" />}
                links={developmentLinks}
                hoverColor={developmentHoverColor}
                onLinkHover={handleHover}
              />
            )}
           {contentLinks.length > 0 && (
              <LinkCategory
                title="Content & Photography"
                icon={<Camera className="text-purple-400" />}
                links={contentLinks}
                hoverColor={contentHoverColor}
                onLinkHover={handleHover}
              />
            )}
           {miscLinks.length > 0 && (
               <LinkCategory
                   title="Miscellaneous"
                   icon={<LinkIcon className="text-blue-400" />}
                   links={miscLinks}
                   hoverColor={miscHoverColor}
                   onLinkHover={handleHover}
               />
            )}
        </div>
      </div>
    </div>
  );
}
