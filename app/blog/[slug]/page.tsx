import Image from "next/image";
import { client } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import Link from "next/link";

interface BlogPost {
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
  body: any;
  tags?: string[];
}

async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const post = await client.fetch(
      `*[_type == "blogPost" && slug.current == $slug][0]{
        title,
        slug,
        excerpt,
        coverImage{
          asset->{
            url
          }
        },
        publishedAt,
        body,
        tags
      }`,
      { slug }
    );
    return post;
  } catch (error) {
    console.error("Error fetching blog post:", error);
    return null;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return (
      <div className="pt-24 pb-16 min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl font-bold text-[#7fc8a9] mb-4 font-[family-name:var(--font-orbitron)]">
            POST NOT FOUND
          </h1>
          <Link
            href="/blog"
            className="text-[#7fc8a9] hover:text-[#9fd4bc] underline font-[family-name:var(--font-rajdhani)]"
          >
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <article className="container mx-auto px-4 max-w-4xl">
        <Link
          href="/blog"
          className="inline-block mb-8 text-[#7fc8a9] hover:text-[#9fd4bc] transition-colors font-[family-name:var(--font-rajdhani)]"
        >
          ← Back to Blog
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#7fc8a9] font-[family-name:var(--font-orbitron)] tracking-wider">
          {post.title}
        </h1>

        {post.publishedAt && (
          <p className="text-lg text-[#d4e7d4]/60 mb-6 font-[family-name:var(--font-rajdhani)]">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        )}

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="text-sm px-3 py-1 bg-[#7fc8a9]/10 text-[#7fc8a9] rounded border border-[#7fc8a9]/30 font-[family-name:var(--font-rajdhani)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {post.coverImage?.asset?.url && (
          <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden border-2 border-[#7fc8a9]/20">
            <Image
              src={post.coverImage.asset.url}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="prose prose-invert prose-green max-w-none">
          <div className="text-[#d4e7d4] text-lg leading-relaxed font-[family-name:var(--font-rajdhani)]">
            <PortableText value={post.body} />
          </div>
        </div>
      </article>
    </div>
  );
}

