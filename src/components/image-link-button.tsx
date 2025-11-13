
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
  hoverClass?: string;
}

export function ImageLinkButton({
  href,
  label,
  description,
  icon,
  isFeatured,
  hoverClass
}: ImageLinkItem) {
  return (
    <Link
      href={href}
      target="_blank" // Open in new tab/window
      rel="noopener noreferrer"
      className={cn(
        "neobrutalist-button relative text-left",
        hoverClass
      )}
    >
      {/* Icon */}
      {icon && <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                {icon}
              </div>}

      {/* Text Content */}
      <div className="flex-grow">
        <p className="font-semibold text-sm text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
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
