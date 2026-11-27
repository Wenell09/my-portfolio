import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards';
import { Code } from 'lucide-react';

export function SkillsSection({ data = [] }: { data?: any[] }) {
  const allSkills = (data || []).flatMap((category) => category?.skills || []);
  if (!allSkills || allSkills.length === 0) return null;

  const mid = Math.ceil(allSkills.length / 2);
  const firstRowSkills = allSkills.length >= 6 ? allSkills.slice(0, mid) : allSkills;
  const secondRowSkills = allSkills.length >= 6 ? allSkills.slice(mid) : [...allSkills].reverse();

  return (
    <section id="skills" className="scroll-mt-16 w-full">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 flex items-center justify-center gap-3 leading-tight text-balance">
          <Code className="w-8 h-8 text-primary" />
          Keahlian Teknis
        </h2>
      </div>
      <div className="relative flex flex-col items-center justify-center gap-4 overflow-hidden">
        <InfiniteMovingCards
          items={firstRowSkills}
          direction="right"
          speed="slow"
          pauseOnHover={false}
        />
        <InfiniteMovingCards
          items={secondRowSkills}
          direction="left"
          speed="slow"
          pauseOnHover={false}
        />
      </div>
    </section>
  );
}
