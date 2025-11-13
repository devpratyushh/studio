
import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ExternalLink } from 'lucide-react'; // Keep external link icon for clarity

export interface ImageLinkItem {
  href: string;
  label: string;
  description: string;
  icon?: React.ReactNode;
  isFeatured?: boolean;
  colorClass?: string;
}

export function ImageLinkButton({
  href,
  label,
  description,
  icon,
  isFeatured,
  colorClass
}: ImageLinkItem) {
  const isUnsplash = label === 'Unsplash';
  const descriptionColor = isUnsplash ? 'text-gray-500' : 'text-gray-200';
  const labelColor = isUnsplash ? 'text-black' : 'text-white';
  
  return (
    <Link
      href={href}
      target="_blank" // Open in new tab/window
      rel="noopener noreferrer"
      className={cn(
        "neobrutalist-button relative text-left",
        colorClass
      )}
    >
      {/* Icon */}
      {icon && <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                {icon}
              </div>}

      {/* Text Content */}
      <div className={cn("flex-grow", isUnsplash && "neobrutalist-icon-unsplash")}>
        <p className={cn("font-semibold text-sm", labelColor)}>{label}</p>
        <p className={cn("text-xs", descriptionColor)}>{description}</p>
      </div>

       {/* Featured Badge */}
      {isFeatured && (
        <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-border">
          Featured
        </span>
      )}
    </Link>
  );
}
