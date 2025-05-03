
'use client'; // Required for useState and useEffect

import React, { useCallback } from 'react';
import Image from 'next/image';
import { ImageLinkButton, type ImageLinkItem } from '@/components/image-link-button'; // Use new component
import { Youtube, Camera, Instagram as InstagramIcon, Wallpaper, Globe } from 'lucide-react'; // Use specific icons

// Inline SVG for Unsplash-like icon
const UnsplashIcon = () => (
    <svg
      className="h-6 w-6 text-foreground" // Adjust size and color as needed
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10 17 15 12 10 7" />
      <line x1="15" y1="12" x2="3" y2="12" />
    </svg>
  );


export default function Home() {
  // Profile Information
  const profileImageUrl = "https://picsum.photos/seed/pratyushmishra/300/300"; // Using new seed
  const profileName = "Pratyush Mishra";
  const profileBio = "Content Creator | Developer";

  // Function to update the bubble gradient CSS variable
  const setBubbleGradient = useCallback((gradientVarName: string) => {
    document.documentElement.style.setProperty('--bubble-gradient-current', `var(${gradientVarName})`);
  }, []);

  // Function to reset the bubble gradient to default
  const resetBubbleGradient = useCallback(() => {
    document.documentElement.style.setProperty('--bubble-gradient-current', 'var(--gradient-default)');
  }, []);

  // Links based on the image - Add gradientVarName to each link
  const links: (ImageLinkItem & { gradientVarName: string })[] = [
    {
      href: 'https://www.youtube.com/@devpratyush', // Assuming this is the correct YouTube link
      label: 'YouTube',
      description: 'Coz Cinema',
      icon: <Youtube className="h-6 w-6 text-red-500" />,
      isFeatured: true,
      gradientVarName: '--gradient-youtube',
    },
    {
      href: 'https://unsplash.com/@devpratyush',
      label: 'Unsplash',
      description: 'High-quality images.',
      icon: <UnsplashIcon />, // Use custom Unsplash icon
      gradientVarName: '--gradient-unsplash',
    },
    {
      href: 'https://www.instagram.com/dev.pratyushh/', // Assuming dev instagram
      label: 'Instagram',
      description: 'Dopamine inducers.',
      icon: <InstagramIcon className="h-6 w-6 text-[#E1306C]" />, // Style Instagram icon color
      gradientVarName: '--gradient-instagram',
    },
    {
      href: 'https://www.playbook.com/s/mishra/wallpapers',
      label: 'Wallpapers',
      description: 'Sundar photu',
      icon: <Wallpaper className="h-6 w-6 text-purple-500" />, // Example color
      gradientVarName: '--gradient-wallpapers',
    },
    {
      href: 'https://devpratyush.in.net/', // Assuming personal site is the portfolio
      label: 'Personal Portfolio',
      description: 'Aao Kabhi haveli pe',
      icon: <Globe className="h-6 w-6 text-blue-500" />, // Example color
      gradientVarName: '--gradient-portfolio',
    },
  ];

  // Note: The "Total Visits: 0" part is not implemented as it requires backend logic.

  return (
    <div className="glassy w-full max-w-md p-6 md:p-8 space-y-6"> {/* Single glassy container, max-width */}

      {/* Profile Section */}
      <div className="flex flex-col items-center text-center space-y-2">
        <div className="relative h-24 w-24 md:h-28 md:w-28 mb-3 rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
          <Image
            src={profileImageUrl}
            alt={`Profile picture of ${profileName}`}
            layout="fill"
            objectFit="cover"
            priority
            data-ai-hint="profile picture person man"
          />
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-foreground">{profileName}</h1>
        <p className="text-sm md:text-base text-muted-foreground">{profileBio}</p>
      </div>

      {/* Links Section */}
      <div className="space-y-4">
        {links.map((link, index) => (
          <ImageLinkButton
            key={index}
            href={link.href}
            label={link.label}
            description={link.description}
            icon={link.icon}
            isFeatured={link.isFeatured}
            // Add hover handlers
            onMouseEnter={() => setBubbleGradient(link.gradientVarName)}
            onMouseLeave={resetBubbleGradient}
          />
        ))}
      </div>

       {/* Placeholder for Total Visits - Hidden for now */}
       {/* <div className="text-center text-xs text-muted-foreground mt-6">
         Total Visits: 0
       </div> */}

    </div>
  );
}

// Remove unused imports if any remain
// import { SocialLinks, createSocialLinks, type SocialLink } from '@/components/social-links';
// import { LinkButton } from '@/components/link-button';
// import { Skeleton } from '@/components/ui/skeleton';
// import { Code, Film, Link as LinkIcon, Rss, ExternalLink, Mail, Send, Twitter } from 'lucide-react';
