
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ImageLinkButton, type ImageLinkItem } from '@/components/image-link-button';
import { Youtube, Camera, Instagram as InstagramIcon, Wallpaper, Globe, Linkedin, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

// Inline SVG for Unsplash-like icon
const UnsplashIcon = () => (
    <svg
      className="h-6 w-6 text-white neobrutalist-icon"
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
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.25 2.25c-5.52 0-10 3.91-10 8.74 0 5.52 4.48 7.01 10 7.01 5.52 0 10-1.49 10-7.01 0-4.83-4.48-8.74-10-8.74zm0 14.5c-4.41 0-8-2.69-8-6s3.59-6 8-6 8 2.69 8 6-3.59 6-8 6z" />
    <path d="M16.25 8.25c-.41 0-.75.34-.75.75s.34.75.75.75.75-.34.75-.75-.34-.75-.75-.75z" />
    <path d="M8.25 8.25c-.41 0-.75.34-.75.75s.34.75.75.75.75-.34.75-.75-.34-.75-.75-.75z" />
    <path d="M12.25 12.25c-1.66 0-3 1.34-3 3h6c0-1.66-1.34-3-3-3z" />
  </svg>
);


export default function Home() {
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
      colorClass: 'bg-linkedin',
    },
    {
      href: 'https://www.snapchat.com/add/pratyushmishra',
      label: 'Snapchat',
      icon: <SnapchatIcon />,
      colorClass: 'bg-snapchat',
    },
    {
      href: 'mailto:dev.pratyush@gmail.com',
      label: 'Mail',
      icon: <Mail className="h-full w-full" />,
      colorClass: 'bg-gray-500',
    }
  ]

  return (
    <div className="neobrutalist-card w-full max-w-md p-8 md:p-10 space-y-6">

      {/* Profile Section */}
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="relative h-28 w-28 md:h-32 md:w-32 mb-2 rounded-full overflow-hidden border-4 border-border shadow-lg">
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
        <div className="flex space-x-3 pt-2">
          {socialLinks.map((link) => (
             <Link
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform hover:scale-110",
                link.colorClass
              )}
            >
              <div className="w-5 h-5">{link.icon}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Links Section */}
      <div className="space-y-4 pt-2">
        {links.map((link, index) => (
          <ImageLinkButton
            key={index}
            href={link.href}
            label={link.label}
            description={link.description}
            icon={link.icon}
            isFeatured={link.isFeatured}
            colorClass={link.colorClass}
          />
        ))}
      </div>
    </div>
  );
}
