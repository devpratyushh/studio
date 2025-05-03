'use client'; // Required for useState and useEffect

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { SocialLinks, createSocialLinks, type SocialLink } from '@/components/social-links';
import { LinkButton } from '@/components/link-button';
import { Skeleton } from '@/components/ui/skeleton';
import { Code, Camera, Film, Link as LinkIcon, Rss, Wallpaper, Youtube, ExternalLink } from 'lucide-react'; // Import necessary icons including Youtube

// Define hover colors
const developmentHoverColor = 'rgba(0, 128, 128, 0.3)'; // Teal subtle
const contentHoverColor = 'rgba(128, 0, 128, 0.3)'; // Purple subtle
const miscHoverColor = 'rgba(0, 0, 255, 0.3)'; // Blue subtle
const youtubeHoverColor = 'rgba(255, 0, 0, 0.3)'; // Red subtle

interface LinkItem {
  href: string;
  label: string;
  icon?: React.ReactNode;
  openInAppScheme?: string;
}

export default function Home() {
  const [backgroundStyle, setBackgroundStyle] = useState({});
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
    // Set initial background safely on client
    setBackgroundStyle({
        background: 'hsl(var(--background))',
        transition: 'background 0.5s ease-in-out',
    });
    // Construct the embed URL on the client-side for YouTube
    const embedUrl = `https://www.youtube.com/embed?listType=user_uploads&list=${channelId}`;
    setIframeSrc(embedUrl);
  }, [channelId]);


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
  const developmentLinks: LinkItem[] = [
    // Empty now, as all dev-related links were social media/platforms
  ];

    const contentLinks: LinkItem[] = [
        // Only keep non-social links
         { href: 'https://www.playbook.com/s/mishra/wallpapers', label: 'Wallpapers', icon: <Wallpaper /> },
    ];

   const miscLinks: LinkItem[] = [
        // Empty now, as all misc links were social media/platforms or personal site
   ];

   // Combine link categories for easier rendering
   const linkCategories = [
     ...(developmentLinks.length > 0 ? [{ title: "Development Projects", icon: <Code className="text-teal-400" />, links: developmentLinks, hoverColor: developmentHoverColor }] : []),
     ...(contentLinks.length > 0 ? [{ title: "Content & Photography", icon: <Camera className="text-purple-400" />, links: contentLinks, hoverColor: contentHoverColor }] : []),
     ...(miscLinks.length > 0 ? [{ title: "Miscellaneous", icon: <LinkIcon className="text-blue-400" />, links: miscLinks, hoverColor: miscHoverColor }] : []),
   ];


  return (
    <div className="min-h-screen w-full pt-10 pb-20 flex flex-col items-center" style={isClient ? backgroundStyle : { background: 'hsl(var(--background))' }}>
       {/* Single Glassy Container */}
       <div className="glassy w-full max-w-3xl p-4 md:p-6 space-y-6 md:space-y-8">

         {/* Profile Section (Integrated from ProfileCard) */}
         <div className="flex flex-col items-center text-center">
            <div className="relative h-24 w-24 md:h-32 md:w-32 mb-4 rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
              <Image
                src={profileImageUrl}
                alt={`Profile picture of ${profileName}`}
                layout="fill"
                objectFit="cover"
                priority // Load image faster as it's above the fold
                data-ai-hint="profile picture person"
              />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{profileName}</h1>
            <SocialLinks links={socialLinks} />
            <p className="text-sm md:text-base text-muted-foreground mt-2 mb-4">{profileBio}</p>
         </div>

        {/* YouTube Embed Section (Integrated from YouTubeEmbed) */}
        <div
           className="w-full glassy-hover-target space-y-2"
           onMouseEnter={() => handleHover(youtubeHoverColor)}
           onMouseLeave={() => handleHover(null)}
        >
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

        {/* Link Categories Section (Integrated from LinkCategory) */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 md:gap-8">
           {linkCategories.map((category, catIndex) => (
             <div key={catIndex} className="w-full glassy-hover-target space-y-3">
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
                      onHover={handleHover} // Pass the main hover handler
                      hoverColor={category.hoverColor} // Pass the specific color for this category
                    />
                  ))}
                </div>
             </div>
           ))}
        </div>
      </div> {/* End Single Glassy Container */}
    </div>
  );
}
