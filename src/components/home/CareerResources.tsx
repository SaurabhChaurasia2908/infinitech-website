import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";

const ARTICLES = BLOG_POSTS.slice(0, 3).map((post) => ({
  title: post.title,
  body: post.description,
  image: post.image,
  href: `/blog/${post.slug}/`,
}));

export default function CareerResources() {
  return (
    <section id="blogs" className="resources-section page-gutter">
      <div className="resources-heading">
        <h2 className="resources-title">
          Career Resources And <span className="hire-title-accent">IT Guides</span>
        </h2>
        <p className="resources-subtitle">Perfect for anyone looking to build a career in IT</p>
      </div>

      <div className="resources-grid">
        {ARTICLES.map((article) => (
          <article key={article.title} className="resources-card">
            <img
              src={article.image}
              alt={article.title}
              className="resources-card-image"
              loading="lazy"
              decoding="async"
            />
            <div className="resources-card-copy">
              <h3 className="resources-card-title">{article.title}</h3>
              <p className="resources-card-body">{article.body}</p>
              <a href={article.href} className="resources-card-btn">
                View Article
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
