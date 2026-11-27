import Image from 'next/image';
import { HeroTyping } from './hero-typing';

interface HeroData {
  name?: string;
  title?: string;
  description?: string;
  profileImageUrl?: string;
  imageHint?: string | null;
}

export function HeroSection({ data }: { data?: HeroData }) {
  const name = data?.name || 'Portfolio';
  const title = data?.title || 'Developer';
  const description = data?.description || '';
  const profileImageUrl = data?.profileImageUrl || '/favicon.jpeg';
  const imageHint = data?.imageHint || null;

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-24"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary/50 shadow-lg flex-shrink-0">
            <Image
              src={profileImageUrl}
              alt={`Foto profil ${name}`}
              fill
              sizes="(max-width: 768px) 192px, 256px"
              style={{ objectFit: 'cover' }}
              data-ai-hint={imageHint ?? undefined}
              priority
            />
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              {name}
            </h1>
            {/* Typing animation isolated to a small client component */}
            <HeroTyping title={title} />
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
