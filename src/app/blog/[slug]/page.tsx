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
import "@/styles/blog.scss";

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
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${post.title} | Infinitech`,
    description: post.description,
    path: `/blog/${post.slug}`,
    ogImage: post.image,
    ogImageAlt: post.title,
    noIndex: true,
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
      <div className="page-gutter blog-article-shell">
        <article className="blog-article">
          <p className="blog-article-kicker">{post.category}</p>
          <h1 className="blog-article-title">{post.title}</h1>
          <p className="blog-article-meta">
            <time dateTime={post.datePublished}>{post.datePublished}</time>
            {" · "}
            {SEO_CONFIG.founder.name}
          </p>
          <img
            src={post.image}
            alt={post.title}
            className="blog-article-image"
            width={1200}
            height={630}
          />
          <div className="blog-article-body">
            {post.sections.map((section) => (
              <section key={section.heading} className="blog-article-section">
                <h2 className="blog-article-heading">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
          <p className="blog-article-back">
            <Link href="/blog/" className="demo-btn inline-flex">
              Back to all articles
            </Link>
          </p>
        </article>
      </div>
    </main>
  );
}
