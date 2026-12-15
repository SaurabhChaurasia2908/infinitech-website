import type { Metadata } from "next";
import type { CoursePageContent } from "@/components/course/types";
import type { FaqItem } from "@/lib/faq";
import { BLOG_POSTS } from "@/data/blogPosts";
import { SITE_NAME, SITE_URL } from "@/components/Utils/constants";

/**
 * Centralized SEO, AEO & GEO configuration for Infinitech Training Institute.
 * Update the TODO placeholders below before deploying to production.
 */
export const SEO_CONFIG = {
  siteName: SITE_NAME,
  legalName: "Infinitech Training Institute",
  siteUrl: SITE_URL.replace(/\/+$/, ""),
  locale: "en_IN",
  language: "en-IN",
  foundingDate: "2018",
  lastUpdated: "2026-12-15",
  // TODO: Replace with a dedicated 1200x630 Open Graph PNG/JPG image (e.g., /images/og-default.jpg)
  defaultOgImage: "/images/HomePage/homepageBanner.webp",
  defaultOgImageWidth: 1200,
  defaultOgImageHeight: 630,
  logoPath: "/images/HomePage/infinitechLogo.svg",
  // TODO: Replace with official Twitter/X handle (e.g., "@infinitech_in") or leave empty if unused
  twitterHandle: "",
  description:
    "Infinitech Training Institute in Mumbai offers career-focused IT courses in Python, React, Angular, Node.js, AWS, and UI/UX with guaranteed internships and placement support.",
  contact: {
    phone: "+91-9619-404-202",
    phoneDisplay: "+91 9619 404 202",
    email: "phpenquiry@gmail.com",
    streetAddress:
      "Office No. 1205, 12th Floor, Manisha Corporate Park, M.G. Road, Opp. Mulund Station, Mulund West",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    // TODO: Verify exact postal code for Manisha Corporate Park, Mulund West
    postalCode: "400080",
    addressCountry: "IN",
    // TODO: Verify exact Google Maps coordinates for Mulund West centre
    geo: {
      latitude: 19.1726,
      longitude: 72.9565,
    },
  },
  // TODO: Replace empty strings with official production social profile URLs
  socialLinks: {
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
    youtube: "",
    github: "",
  },
  founder: {
    name: "Jigar Pandya",
    jobTitle: "Founder & Lead Mentor",
    image: "/images/Aboutus/founder.webp",
    description:
      "Founder & Lead Mentor at Infinitech Training Institute with 18+ years of industry experience in software engineering and technical training, having mentored 7,000+ students in Full Stack, Python, and AI.",
    // TODO: Add Jigar Pandya's official LinkedIn/X/GitHub URLs
    sameAs: [] as string[],
  },
  rating: {
    ratingValue: "4.3",
    reviewCount: "550",
    bestRating: "5",
    worstRating: "1",
  },
} as const;

export function getSameAsLinks(): string[] {
  return Object.values(SEO_CONFIG.socialLinks).filter((url) => Boolean(url));
}

/**
 * Produces an absolute canonical URL consistent with `trailingSlash: true`.
 */
export function canonicalUrl(path: string = "/"): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (cleanPath === "/") {
    return `${SEO_CONFIG.siteUrl}/`;
  }
  const normalized = cleanPath.replace(/\/+$/, "");
  return `${SEO_CONFIG.siteUrl}${normalized}/`;
}

