import { MetadataRoute } from 'next';
import { ProjectService } from '@/services/project';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://nabilalfaatir.vercel.app';

  let projectRoutes: MetadataRoute.Sitemap = [];
  try {
    const projects = await ProjectService.getAll(true);
    projectRoutes = (projects || []).map((project: any) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: project.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));
  } catch {
    // ignore
  }

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...projectRoutes,
  ];
}
