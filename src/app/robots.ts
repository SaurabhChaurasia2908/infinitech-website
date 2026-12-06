import { MetadataRoute } from "next";
import { SITE_URL } from "@/components/Utils/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        disallow: ["/cgi-bin/", "/admin/", "/private/", "/temp/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
