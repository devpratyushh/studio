'use client'; // Required for useState and useEffect

import React, { useState, useEffect } from 'react';
import { ProfileCard } from '@/components/profile-card';
import { LinkCategory } from '@/components/link-category';
import { YouTubeEmbed } from '@/components/youtube-embed';
import { Code, Camera, Users, Github, Linkedin, Twitter, Instagram, Mail } from 'lucide-react'; // Import necessary icons

// Define hover colors
const codingHoverColor = 'rgba(0, 128, 128, 0.3)'; // Teal subtle
const photographyHoverColor = 'rgba(128, 0, 128, 0.3)'; // Purple subtle
const socialHoverColor = 'rgba(0, 0, 255, 0.3)'; // Blue subtle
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


  const codingLinks = [
    { href: 'https://github.com/PratyushSharma-dev', label: 'GitHub', icon: <Github />, openInAppScheme: 'github://user/PratyushSharma-dev' },
    // Add more coding links here
  ];

  const photographyLinks = [
     { href: 'https://instagram.com/prat.clicks_/', label: 'Photography Instagram', icon: <Instagram />, openInAppScheme: 'instagram://user?username=prat.clicks_' },
    // Add more photography links here
  ];

  const socialLinks = [
    { href: 'https://linkedin.com/in/pratyushsharmadev/', label: 'LinkedIn', icon: <Linkedin />, openInAppScheme: 'linkedin://profile/pratyushsharmadev' },
    { href: 'https://twitter.com/Pratush17724996', label: 'Twitter / X', icon: <Twitter />, openInAppScheme: 'twitter://user?screen_name=Pratush17724996' },
    { href: 'https://instagram.com/pratyush._.sharma._/', label: 'Personal Instagram', icon: <Instagram />, openInAppScheme: 'instagram://user?username=pratyush._.sharma._' },
    { href: 'mailto:pratyushsharma.dev@gmail.com', label: 'Email', icon: <Mail /> },
  ];

  return (
    <div className="min-h-screen w-full pt-10 pb-20 flex flex-col items-center" style={isClient ? backgroundStyle : { background: 'hsl(var(--background))' }}>
       <div className="w-full max-w-3xl px-4 space-y-6 md:space-y-8">
        <ProfileCard name="Pratyush Sharma" imageUrl="https://picsum.photos/seed/pratyush/300/300" />

        {/* YouTube Embed - Highlighted */}
        <YouTubeEmbed
            channelId="UCiFCEgXA9Jlm_VPSU6f2Ytw" // Replace with actual channel ID for uploads playlist
            title="My YouTube Channel"
            hoverColor={youtubeHoverColor}
            onHover={handleHover}
         />

        {/* Link Categories */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 md:gap-8">
           <LinkCategory
            title="Coding Projects"
            icon={<Code className="text-teal-400" />}
            links={codingLinks}
            hoverColor={codingHoverColor}
            onLinkHover={handleHover}
          />
          <LinkCategory
            title="Photography"
            icon={<Camera className="text-purple-400" />}
            links={photographyLinks}
            hoverColor={photographyHoverColor}
            onLinkHover={handleHover}
          />
          <LinkCategory
            title="Social Profiles"
            icon={<Users className="text-blue-400" />}
            links={socialLinks}
            hoverColor={socialHoverColor}
            onLinkHover={handleHover}
          />
        </div>
      </div>
    </div>
  );
}
