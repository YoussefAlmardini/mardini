import { client } from "@/lib/sanity";

interface Profile {
  name?: string;
  email?: string;
  github?: string;
  linkedin?: string;
  instagram?: string;
}

async function getProfile(): Promise<Profile | null> {
  try {
    const profile = await client.fetch(
      `*[_type == "profile"][0]{
        name,
        email,
        github,
        linkedin,
        instagram
      }`
    );
    return profile;
  } catch (error) {
    console.error("Error fetching profile:", error);
    return null;
  }
}

export default async function Footer() {
  const profile = await getProfile();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#243832] border-t border-[#8ed4b5]/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold text-[#7fc8a9] mb-4 font-[family-name:var(--font-orbitron)]">
              {profile?.name || "MARDINI"}
            </h3>
            <p className="text-[#d4e7d4] font-[family-name:var(--font-rajdhani)]">
              Software Developer & Creative Artist crafting digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-[#7fc8a9] mb-4 font-[family-name:var(--font-orbitron)]">
              QUICK LINKS
            </h3>
            <ul className="space-y-2 font-[family-name:var(--font-rajdhani)]">
              <li>
                <a href="/" className="text-[#d4e7d4] hover:text-[#7fc8a9] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/blog" className="text-[#d4e7d4] hover:text-[#7fc8a9] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="/tech" className="text-[#d4e7d4] hover:text-[#7fc8a9] transition-colors">
                  Tech Stack
                </a>
              </li>
              <li>
                <a href="/creative" className="text-[#d4e7d4] hover:text-[#7fc8a9] transition-colors">
                  Creative Work
                </a>
              </li>
              <li>
                <a href="/contact" className="text-[#d4e7d4] hover:text-[#7fc8a9] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-xl font-bold text-[#7fc8a9] mb-4 font-[family-name:var(--font-orbitron)]">
              CONNECT
            </h3>
            <div className="space-y-3">
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-[#d4e7d4] hover:text-[#7fc8a9] transition-colors font-[family-name:var(--font-rajdhani)]"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Email Me
                </a>
              )}

              {(profile?.github || profile?.linkedin || profile?.instagram) && (
                <div>
                  <p className="text-[#d4e7d4] mb-3 font-[family-name:var(--font-rajdhani)]">
                    Follow me on social media:
                  </p>
                  <div className="flex gap-4">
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
                    {profile.instagram && (
                      <a
                        href={profile.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#7fc8a9] hover:text-[#9fd4bc] transition-colors"
                        aria-label="Instagram"
                      >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#7fc8a9]/20 mt-8 pt-8 text-center">
          <p className="text-[#d4e7d4]/60 font-[family-name:var(--font-rajdhani)]">
            © {currentYear} {profile?.name || "Mardini"}. Built with Next.js, TypeScript & Sanity CMS.
          </p>
        </div>
      </div>
    </footer>
  );
}

