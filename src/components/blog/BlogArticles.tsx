"use client";

import { useMemo, useState } from "react";
import { BLOG_POSTS } from "@/data/blogPosts";

const CATEGORIES = [
  "All Blogs",
  "Career Roadmap",
  "Frontend",
  "Backend",
  "Full Stack",
] as const;

const ARTICLES = BLOG_POSTS.map((post) => ({
  title: post.title,
  body: post.description,
  image: post.image,
  category: post.category,
  href: `/blog/${post.slug}/`,
}));

const PAGE_SIZE = 6;

export default function BlogArticles() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All Blogs");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (category === "All Blogs") return [...ARTICLES];
    return ARTICLES.filter((article) => article.category === category);
  }, [category]);

  const pagedSource = filtered;

  const pages = Math.max(1, Math.ceil(pagedSource.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const pageItems = pagedSource.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <section className="resources-section page-gutter blog-articles-section">
      <div className="blog-category-filters" role="tablist" aria-label="Blog categories">
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={category === item}
            className={`blog-category-filter${category === item ? " is-active" : ""}`}
            onClick={() => {
              setCategory(item);
              setPage(1);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="resources-grid">
        {pageItems.map((article) => (
          <article key={article.href} className="resources-card">
            <img
              src={article.image}
              alt={article.title}
              className="resources-card-image" decoding="async" fetchPriority="low" loading="lazy" />
            <div className="resources-card-copy">
              <h2 className="resources-card-title">{article.title}</h2>
              <p className="resources-card-body">{article.body}</p>
              <a href={article.href} className="resources-card-btn">
                View Article
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M18.5 12H5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="#2D3B58"
                  />
                  <path
                    d="M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    stroke="#2D3B58"
                  />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="blog-articles-pagination" aria-label="Pagination">
        <button
          type="button"
          className="blog-articles-page-nav"
          disabled={currentPage <= 1}
          onClick={() => setPage((value) => Math.max(1, value - 1))}
        >
          ← Back
        </button>
        <div className="blog-articles-pages">
          {Array.from({ length: pages }, (_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={pageNumber}
                type="button"
                className={`blog-articles-page${
                  pageNumber === currentPage ? " is-active" : ""
                }`}
                onClick={() => setPage(pageNumber)}
                aria-current={pageNumber === currentPage ? "page" : undefined}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="blog-articles-page-nav"
          disabled={currentPage >= pages}
          onClick={() => setPage((value) => Math.min(pages, value + 1))}
        >
          Next →
        </button>
      </div>
    </section>
  );
}
