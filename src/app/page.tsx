
'use client';

import React from 'react';
import Image from 'next/image';
import { ImageLinkButton, type ImageLinkItem } from '@/components/image-link-button';
import { Youtube, Camera, Instagram as InstagramIcon, Wallpaper, Globe } from 'lucide-react';

// Inline SVG for Unsplash-like icon
const UnsplashIcon = () => (
    <svg
      className="h-6 w-6 text-foreground neobrutalist-icon"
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
  const profileImageUrl = "https://yt3.googleusercontent.com/VrL77p5yr8nmLus0Ai8psrmBfHZF9_foesJ009nnIjmPsXcUT2gLIqmAzWcY6yvFk5sZPDzmZyI=s160-c-k-c0x00ffffff-no-rj";
  const profileName = "Pratyush";
  const profileBio = "Film maker";

  const links: ImageLinkItem[] = [
    {
      href: 'https://www.youtube.com/@devpratyush',
      label: 'YouTube',
      description: 'Coz Cinema',
      icon: <Youtube className="h-6 w-6 text-foreground neobrutalist-icon" />,
      isFeatured: true,
      hoverClass: 'hover-youtube'
    },
    {
      href: 'https://unsplash.com/@devpratyush',
      label: 'Unsplash',
      description: 'High-quality images.',
      icon: <UnsplashIcon />,
      hoverClass: 'hover-unsplash'
    },
    {
      href: 'https://www.instagram.com/dev.pratyushh/',
      label: 'Instagram',
      description: 'Dopamine inducers.',
      icon: <InstagramIcon className="h-6 w-6 text-foreground neobrutalist-icon" />,
      hoverClass: 'hover-instagram'
    },
    {
      href: 'https://www.playbook.com/s/mishra/wallpapers',
      label: 'Wallpapers',
      description: 'Sundar photu',
      icon: <Wallpaper className="h-6 w-6 text-foreground neobrutalist-icon" />,
      hoverClass: 'hover-wallpapers'
    },
    {
      href: 'https://devpratyush.in.net/',
      label: 'Personal Portfolio',
      description: 'Aao Kabhi haveli pe',
      icon: <Globe className="h-6 w-6 text-foreground neobrutalist-icon" />,
      hoverClass: 'hover-portfolio'
    },
  ];

  return (
    <div className="neobrutalist-card w-full max-w-md p-8 md:p-10 space-y-8">

      {/* Profile Section */}
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="relative h-28 w-28 md:h-32 md:w-32 mb-4 rounded-full overflow-hidden border-4 border-border shadow-lg">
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
            hoverClass={link.hoverClass}
          />
        ))}
      </div>
    </div>
  );
}
