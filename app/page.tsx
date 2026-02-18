import Image from "next/image";
import { client } from "@/lib/sanity";
import Link from "next/link";

interface Profile {
  name: string;
  role: string;
  bio: string;
  heroImage?: {
    asset: {
      url: string;
    };
  };
  github?: string;
  linkedin?: string;
  email?: string;
}

async function getProfile(): Promise<Profile | null> {
  try {
    const profile = await client.fetch(
      `*[_type == "profile"][0]{
        name,
        role,
        bio,
        heroImage{
          asset->{
            url
          }
        },
        github,
        linkedin,
        email
      }`
    );
    return profile;
  } catch (error) {
    console.error("Error fetching profile:", error);
    return null;
  }
}

export default async function Home() {
  const profile = await getProfile();

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Artistic background with organic shapes - extends to edges */}
        <div className="absolute inset-0 -z-10">
          {/* Base gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f1e] via-[#243832] to-[#2d3f38]"></div>

          {/* Organic flowing shapes - reduced opacity */}
          <div className="absolute inset-0 opacity-15">
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-radial from-[#8ed4b5] to-transparent rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-[#a8e0c8] to-transparent rounded-full blur-3xl animate-float-delayed"></div>
            <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-gradient-radial from-[#8ed4b5] to-transparent rounded-full blur-3xl animate-float-slow"></div>
          </div>

          {/* Subtle texture overlay */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(142,212,181,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Hero Image */}
            <div className="order-2 md:order-1 flex justify-center">
              <div className="relative w-80 h-80 rounded-2xl overflow-hidden group">
                {/* Artistic gradient border */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#7fc8a9] via-[#9fd4bc] to-[#7fc8a9] rounded-2xl p-[3px] animate-pulse-slow">
                  <div className="w-full h-full bg-[#1a1f1e] rounded-2xl overflow-hidden">
                    {profile?.heroImage?.asset?.url ? (
                      <Image
                        src={profile.heroImage.asset.url}
                        alt={profile.name || "Profile"}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        priority
                      />
                    ) : (
                      <div className="w-full h-full bg-[#2d3f38] flex items-center justify-center">
                        <span className="text-6xl text-[#7fc8a9]">👨‍💻</span>
                      </div>
                    )}
                  </div>
                </div>
                {/* Artistic glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#7fc8a9]/0 via-[#7fc8a9]/10 to-[#9fd4bc]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>

            {/* Hero Text */}
            <div className="order-1 md:order-2 text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-bold mb-4 text-[#7fc8a9] font-[family-name:var(--font-orbitron)] tracking-wider">
                {profile?.name || "MARDINI"}
              </h1>
              <p className="text-2xl md:text-3xl mb-6 text-[#9fd4bc] font-[family-name:var(--font-rajdhani)] font-medium">
                {profile?.role || "SOFTWARE DEVELOPER & ARTIST"}
              </p>
              <p className="text-lg mb-8 text-[#d4e7d4] leading-relaxed font-[family-name:var(--font-rajdhani)]">
                {profile?.bio || "Welcome to my creative portfolio. I build software and create art."}
              </p>

              <div className="flex gap-4 justify-center md:justify-start">
                <Link
                  href="/blog"
                  className="px-6 py-3 bg-[#7fc8a9] text-[#1a1f1e] font-bold rounded hover:bg-[#9fd4bc] transition-all hover:shadow-[0_0_20px_rgba(127,200,169,0.5)] font-[family-name:var(--font-orbitron)]"
                >
                  READ BLOG
                </Link>
                <Link
                  href="/tech"
                  className="px-6 py-3 border-2 border-[#7fc8a9] text-[#7fc8a9] font-bold rounded hover:bg-[#7fc8a9] hover:text-[#1a1f1e] transition-all font-[family-name:var(--font-orbitron)]"
                >
                  VIEW SKILLS
                </Link>
              </div>

              {/* Social Links */}
              {(profile?.github || profile?.linkedin || profile?.email) && (
                <div className="flex gap-4 mt-6 justify-center md:justify-start">
                  {profile.github && (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#7fc8a9] hover:text-[#9fd4bc] transition-colors"
                      aria-label="GitHub"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  )}
                  {profile.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#7fc8a9] hover:text-[#9fd4bc] transition-colors"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  )}
                  {profile.email && (
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-[#7fc8a9] hover:text-[#9fd4bc] transition-colors"
                      aria-label="Email"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
