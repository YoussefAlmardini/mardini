import Link from "next/link";
import Image from "next/image";
import { client } from "@/lib/sanity";

interface BlogPost {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  excerpt?: string;
  coverImage?: {
    asset: {
      url: string;
    };
  };
  publishedAt: string;
  tags?: string[];
}

async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const posts = await client.fetch(
      `*[_type == "blogPost"] | order(publishedAt desc) {
        _id,
        title,
        slug,
        excerpt,
        coverImage{
          asset->{
            url
          }
        },
        publishedAt,
        tags
      }`
    );
    return posts || [];
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="pt-24 pb-16 min-h-screen relative">
      {/* Artistic accent element - reduced opacity */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-radial from-[#8ed4b5]/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-[#8ed4b5] font-[family-name:var(--font-orbitron)] tracking-wider">
          BLOG
        </h1>
        <p className="text-xl text-[#e8f5e8] mb-12 font-[family-name:var(--font-rajdhani)]">
          Thoughts, stories, and insights from my journey.
        </p>

        {posts.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-[#243832]/50 border-2 border-[#8ed4b5]/30 rounded-lg p-12 backdrop-blur-sm">
              <p className="text-2xl text-[#e8f5e8] font-[family-name:var(--font-rajdhani)] mb-2 font-medium">
                No blog posts yet. Check back soon!
              </p>
              <p className="text-[#a8e0c8] font-[family-name:var(--font-rajdhani)]">
                📝 Articles will be published here soon
              </p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post._id}
                href={`/blog/${post.slug.current}`}
                className="group block bg-[#243832] border border-[#8ed4b5]/20 rounded-lg overflow-hidden hover:border-[#8ed4b5] transition-all hover:shadow-[0_0_20px_rgba(142,212,181,0.3)]"
              >
                {post.coverImage?.asset?.url ? (
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.coverImage.asset.url}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-[#2d3f38] flex items-center justify-center">
                    <span className="text-6xl">📝</span>
                  </div>
                )}

                <div className="p-6">
                  <h2 className="text-2xl font-bold text-[#8ed4b5] mb-2 group-hover:text-[#a8e0c8] transition-colors font-[family-name:var(--font-orbitron)]">
                    {post.title}
                  </h2>

                  {post.publishedAt && (
                    <p className="text-sm text-[#e8f5e8]/60 mb-3 font-[family-name:var(--font-rajdhani)]">
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  )}

                  {post.excerpt && (
                    <p className="text-[#e8f5e8] mb-4 line-clamp-3 font-[family-name:var(--font-rajdhani)]">
                      {post.excerpt}
                    </p>
                  )}

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs px-2 py-1 bg-[#8ed4b5]/10 text-[#8ed4b5] rounded border border-[#8ed4b5]/30 font-[family-name:var(--font-rajdhani)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

