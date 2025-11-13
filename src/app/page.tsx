
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ImageLinkButton, type ImageLinkItem } from '@/components/image-link-button';
import { Youtube, Camera, Instagram as InstagramIcon, Wallpaper, Globe, Linkedin, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

// Inline SVG for Unsplash-like icon
const UnsplashIcon = () => (
    <svg
      className="h-6 w-6 text-black neobrutalist-icon"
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

// Inline SVG for Snapchat icon
const SnapchatIcon = () => (
  <svg
    className="h-full w-full"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.01,2.5a9.51,9.51,0,0,0-7.33,12.3,7.5,7.5,0,0,1,1.86-1.63,5.4,5.4,0,0,0,1.2-2.1,1,1,0,0,0-1-.87h0a1,1,0,0,0-1,.87,5.4,5.4,0,0,0,1.2,2.1,7.5,7.5,0,0,1,1.86,1.63,9.51,9.51,0,0,0,14.66,0,7.5,7.5,0,0,1,1.86-1.63,5.4,5.4,0,0,0,1.2-2.1,1,1,0,0,0-1-.87h0a1,1,0,0,0-1,.87,5.4,5.4,0,0,0,1.2,2.1,7.5,7.5,0,0,1,1.86,1.63A9.51,9.51,0,0,0,12.01,2.5Z" />
    <path d="M12.01,21.5a9.5,9.5,0,0,1-8-5,1,1,0,0,1,0-1.2,7.49,7.49,0,0,0,3-1.63,5.4,5.4,0,0,1,2.1-1.2,1,1,0,0,1,.87,1v0a1,1,0,0,1-.87,1,5.4,5.4,0,0,1-2.1,1.2,7.49,7.49,0,0,0-3,1.63,9.49,9.49,0,0,1,16,0,7.49,7.49,0,0,0-3-1.63,5.4,5.4,0,0,1-2.1-1.2,1,1,0,0,1-.87-1v0a1,1,0,0,1,.87-1,5.4,5.4,0,0,1,2.1,1.2,7.49,7.49,0,0,0,3,1.63,1,1,0,0,1,0,1.2A9.5,9.5,0,0,1,12.01,21.5Z" />
    <path d="M10.13,12.52a2.38,2.38,0,0,0,3.76,0c.17-.23.3-.49.39-.76a.49.49,0,0,0-.47-.66h-3.6a.49.49,0,0,0-.47.66C9.83,12,9.96,12.29,10.13,12.52Z" />
  </svg>
);


export default function Home() {
  const [activeIframe, setActiveIframe] = React.useState<string | null>('YouTube');
  
  // Profile Information
  const profileImageUrl = "https://yt3.googleusercontent.com/VrL77p5yr8nmLus0Ai8psrmBfHZF9_foesJ009nnIjmPsXcUT2gLIqmAzWcY6yvFk5sZPDzmZyI=s160-c-k-c0x00ffffff-no-rj";
  const profileName = "Pratyush";
  const profileBio = "Kahanikaar | Developer";

  const links: ImageLinkItem[] = [
    {
      href: 'https://www.youtube.com/@devpratyush',
      label: 'YouTube',
      description: 'Coz Cinema',
      icon: <Youtube className="h-6 w-6 neobrutalist-icon" />,
      isFeatured: true,
      colorClass: 'bg-youtube'
    },
    {
      href: 'https://unsplash.com/@devpratyush',
      label: 'Unsplash',
      description: 'High-quality images.',
      icon: <UnsplashIcon />,
      colorClass: 'bg-unsplash'
    },
    {
      href: 'https://www.instagram.com/dev.pratyushh/',
      label: 'Instagram',
      description: 'Dopamine inducers.',
      icon: <InstagramIcon className="h-6 w-6 neobrutalist-icon" />,
      colorClass: 'bg-instagram'
    },
    {
      href: 'https://www.playbook.com/s/mishra/wallpapers',
      label: 'Wallpapers',
      description: 'Sundar photu',
      icon: <Wallpaper className="h-6 w-6 neobrutalist-icon" />,
      colorClass: 'bg-wallpapers'
    },
    {
      href: 'https://devpratyush.in.net/',
      label: 'Personal Portfolio',
      description: 'Aao Kabhi haveli pe',
      icon: <Globe className="h-6 w-6 neobrutalist-icon" />,
      colorClass: 'bg-portfolio'
    },
  ];

  const socialLinks = [
    {
      href: 'https://www.linkedin.com/in/pratyush-mishra-a1b3b31b3/',
      label: 'LinkedIn',
      icon: <Linkedin className="h-full w-full" />,
      colorClass: 'text-linkedin hover:drop-shadow-[0_0_5px_#0077b5]',
    },
    {
      href: 'https://www.snapchat.com/add/pratyushmishra',
      label: 'Snapchat',
      icon: <SnapchatIcon />,
      colorClass: 'text-snapchat hover:drop-shadow-[0_0_5px_#FFFC00]',
    },
    {
      href: 'mailto:dev.pratyush@gmail.com',
      label: 'Mail',
      icon: <Mail className="h-full w-full" />,
      colorClass: 'text-gray-400 hover:text-white hover:drop-shadow-[0_0_5px_#ffffff]',
    }
  ]
  
  const IframeContent = () => {
    if (activeIframe === 'YouTube') {
      return (
        <iframe
          src="https://www.youtube.com/embed/fa2lg3EZj80?autoplay=1&mute=1&loop=1&playlist=fa2lg3EZj80&controls=0"
          width="100%"
          height="100%"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
      );
    }
    if (activeIframe === 'Instagram') {
      return (
        <iframe
          src="https://www.instagram.com/p/C2-Q2_yP8_w/embed"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          allowtransparency="true"
          className="w-full h-full"
        ></iframe>
      );
    }
    return (
       <iframe
          src="https://www.youtube.com/embed/fa2lg3EZj80?autoplay=1&mute=1&loop=1&playlist=fa2lg3EZj80&controls=0"
          width="100%"
          height="100%"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
    );
  };


  return (
    <div className="md:grid md:grid-cols-2 md:items-start md:gap-10 w-full max-w-6xl h-full md:h-auto md:max-h-[90vh] bg-card/60 md:bg-transparent backdrop-blur-lg md:backdrop-blur-none rounded-2xl md:overflow-hidden">
      {/* Left Section: Image */}
       <div className="relative hidden md:flex flex-col w-full h-full rounded-2xl overflow-hidden transition-opacity duration-300 p-4 space-y-4 neobrutalist-card">
          <div className="flex-grow rounded-2xl overflow-hidden">
            <IframeContent />
          </div>
          <div className="flex items-center justify-between p-2 flex-shrink-0">
              <p className="font-bold text-lg">My latest work</p>
              <Button asChild className="bg-red-600 hover:bg-red-700 text-white rounded-lg">
                <Link href="https://www.youtube.com/@devpratyush?sub_confirmation=1" target="_blank">
                  Subscribe
                </Link>
              </Button>
          </div>
        </div>
      
      {/* Right Section: Main Profile Card */}
      <div className="w-full p-8 md:p-0 flex flex-col h-full overflow-y-auto">
        <div className="space-y-6 flex-grow">
          {/* Profile Section */}
          <div className="neobrutalist-card p-6">
              <div className="flex flex-col items-center text-center space-y-3">
              <div className="relative h-28 w-28 md:h-32 md:w-32 mb-2 rounded-full overflow-hidden border-4 border-border shadow-lg animate-pulse-slow">
                  <Image
                  src={profileImageUrl}
                  alt={`Profile picture of ${profileName}`}
                  layout="fill"
                  objectFit="cover"
                  priority
                  data-ai-hint="profile picture person man"
                  />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">{profileName}</h1>
              <p className="text-md md:text-lg text-muted-foreground">{profileBio}</p>
              <div className="flex space-x-4 pt-2">
                  {socialLinks.map((link) => (
                  <Link
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className={cn("w-6 h-6 flex items-center justify-center transition-all duration-300", link.colorClass)}
                  >
                      <div className="w-full h-full">
                      {link.icon}
                      </div>
                  </Link>
                  ))}
              </div>
              </div>
          </div>

          {/* Links Section */}
          <div className="space-y-4 pt-2">
            {links.map((link, index) => (
              <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => (link.label === 'Instagram' || link.label === 'YouTube') && setActiveIframe(link.label)}
                  onMouseLeave={() => (link.label === 'Instagram' || link.label === 'YouTube') && setActiveIframe('YouTube')}
                >
                  <ImageLinkButton
                    key={index}
                    href={link.href}
                    label={link.label}
                    description={link.description}
                    icon={link.icon}
                    isFeatured={link.isFeatured}
                    colorClass={link.colorClass}
                    isActive={activeIframe === link.label}
                  />
                  {activeIframe === link.label && (
                    <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-current" style={{color: 'hsl(var(--background))'}}/>
                  )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

    