export function absoluteAssetUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const clean = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${SEO_CONFIG.siteUrl}${clean}`;
}

type BuildPageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string | string[];
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: "website" | "article" | "profile";
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage,
  ogImageAlt,
  ogType = "website",
  noIndex = false,
}: BuildPageMetadataOptions): Metadata {
  const url = canonicalUrl(path);
  const imagePath = ogImage || SEO_CONFIG.defaultOgImage;
  const imageUrl = absoluteAssetUrl(imagePath);
  const imageAlt = ogImageAlt || title;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: SEO_CONFIG.legalName,
      type: ogType,
      locale: SEO_CONFIG.locale,
      images: [
        {
          url: imageUrl,
          width: SEO_CONFIG.defaultOgImageWidth,
          height: SEO_CONFIG.defaultOgImageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
      ...(SEO_CONFIG.twitterHandle
        ? {
            site: SEO_CONFIG.twitterHandle,
            creator: SEO_CONFIG.twitterHandle,
          }
        : {}),
    },
  };
}

export function buildOrganizationSchema() {
  const sameAs = getSameAsLinks();

  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${SEO_CONFIG.siteUrl}/#organization`,
    name: SEO_CONFIG.legalName,
    alternateName: SEO_CONFIG.siteName,
    url: canonicalUrl("/"),
    logo: absoluteAssetUrl(SEO_CONFIG.logoPath),
    image: absoluteAssetUrl(SEO_CONFIG.defaultOgImage),
    description: SEO_CONFIG.description,
    foundingDate: SEO_CONFIG.foundingDate,
    telephone: SEO_CONFIG.contact.phone,
    email: SEO_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SEO_CONFIG.contact.streetAddress,
      addressLocality: SEO_CONFIG.contact.addressLocality,
      addressRegion: SEO_CONFIG.contact.addressRegion,
      postalCode: SEO_CONFIG.contact.postalCode,
      addressCountry: SEO_CONFIG.contact.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SEO_CONFIG.contact.geo.latitude,
      longitude: SEO_CONFIG.contact.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:30",
        closes: "20:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "14:00",
      },
    ],
    founder: {
      "@type": "Person",
      "@id": `${SEO_CONFIG.siteUrl}/meet-jigar/#person`,
      name: SEO_CONFIG.founder.name,
      jobTitle: SEO_CONFIG.founder.jobTitle,
      url: canonicalUrl("/meet-jigar"),
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "State", name: "Maharashtra" },
      { "@type": "Country", name: "India" },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SEO_CONFIG.rating.ratingValue,
      reviewCount: SEO_CONFIG.rating.reviewCount,
      bestRating: SEO_CONFIG.rating.bestRating,
      worstRating: SEO_CONFIG.rating.worstRating,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SEO_CONFIG.siteUrl}/#website`,
    name: SEO_CONFIG.legalName,
    alternateName: SEO_CONFIG.siteName,
    url: canonicalUrl("/"),
    inLanguage: SEO_CONFIG.language,
    publisher: {
      "@id": `${SEO_CONFIG.siteUrl}/#organization`,
    },
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildCourseSchema(course: CoursePageContent) {
  const coursePath = `/courses/${course.slug}`;
  const url = canonicalUrl(coursePath);

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: course.meta.title,
    description: course.meta.description,
    url,
    image: absoluteAssetUrl(course.hero.image),
    inLanguage: SEO_CONFIG.language,
    educationalCredentialAwarded: course.overview.subtitle,
    timeRequired: course.overview.durationStrong,
    teaches: course.overview.tools.map((tool) => tool.label),
    provider: {
      "@type": "EducationalOrganization",
      "@id": `${SEO_CONFIG.siteUrl}/#organization`,
      name: SEO_CONFIG.legalName,
      sameAs: canonicalUrl("/"),
    },
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        courseMode: "onsite",
        courseWorkload: course.overview.durationStrong,
        location: {
          "@type": "Place",
          name: `${SEO_CONFIG.legalName} — Mulund West, Mumbai`,
          address: {
            "@type": "PostalAddress",
            streetAddress: SEO_CONFIG.contact.streetAddress,
            addressLocality: SEO_CONFIG.contact.addressLocality,
            addressRegion: SEO_CONFIG.contact.addressRegion,
            postalCode: SEO_CONFIG.contact.postalCode,
            addressCountry: SEO_CONFIG.contact.addressCountry,
          },
        },
      },
      {
        "@type": "CourseInstance",
        courseMode: "online",
        courseWorkload: course.overview.durationStrong,
      },
    ],
    syllabusSections: course.curriculum.modules.map((mod) => ({
      "@type": "Syllabus",
      name: mod.title,
      description: mod.topics.join(" "),
    })),
  };
}

export function buildFounderPersonSchema() {
  const url = canonicalUrl("/meet-jigar");
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profilepage`,
    url,
    name: `Meet ${SEO_CONFIG.founder.name} | ${SEO_CONFIG.siteName}`,
    dateModified: SEO_CONFIG.lastUpdated,
    mainEntity: {
      "@type": "Person",
      "@id": `${url}#person`,
      name: SEO_CONFIG.founder.name,
      jobTitle: SEO_CONFIG.founder.jobTitle,
      description: SEO_CONFIG.founder.description,
      image: absoluteAssetUrl(SEO_CONFIG.founder.image),
      url,
      worksFor: {
        "@id": `${SEO_CONFIG.siteUrl}/#organization`,
      },
      knowsAbout: [
        "Full Stack Web Development",
        "Python Programming",
        "Python with Large Language Models (LLM)",
        "React JS",
        "Angular",
        "Node.js",
        "JavaScript",
        "MERN Stack",
        "MEAN Stack",
        "UI/UX Design",
        "AWS Cloud",
      ],
      ...(SEO_CONFIG.founder.sameAs.length > 0
        ? { sameAs: SEO_CONFIG.founder.sameAs }
        : {}),
    },
  };
}

export function buildBlogSchema() {
  const url = canonicalUrl("/blog");
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    name: `${SEO_CONFIG.legalName} Blog & Career Resources`,
    description:
      "In-depth programming tutorials, IT career roadmaps, and web development guides from Infinitech Training Institute.",
    url,
    inLanguage: SEO_CONFIG.language,
    publisher: {
      "@id": `${SEO_CONFIG.siteUrl}/#organization`,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: absoluteAssetUrl(post.image),
      articleSection: post.category,
      datePublished: post.datePublished,
      dateModified: SEO_CONFIG.lastUpdated,
      url: canonicalUrl(`/blog/${post.slug}`),
      author: {
        "@type": "Person",
        name: SEO_CONFIG.founder.name,
        url: canonicalUrl("/meet-jigar"),
      },
      publisher: {
        "@id": `${SEO_CONFIG.siteUrl}/#organization`,
      },
      mainEntityOfPage: canonicalUrl(`/blog/${post.slug}`),
    })),
  };
}

export function buildHomeCourseCatalogSchema() {
  const courses = [
    { name: "Python Programming Course", path: "/courses/python" },
    { name: "React JS Course", path: "/courses/react" },
    { name: "Angular Course", path: "/courses/angular" },
    { name: "Advanced JavaScript Course", path: "/courses/advjs" },
    { name: "AWS Cloud Course", path: "/courses/aws" },
    { name: "Node.js Course", path: "/courses/node" },
    { name: "UI/UX Design Course", path: "/courses/ux" },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SEO_CONFIG.legalName} IT Training Courses`,
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: course.name,
      url: canonicalUrl(course.path),
    })),
  };
}
