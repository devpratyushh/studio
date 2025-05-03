'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Twitter, Instagram, Youtube, Mail, Link as LinkIcon, Code, Camera, Clapperboard, Send, Book } from 'lucide-react'; // Add more icons as needed
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// Define a type for social links
export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}

interface SocialLinksProps {
  links: SocialLink[];
}

// Helper function to get the appropriate icon
const getIcon = (platform: string): React.ReactNode => {
  switch (platform.toLowerCase()) {
    case 'github':
      return <Github className="h-5 w-5" />;
    case 'linkedin':
      return <Linkedin className="h-5 w-5" />;
    case 'twitter':
    case 'x':
      return <Twitter className="h-5 w-5" />; // Using Twitter icon for X
    case 'instagram':
      return <Instagram className="h-5 w-5" />;
    case 'youtube':
      return <Youtube className="h-5 w-5" />;
    case 'email':
      return <Mail className="h-5 w-5" />;
    case 'dev.to':
        return <Code className="h-5 w-5"/> // Placeholder
    case 'unsplash':
        return <Camera className="h-5 w-5"/> // Placeholder
    case '500px':
        return <Camera className="h-5 w-5"/> // Placeholder
    case 'letterboxd':
        return <Clapperboard className="h-5 w-5"/> // Placeholder
    case 'telegram':
        return <Send className="h-5 w-5" />; // Placeholder, Send icon might fit
    case 'playbook':
        return <Book className="h-5 w-5" />; // Placeholder
    case 'reddit':
      // Inline SVG for Reddit as it's not in lucide-react
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.65 13.83c-.53.53-1.38.85-2.28.85-.9 0-1.75-.32-2.28-.85l-1.56 1.56c.7.63 1.65 1 2.7 1s2-.37 2.7-1l-1.56-1.56c.02 0 .03.01.04.01.01 0 .03-.01.04-.01l-.04.01zm-1.14-3.3c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-6.02 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm6.86-2.45c.35-.93.22-1.99-.39-2.75-.61-.76-1.55-1.19-2.58-1.19h-.11c-1.03 0-1.97.43-2.58 1.19-.61.76-.74 1.82-.39 2.75.19.5.6.9 1.14 1.11.54.21 1.15.21 1.69 0 .54-.21.95-.61 1.14-1.11zm-5.23.64c.18-.18.44-.29.71-.29s.53.11.71.29c.18.18.29.44.29.71s-.11.53-.29.71c-.18.18-.44.29-.71.29s-.53-.11-.71-.29c-.18-.18-.29-.44-.29-.71s.11-.53.29-.71zm3.9 0c.18-.18.44-.29.71-.29s.53.11.71.29c.18.18.29.44.29.71s-.11.53-.29.71c-.18.18-.44.29-.71.29s-.53-.11-.71-.29c-.18-.18-.29-.44-.29-.71s.11-.53.29-.71z"/>
        </svg>
      );
    default:
      return <LinkIcon className="h-5 w-5" />; // Default link icon
  }
};

// Mapping of URLs to platform names (adjust keys as needed based on your link structure)
const platformMapping: { [key: string]: string } = {
  'youtube.com': 'YouTube',
  'instagram.com/dev.pratyushh': 'Instagram (Dev)', // Specific Instagram
  'instagram.com/mishra.pratyush': 'Instagram (Personal)', // Specific Instagram
  'unsplash.com': 'Unsplash',
  '500px.com': '500px',
  'playbook.com': 'Playbook',
  'github.com': 'GitHub',
  'linkedin.com': 'LinkedIn',
  'dev.to': 'Dev.to',
  'x.com/devpratyush1': 'X (Dev)', // Specific X/Twitter
  'x.com/dev_pratyushh': 'X (Personal)', // Specific X/Twitter
  'links.devpratyush.in.net': 'Links', // Linktree-like
  'devpratyush.in.net': 'Website', // Personal site
  'letterboxd.com': 'Letterboxd',
  'reddit.com': 'Reddit',
  't.me': 'Telegram',
  'icloud.com': 'Email', // Treat email as a platform
};

// Function to determine platform from URL
const getPlatformFromUrl = (url: string): string => {
    if (url.startsWith('mailto:')) {
        return 'Email';
    }
  try {
    const hostname = new URL(url).hostname;
    const path = new URL(url).pathname;

    // Prioritize specific paths/subdomains if needed
    for (const key in platformMapping) {
        // Check for specific user handles first if they are part of the key
      if (url.includes(key) && key.includes('/')) {
        return platformMapping[key];
      }
    }
     // Then check general domains
     for (const key in platformMapping) {
         if (hostname.includes(key.split('/')[0])) { // Check domain part only
            return platformMapping[key];
         }
     }


  } catch (e) {
    console.error("Invalid URL:", url, e);
  }
  return 'Website'; // Default platform name
};


export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <TooltipProvider>
      {/* Added mt-2 for spacing below the name and mb-2 for spacing above the description */}
      <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 mt-2 mb-2">
        {links.map((link, index) => (
          <Tooltip key={index}>
            <TooltipTrigger asChild>
              <Link
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Link to ${link.platform}`}
                className={cn(
                  "text-muted-foreground hover:text-foreground transition-colors duration-200 p-2 rounded-full hover:bg-white/10" // Added padding and hover background
                )}
              >
                {link.icon}
              </Link>
            </TooltipTrigger>
            <TooltipContent>
              <p>{link.platform}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}

// Helper function to create the links array (can be used in the parent component)
export const createSocialLinks = (urls: string[]): SocialLink[] => {
  return urls.map(url => {
    const platform = getPlatformFromUrl(url);
    const finalUrl = platform === 'Email' && !url.startsWith('mailto:') ? `mailto:${url}` : url;
    return {
      platform: platform,
      url: finalUrl,
      icon: getIcon(platform),
    };
  }).sort((a, b) => a.platform.localeCompare(b.platform)); // Optional: sort alphabetically
};
