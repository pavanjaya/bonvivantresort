import type { MetadataRoute } from "next";
import { ROOMS } from "@/lib/rooms";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/rooms",
    ...ROOMS.map((room) => `/rooms/${room.slug}`),
    "/dining",
    "/wellness",
    "/experiences",
    "/weddings",
    "/explore",
    "/about", "/careers",
    "/contact",
  ];
  return pages.map((path) => ({ url: `${SITE_URL}${path}` }));
}
