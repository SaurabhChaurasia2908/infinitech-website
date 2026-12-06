"use client";

import { useMemo, useState } from "react";

const CATEGORIES = [
  "All Blogs",
  "Career Roadmap",
  "Frontend",
  "Backend",
  "Full Stack",
] as const;

const ARTICLES = [
  {
    title: "Best Programming Languages to Learn in 2026",
    body: "A practical guide to choosing the right language based on your career goals.",
    image: "/images/HomePage/bestProgramming.webp",
    category: "Career Roadmap",
  },
  {
    title: "Full Stack Developer Career Guide Everything You Need to Know",
    body: "From skills to salary what it takes to build a career in full stack development.",
    image: "/images/HomePage/fullStackBlogs.webp",
    category: "Full Stack",
  },
  {
    title: "How to Get Your First IT Job With No Experience",
    body: "Step-by-step advice for freshers and career switchers entering the IT industry.",
    image: "/images/HomePage/job.webp",
    category: "Career Roadmap",
  },
  {
    title: "Frontend Roadmap for Beginners",
    body: "HTML, CSS, JavaScript and React fundamentals to build modern web interfaces.",
    image: "/images/HomePage/bestProgramming.webp",
    category: "Frontend",
  },
  {
    title: "Backend Essentials Every Developer Should Know",
    body: "APIs, databases and server concepts explained for aspiring backend engineers.",
    image: "/images/HomePage/fullStackBlogs.webp",
    category: "Backend",
  },
  {
    title: "Building Projects That Get You Hired",
    body: "How to structure portfolio projects that impress recruiters and hiring managers.",
    image: "/images/HomePage/job.webp",
    category: "Full Stack",
  },
] as const;

const PAGE_SIZE = 6;

export default function BlogArticles() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All Blogs");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (category === "All Blogs") return [...ARTICLES];
    return ARTICLES.filter((article) => article.category === category);
  }, [category]);

  const pagedSource = useMemo(() => {
    const base = filtered.length ? filtered : [...ARTICLES];
    return Array.from({ length: 5 }, (_, pageIndex) =>
      base.map((article, index) => ({
        ...article,
        id: `${article.title}-${pageIndex}-${index}`,
      })),
    ).flat();
  }, [filtered]);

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
          <article key={article.id} className="resources-card">
            <img
              src={article.image}
              alt={article.title}
              className="resources-card-image"
            />
            <div className="resources-card-copy">
              <h2 className="resources-card-title">{article.title}</h2>
              <p className="resources-card-body">{article.body}</p>
              <a href="/blog/" className="resources-card-btn">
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
