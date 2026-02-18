import Image from "next/image";
import { client } from "@/lib/sanity";

interface CreativeProject {
  _id: string;
  title: string;
  slug?: {
    current: string;
  };
  description?: string;
  category: string;
  images?: Array<{
    asset: {
      url: string;
    };
  }>;
  link?: string;
  createdAt?: string;
}

async function getCreativeProjects(): Promise<CreativeProject[]> {
  try {
    const projects = await client.fetch(
      `*[_type == "creativeProject"] | order(createdAt desc) {
        _id,
        title,
        slug,
        description,
        category,
        images[]{
          asset->{
            url
          }
        },
        link,
        createdAt
      }`
    );
    return projects || [];
  } catch (error) {
    console.error("Error fetching creative projects:", error);
    return [];
  }
}

export default async function CreativePage() {
  const projects = await getCreativeProjects();

  return (
    <div className="pt-24 pb-16 min-h-screen relative">
      {/* Artistic accent - reduced opacity */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-gradient-radial from-[#8ed4b5]/8 to-transparent rounded-full blur-3xl pointer-events-none animate-float-slow"></div>
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-gradient-radial from-[#a8e0c8]/5 to-transparent rounded-full blur-3xl pointer-events-none animate-float"></div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[#7fc8a9] font-[family-name:var(--font-orbitron)] tracking-wider">
          CREATIVE
        </h1>
        <p className="text-xl text-[#d4e7d4] mb-12 font-[family-name:var(--font-rajdhani)]">
          My hobbies, art, and creative projects.
        </p>

        {projects.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-[#243832]/50 border-2 border-[#8ed4b5]/30 rounded-lg p-12 backdrop-blur-sm">
              <p className="text-2xl text-[#e8f5e8] font-[family-name:var(--font-rajdhani)] mb-2 font-medium">
                No creative projects yet. Check back soon!
              </p>
              <p className="text-[#a8e0c8] font-[family-name:var(--font-rajdhani)]">
                🎨 Projects will be added here as they're completed
              </p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div
                key={project._id}
                className="bg-[#243832] border border-[#7fc8a9]/20 rounded-lg overflow-hidden hover:border-[#7fc8a9] transition-all hover:shadow-[0_0_20px_rgba(127,200,169,0.3)]"
              >
                {project.images && project.images.length > 0 ? (
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={project.images[0].asset.url}
                      alt={project.title}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="h-64 bg-[#2d3f38] flex items-center justify-center">
                    <span className="text-6xl">🎨</span>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h2 className="text-2xl font-bold text-[#7fc8a9] font-[family-name:var(--font-orbitron)]">
                      {project.title}
                    </h2>
                    {project.category && (
                      <span className="text-xs px-2 py-1 bg-[#7fc8a9]/10 text-[#7fc8a9] rounded border border-[#7fc8a9]/30 uppercase font-[family-name:var(--font-rajdhani)] whitespace-nowrap ml-2">
                        {project.category.replace("-", " ")}
                      </span>
                    )}
                  </div>

                  {project.createdAt && (
                    <p className="text-sm text-[#d4e7d4]/60 mb-3 font-[family-name:var(--font-rajdhani)]">
                      {new Date(project.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                      })}
                    </p>
                  )}

                  {project.description && (
                    <p className="text-[#d4e7d4] mb-4 font-[family-name:var(--font-rajdhani)]">
                      {project.description}
                    </p>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#7fc8a9] hover:text-[#9fd4bc] transition-colors font-[family-name:var(--font-rajdhani)] font-medium"
                    >
                      View Project
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

