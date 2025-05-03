import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LinkButton } from './link-button';

interface LinkItem {
  href: string;
  label: string;
  icon?: React.ReactNode;
  openInAppScheme?: string;
}

interface LinkCategoryProps {
  title: string;
  icon: React.ReactNode;
  links: LinkItem[];
  hoverColor?: string; // Color for this category's hover effect
  onLinkHover: (color: string | null) => void;
}

export function LinkCategory({ title, icon, links, hoverColor, onLinkHover }: LinkCategoryProps) {
  return (
    <Card className="glassy w-full glassy-hover-target">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-4 px-4 md:px-6">
        <CardTitle className="text-lg md:text-xl font-semibold flex items-center">
          {icon && <span className="mr-2">{icon}</span>}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 md:p-6 pt-0">
        <div className="space-y-3">
          {links.map((link, index) => (
            <LinkButton
              key={index}
              href={link.href}
              label={link.label}
              icon={link.icon}
              openInAppScheme={link.openInAppScheme}
              onHover={onLinkHover}
              hoverColor={hoverColor}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
