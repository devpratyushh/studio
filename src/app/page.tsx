
'use client';

import React, { useEffect, useRef, useState } from 'react';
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

// Inline SVG for Letterboxd icon
const LetterboxdIcon = () => (
    <svg 
        className="h-full w-full" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        xmlns="http://www.w3.org/2000/svg">
        <path d="M18.571 4H5.429a1.429 1.429 0 00-1.429 1.429V18.57a1.429 1.429 0 001.429 1.43h13.142a1.429 1.429 0 001.429-1.429V5.429A1.429 1.429 0 0018.571 4zM8.571 16.571a2.857 2.857 0 110-5.714 2.857 2.857 0 010 5.714zm3.858 0a2.857 2.857 0 110-5.714 2.857 2.857 0 010 5.714zm3.857 0a2.857 2.857 0 110-5.714 2.857 2.857 0 010 5.714z" />
    </svg>
);


export default function Home() {
  const [activeIframe, setActiveIframe] = React.useState<string | null>(null);
  const [lastHovered, setLastHovered] = React.useState<string>('YouTube');
  const [gradient, setGradient] = useState<string | null>('--youtube-gradient');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  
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
      colorClass: 'bg-youtube',
      embedUrl: 'https://www.youtube.com/embed/fa2lg3EZj80?autoplay=1&mute=1&loop=1&playlist=fa2lg3EZj80&controls=0',
      gradient: '--youtube-gradient'
    },
    {
      href: 'https://unsplash.com/@devpratyush',
      label: 'Unsplash',
      description: 'High-quality images.',
      icon: <UnsplashIcon />,
      colorClass: 'bg-unsplash',
      embedUrl: 'https://images.unsplash.com/photo-1714825756232-727168945366?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      gradient: '--unsplash-gradient'
    },
    {
      href: 'https://www.instagram.com/dev.pratyushh/',
      label: 'Instagram',
      description: 'Dopamine inducers.',
      icon: <InstagramIcon className="h-6 w-6 neobrutalist-icon" />,
      colorClass: 'bg-instagram',
      embedUrl: 'https://www.instagram.com/dev.pratyushh/',
      gradient: '--instagram-gradient'
    },
    {
      href: 'https://www.playbook.com/s/mishra/wallpapers',
      label: 'Wallpapers',
      description: 'Sundar photu',
      icon: <Wallpaper className="h-6 w-6 neobrutalist-icon" />,
      colorClass: 'bg-wallpapers',
      embedUrl: 'https://www.playbook.com/s/mishra/wallpapers',
      gradient: '--wallpapers-gradient'
    },
    {
      href: 'https://devpratyush.in.net/',
      label: 'Personal Portfolio',
      description: 'Aao Kabhi haveli pe',
      icon: <Globe className="h-6 w-6 neobrutalist-icon" />,
      colorClass: 'bg-portfolio',
      embedUrl: 'https://devpratyush.in.net/',
      gradient: '--portfolio-gradient'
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
      href: 'https://letterboxd.com/pratyush/',
      label: 'Letterboxd',
      icon: <LetterboxdIcon />,
      colorClass: 'text-[#00C030] hover:drop-shadow-[0_0_5px_#00C030]',
    },
    {
      href: 'mailto:dev.pratyush@gmail.com',
      label: 'Mail',
      icon: <Mail className="h-full w-full" />,
      colorClass: 'text-red-500 hover:drop-shadow-[0_0_5px_#ef4444]',
    }
  ]
  
  useEffect(() => {
    if (gradient) {
      document.body.style.setProperty('--active-gradient', `var(${gradient})`);
      document.body.classList.remove('fade-out');
    } else {
      document.body.classList.add('fade-out');
    }
  }, [gradient]);

  const IframeContent = () => {
    const activeLabel = activeIframe || lastHovered;
    const activeLink = links.find(link => link.label === activeLabel);
    let url = activeLink ? activeLink.embedUrl : links.find(link => link.label === 'YouTube')?.embedUrl;

    if (activeLabel === 'Unsplash') {
      return (
        <Image
          src={url || ''}
          alt="Unsplash placeholder"
          fill
          style={{ objectFit: 'cover' }}
        />
      );
    }
    
    // Fallback for links that might block embedding
    if (activeLabel === 'Instagram') {
      return (
        <iframe
            key={url}
            src={url}
            width="100%"
            height="100%"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            scrolling="no"
            allowtransparency="true"
            className="w-full h-full"
        ></iframe>
        );
    }

    return (
      <iframe
        key={url}
        src={url}
        width="100%"
        height="100%"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        scrolling="no"
        allowtransparency="true"
        className="w-full h-full"
      ></iframe>
    );
  };

  const handleMouseEnter = (link: ImageLinkItem) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveIframe(link.label);
    setLastHovered(link.label);
    if (link.gradient) {
      setGradient(link.gradient);
    }
  };

  const handleMouseLeave = () => {
    setActiveIframe(null);
    timeoutRef.current = setTimeout(() => {
        // Only fade out if the mouse hasn't entered another button
        if (!activeIframe) {
            setGradient(null);
        }
    }, 1500); 
  };


  return (
    <div className="md:grid md:grid-cols-2 md:items-start md:gap-10 w-full max-w-7xl h-full p-4">
      {/* Left Section: Image */}
       <div className="relative hidden md:flex flex-col w-full h-full max-h-[90vh] rounded-2xl overflow-hidden neobrutalist-card p-4 space-y-4">
          <div className="flex-grow w-full rounded-2xl overflow-hidden h-full">
            <IframeContent />
          </div>
          {(activeIframe === 'YouTube' || (lastHovered === 'YouTube' && !activeIframe)) && (
            <div className="flex items-center justify-between p-2 flex-shrink-0">
                <p className="font-bold text-lg">My latest work</p>
                <Button asChild className="bg-red-600 hover:bg-red-700 text-white rounded-lg" size="lg">
                  <Link href="https://www.youtube.com/@devpratyush?sub_confirmation=1" target="_blank">
                    Subscribe
                  </Link>
                </Button>
            </div>
          )}
        </div>
      
      {/* Right Section: Main Profile Card */}
      <div className="w-full p-8 flex flex-col h-full overflow-y-auto">
        <div className="space-y-6 flex-grow pr-4">
          {/* Profile Section */}
          <div className="neobrutalist-card bio-card p-6">
              <div className="flex flex-col md:flex-row items-center text-center md:text-left space-y-4 md:space-y-0 md:space-x-6">
                <div className="relative h-24 w-24 md:h-20 md:w-20 flex-shrink-0">
                    <Image
                    src={profileImageUrl}
                    alt={`Profile picture of ${profileName}`}
                    fill
                    style={{objectFit: 'cover'}}
                    priority
                    className="rounded-full drop-shadow-lg"
                    data-ai-hint="profile picture person man"
                    />
                </div>
                <div className="flex flex-col">
                  <h1 className="text-2xl font-bold text-foreground">{profileName}</h1>
                  <p className="text-md text-white">{profileBio}</p>
                </div>
              </div>
              <div className="flex justify-center md:justify-start space-x-4 pt-4 mt-4 md:mt-0 md:pt-0 md:ml-[calc(5rem+1.5rem)] border-t md:border-t-0 border-border/20">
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

          {/* Links Section */}
          <div className="space-y-4 pt-2">
            {links.map((link, index) => (
              <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(link)}
                  onMouseLeave={handleMouseLeave}
                >
                  <ImageLinkButton
                    {...link}
                    isActive={activeIframe === link.label}
                  />
                  {(activeIframe === link.label || (lastHovered === link.label && !activeIframe)) && (
                    <div className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-card" style={{color: 'hsl(var(--card))'}}/>
                  )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

    