"use client";

import { useState } from "react";

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="blog-hero-search-icon"
    >
      <path
        d="M14.167 14.167L17.5003 17.5003"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#DEE2EA"
      />
      <path
        d="M15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667Z"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#DEE2EA"
      />
    </svg>
  );
}

export default function BlogHero() {
  const [query, setQuery] = useState("");

  return (
    <section className="blog-hero">
      <div className="page-gutter blog-hero-inner">
        <div className="blog-hero-copy">
          <h1 className="blog-hero-title">
            IT Career Guides and{" "}
            <span className="blog-hero-title-accent">Coding Roadmaps</span>
          </h1>
          <p className="blog-hero-subtitle">
            In-depth tutorials, roadmaps, tips and industry insights to help you
            become a better web developer
          </p>

          <label className="blog-hero-search" htmlFor="blog-search">
            <span className="sr-only">Search articles</span>
            <input
              id="blog-search"
              type="search"
              className="blog-hero-search-input"
              placeholder="Search articles..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <SearchIcon />
          </label>
        </div>
      </div>
    </section>
  );
}
