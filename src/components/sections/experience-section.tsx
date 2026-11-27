import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

export interface ExperienceItem {
  id: string;
  company: string;
  category: string;
  role: string;
  period: string;
  description: string;
  logoUrl: string;
  logoHint?: string | null;
}

export function ExperienceSection({
  data = [],
}: {
  data?: ExperienceItem[];
}) {
  const experiences = data || [];
  if (experiences.length === 0) {
    return null;
  }

  return (
    <section id="experience" className="scroll-mt-16">
      <div className="max-w-5xl mx-auto space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center flex items-center justify-center gap-3 leading-tight text-balance">
          <Briefcase className="w-8 h-8 text-primary" />
          Pengalaman Profesional
        </h2>
        {/* Experience Timeline */}
        <div className="relative pl-6 after:absolute after:inset-y-0 after:left-6 after:w-px after:bg-border">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative mb-8 pl-8">
              <div className="absolute -left-2 -top-1.5 flex h-12 w-12 items-center justify-center rounded-full bg-card ring-8 ring-background">
                <div className="relative h-8 w-8">
                  <Image
                    src={exp.logoUrl}
                    alt={`${exp.company} logo`}
                    fill
                    sizes="32px"
                    className="object-contain rounded-full"
                    data-ai-hint={exp.logoHint ?? undefined}
                    loading="lazy"
                  />
                </div>
              </div>

              <Card className="transition-all duration-300 hover:shadow-xl hover:shadow-primary/20">
                <CardHeader>
                  <CardTitle>{exp.role}</CardTitle>
                  <CardDescription className="flex justify-between items-baseline">
                    <span>{exp.company} · {exp.category}</span>
                    <span className="text-xs font-mono">{exp.period}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{exp.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
