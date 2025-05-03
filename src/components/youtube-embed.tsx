'use client'; // Needs client-side rendering for iframe

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface YouTubeEmbedProps {
  channelId: string;
  title: string;
  hoverColor?: string;
  onHover: (color: string | null) => void;
}

export function YouTubeEmbed({ channelId, title, hoverColor, onHover }: YouTubeEmbedProps) {
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Construct the embed URL on the client-side to avoid hydration issues
  useEffect(() => {
    // Using playlist embed as direct channel embed isn't straightforward with public APIs anymore.
    // This uses the "uploads" playlist which is automatically generated.
    const embedUrl = `https://www.youtube.com/embed?listType=user_uploads&list=${channelId}`;
    setIframeSrc(embedUrl);
  }, [channelId]);

  const handleMouseEnter = () => {
    if (hoverColor) {
      onHover(hoverColor);
    }
  };

  const handleMouseLeave = () => {
      onHover(null); // Reset color
  };

  return (
    <Card className="glassy w-full glassy-hover-target" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-4 px-4 md:px-6">
        <CardTitle className="text-lg md:text-xl font-semibold flex items-center">
          <Youtube className="mr-2 text-red-500" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 md:p-6 pt-0">
        {isLoading && <Skeleton className="w-full aspect-video rounded-md" />}
        {iframeSrc && (
          <div className={`w-full aspect-video overflow-hidden rounded-md border border-white/10 ${isLoading ? 'hidden' : 'block'}`}>
            <iframe
              width="100%"
              height="100%"
              src={iframeSrc}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              onLoad={() => setIsLoading(false)}
            ></iframe>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
