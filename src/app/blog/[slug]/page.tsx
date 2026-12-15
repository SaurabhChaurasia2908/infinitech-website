import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { BLOG_POSTS, getBlogPost } from "@/data/blogPosts";
import {
  SEO_CONFIG,
  absoluteAssetUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";

type ArticleParams = { slug: string };

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: ArticleParams }) {
  const post = getBlogPost(params.slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article | Infinitech",
      description: "Infinitech career guide.",
      path: "/blog",
    });
  }

  return buildPageMetadata({
    title: `${post.title} | Infinitech`,
    description: post.description,
    path: `/blog/${post.slug}`,
    ogImage: post.image,
    ogImageAlt: post.title,
  });
}

export default function BlogArticlePage({ params }: { params: ArticleParams }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const url = canonicalUrl(`/blog/${post.slug}`);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: absoluteAssetUrl(post.image),
    datePublished: post.datePublished,
    dateModified: SEO_CONFIG.lastUpdated,
    articleSection: post.category,
    mainEntityOfPage: url,
    url,
    author: {
      "@type": "Person",
      name: SEO_CONFIG.founder.name,
      url: canonicalUrl("/meet-jigar"),
    },
    publisher: {
      "@id": `${SEO_CONFIG.siteUrl}/#organization`,
    },
  };

  return (
    <main className="bg-white">
      <JsonLd data={articleSchema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <article className="page-gutter mx-auto max-w-3xl py-12">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#F2184F]">
          {post.category}
        </p>
        <h1 className="poppinsFont mt-3 text-3xl font-semibold leading-tight text-[#1C2430] sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-sm text-[#5E6772]">
          <time dateTime={post.datePublished}>{post.datePublished}</time>
          {" · "}
          {SEO_CONFIG.founder.name}
        </p>
        <img
          src={post.image}
          alt={post.title}
          className="mt-8 w-full rounded-2xl object-cover"
          width={1200}
          height={630}
        />
        <div className="mt-8 space-y-8 text-[#3A4350]">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="poppinsFont text-2xl font-semibold text-[#1C2430]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-7">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
        <p className="mt-10">
          <Link href="/blog/" className="demo-btn inline-flex">
            Back to all articles
          </Link>
        </p>
      </article>
    </main>
  );
}
