import { getFeaturedRepos, type FeaturedRepo } from "./../lib/github";

export interface Project {
  title: string;
  image?: string;
  url: string;
  repoUrl?: string;
  description?: string;
  language?: string | null;
  stars?: number;
  forks?: number;
  /** When set, the card links to the internal detail page /projects/[slug] */
  slug?: string;
}

/** Static showcase projects with local screenshots. */
export const showcaseProjects: Project[] = [
  {
    title: "NomadGOO",
    image: "/projects/nomadgoo/NomadGOO_banner_divertido.png",
    url: "/projects/nomadgo",
    slug: "nomadgo",
    description:
      "Aplicação completa para apoiar imigrantes a estabelecerem-se em Portugal, com roteiro de integração, alojamento, emprego, documentos e comunidade.",
  },
];

export async function getAllProjects(): Promise<{ showcase: Project[]; github: FeaturedRepo[] }> {
  const githubRepos = await getFeaturedRepos();
  return { showcase: showcaseProjects, github: githubRepos };
}
