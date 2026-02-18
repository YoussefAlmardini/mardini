import Image from "next/image";
import { client } from "@/lib/sanity";

interface TechSkill {
  _id: string;
  name: string;
  category: string;
  level: string;
  icon?: {
    asset: {
      url: string;
    };
  };
  description?: string;
}

async function getTechSkills(): Promise<TechSkill[]> {
  try {
    const skills = await client.fetch(
      `*[_type == "techSkill"] | order(order asc, name asc) {
        _id,
        name,
        category,
        level,
        icon{
          asset->{
            url
          }
        },
        description
      }`
    );
    return skills || [];
  } catch (error) {
    console.error("Error fetching tech skills:", error);
    return [];
  }
}

const categoryOrder = ["frontend", "backend", "languages", "database", "devops", "tools"];

export default async function TechPage() {
  const skills = await getTechSkills();

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || "other";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, TechSkill[]>);

  // Sort categories
  const sortedCategories = Object.keys(groupedSkills).sort((a, b) => {
    const indexA = categoryOrder.indexOf(a);
    const indexB = categoryOrder.indexOf(b);
    if (indexA === -1 && indexB === -1) return a.localeCompare(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case "expert":
        return "text-[#8ed4b5] border-[#8ed4b5]";
      case "advanced":
        return "text-[#a8e0c8] border-[#a8e0c8]";
      case "intermediate":
        return "text-[#c2ead9] border-[#c2ead9]";
      case "beginner":
        return "text-[#d8f2e8] border-[#d8f2e8]";
      default:
        return "text-[#e8f5e8] border-[#e8f5e8]";
    }
  };

  return (
    <div className="pt-24 pb-16 min-h-screen relative">
      {/* Artistic accent elements - reduced opacity */}
      <div className="absolute top-20 left-0 w-[300px] h-[300px] bg-gradient-radial from-[#a8e0c8]/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-0 w-[350px] h-[350px] bg-gradient-radial from-[#8ed4b5]/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[#7fc8a9] font-[family-name:var(--font-orbitron)] tracking-wider">
          TECH STACK
        </h1>
        <p className="text-xl text-[#d4e7d4] mb-12 font-[family-name:var(--font-rajdhani)]">
          Technologies and frameworks I work with.
        </p>

        {skills.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-[#243832]/50 border-2 border-[#8ed4b5]/30 rounded-lg p-12 backdrop-blur-sm">
              <p className="text-2xl text-[#e8f5e8] font-[family-name:var(--font-rajdhani)] mb-2 font-medium">
                No tech skills added yet. Check back soon!
              </p>
              <p className="text-[#a8e0c8] font-[family-name:var(--font-rajdhani)]">
                💻 Skills will be added here as I learn and grow
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {sortedCategories.map((category) => (
              <section key={category}>
                <h2 className="text-3xl font-bold text-[#7fc8a9] mb-6 uppercase font-[family-name:var(--font-orbitron)] tracking-wider">
                  {category}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {groupedSkills[category].map((skill) => (
                    <div
                      key={skill._id}
                      className="group bg-gradient-to-br from-[#243832]/80 to-[#2d3f38]/60 border-2 border-[#8ed4b5]/20 rounded-xl p-6 hover:border-[#8ed4b5] transition-all duration-300 hover:shadow-[0_0_30px_rgba(142,212,181,0.2)] backdrop-blur-sm"
                    >
                      <div className="flex flex-col items-center text-center gap-4">
                        {/* Icon - much bigger */}
                        {skill.icon?.asset?.url ? (
                          <div className="relative w-20 h-20 flex-shrink-0 p-3 bg-[#1a1f1e]/50 rounded-xl border border-[#8ed4b5]/30 group-hover:border-[#8ed4b5] transition-all group-hover:scale-110 duration-300">
                            <Image
                              src={skill.icon.asset.url}
                              alt={skill.name}
                              fill
                              className="object-contain p-1"
                            />
                          </div>
                        ) : (
                          <div className="w-20 h-20 flex-shrink-0 bg-[#1a1f1e]/50 rounded-xl border border-[#8ed4b5]/30 flex items-center justify-center text-4xl group-hover:scale-110 transition-all duration-300">
                            💻
                          </div>
                        )}

                        {/* Content */}
                        <div className="flex-1 w-full">
                          <h3 className="text-xl font-bold text-[#e8f5e8] mb-2 font-[family-name:var(--font-orbitron)] group-hover:text-[#a8e0c8] transition-colors">
                            {skill.name}
                          </h3>

                          <span
                            className={`inline-block text-xs px-3 py-1.5 border-2 rounded-full uppercase font-[family-name:var(--font-rajdhani)] font-bold tracking-wider ${getLevelColor(
                              skill.level
                            )}`}
                          >
                            {skill.level}
                          </span>

                          {skill.description && (
                            <p className="text-[#e8f5e8]/80 text-sm mt-4 font-[family-name:var(--font-rajdhani)] leading-relaxed">
                              {skill.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

