import { cache } from 'react';
import { HeroSection } from '@/components/sections/hero-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { CertificatesSection } from '@/components/sections/certificates-section';
import { ExperienceSection } from '@/components/sections/experience-section';
import { ContactSection } from '@/components/sections/contact-section';
import { Navbar } from '@/components/layout/navbar';
import { GridBackground } from '@/components/ui/grid-background';
import { UnderMaintenance } from '@/components/ui/under-maintenance';
import { ProfileService } from '@/services/profile';
import { ProjectService } from '@/services/project';
import { SkillCategoryService } from '@/services/skill';
import { ExperienceService } from '@/services/experience';
import { CertificateService } from '@/services/certificate';
import { SocialLinkService } from '@/services/social-link';
import { SiteSettingService } from '@/services/settings';
import type { Metadata } from 'next';

export const revalidate = 3600;

const getHeaderMetadata = cache(async () => {
  const [settings, profile] = await Promise.all([
    SiteSettingService.get().catch(() => null),
    ProfileService.get().catch(() => null),
  ]);
  return { settings, profile };
});

const getPortfolioData = cache(async () => {
  const [
    headerData,
    dbProjects,
    dbSkillCats,
    dbExperiences,
    dbCertificates,
    dbSocialLinks,
  ] = await Promise.all([
    getHeaderMetadata(),
    ProjectService.getAll(true).catch(() => []),
    SkillCategoryService.getAll().catch(() => []),
    ExperienceService.getAll(true).catch(() => []),
    CertificateService.getAll(true).catch(() => []),
    SocialLinkService.getAll().catch(() => []),
  ]);

  return {
    profile: headerData.profile,
    settings: headerData.settings,
    projects: dbProjects || [],
    skillCategories: dbSkillCats || [],
    experiences: dbExperiences || [],
    certificates: dbCertificates || [],
    socialLinks: dbSocialLinks || [],
  };
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const { settings, profile } = await getHeaderMetadata();

    if (!profile && !settings?.siteTitle) {
      return {
        title: 'Portfolio | Under Maintenance',
        description: 'Sistem portofolio sedang dalam proses sinkronisasi dan pemeliharaan.',
      };
    }

    const title = settings?.siteTitle || (profile?.name ? `${profile?.name} | Portfolio` : 'Portfolio');
    const description = settings?.siteDescription || profile?.description || 'Portofolio Profesional';
    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: 'website',
        locale: 'id_ID',
        ...(profile?.profileImageUrl ? { images: [{ url: profile.profileImageUrl }] } : {}),
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
      },
    };
  } catch (e) {
    return {
      title: 'Portfolio | Under Maintenance',
      description: 'Sistem portofolio sedang dalam proses sinkronisasi dan pemeliharaan.',
    };
  }
}

export default async function Home() {
  let profile = null as any;
  let projects = [] as any[];
  let skillCategories = [] as any[];
  let experiences = [] as any[];
  let certificates = [] as any[];
  let socialLinks = [] as any[];
  let footerText = `© ${new Date().getFullYear()} Portfolio`;

  try {
    const data = await getPortfolioData();
    profile = data.profile;
    projects = data.projects;
    skillCategories = data.skillCategories;
    experiences = data.experiences;
    certificates = data.certificates;
    socialLinks = data.socialLinks;
    if (data.settings?.footerText) {
      footerText = data.settings.footerText;
    }
  } catch (error) {
    console.error('Error fetching portfolio data from backend:', error);
  }

  // Tampilkan Halaman Under Maintenance jika seluruh data dari backend CMS / API kosong
  const isAllDataEmpty =
    !profile &&
    projects.length === 0 &&
    skillCategories.length === 0 &&
    experiences.length === 0 &&
    certificates.length === 0;

  if (isAllDataEmpty) {
    return <UnderMaintenance />;
  }

  return (
    <div className="flex flex-col min-h-screen relative">
      <GridBackground />
      <div className="relative z-10 flex flex-col flex-1">
        <Navbar siteTitle="MyPortfolio" />
        <main className="flex-1">
          {profile && <HeroSection data={profile} />}
          <div className="space-y-12 md:space-y-24 px-4 md:px-8 py-12 md:py-24">
            {skillCategories.length > 0 && <SkillsSection data={skillCategories} />}
            {projects.length > 0 && <ProjectsSection data={projects} />}
            {certificates.length > 0 && <CertificatesSection data={certificates} />}
            {experiences.length > 0 && (
              <ExperienceSection data={experiences} />
            )}
            <ContactSection data={profile} socialLinks={socialLinks} />
          </div>
        </main>
        <footer className="px-4 py-6 text-center text-xs text-muted-foreground border-t border-border/10">
          {footerText}
        </footer>
      </div>
    </div>
  );
}
