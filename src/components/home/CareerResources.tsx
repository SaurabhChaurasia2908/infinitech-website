import { ArrowRight } from "lucide-react";

const ARTICLES = [
  {
    title: "Best Programming Languages to Learn in 2026",
    body: "A practical guide to choosing the right language based on your career goals.",
    image: "/images/HomePage/bestProgramming.webp",
  },
  {
    title: "Full Stack Developer Career Guide Everything You Need to Know",
    body: "From skills to salary what it takes to build a career in full stack development.",
    image: "/images/HomePage/fullStackBlogs.webp",
  },
  {
    title: "How to Get Your First IT Job With No Experience",
    body: "Step-by-step advice for freshers and career switchers entering the IT industry.",
    image: "/images/HomePage/job.webp",
  },
];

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
              <a href="/blog/" className="resources-card-btn">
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
