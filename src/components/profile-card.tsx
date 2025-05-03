import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

interface ProfileCardProps {
  name: string;
  imageUrl: string;
}

export function ProfileCard({ name, imageUrl }: ProfileCardProps) {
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
        <p className="text-sm md:text-base text-muted-foreground mt-1">High School Student | Coder | Photographer</p>
      </CardContent>
    </Card>
  );
}
