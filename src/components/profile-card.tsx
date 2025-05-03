import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { SocialLinks, type SocialLink } from './social-links'; // Import SocialLinks

interface ProfileCardProps {
  name: string;
  imageUrl: string;
  socialLinks: SocialLink[]; // Add socialLinks prop
}

export function ProfileCard({ name, imageUrl, socialLinks }: ProfileCardProps) {
  return (
    <Card className="glassy overflow-hidden w-full max-w-md mx-auto">
      <CardContent className="flex flex-col items-center p-6 text-center">
        <div className="relative h-24 w-24 md:h-32 md:w-32 mb-4 rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
          <Image
            src={imageUrl}
            alt={`Profile picture of ${name}`}
            layout="fill"
            objectFit="cover"
            priority // Load image faster as it's above the fold
            data-ai-hint="profile picture person"
          />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">{name}</h1>
        {/* Add SocialLinks component here, right after the name */}
        <SocialLinks links={socialLinks} />
        <p className="text-sm md:text-base text-muted-foreground mt-2 mb-4">High School Student | Coder | Photographer</p>
      </CardContent>
    </Card>
  );
}
