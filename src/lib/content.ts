import { supabase } from "./supabase";
import * as sample from "@/content/sample";
import type { Article, Category, Clinic, QuizQuestion, Resource, SocialLink, Video } from "./types";

async function rows<T>(
  table: string,
  fallback: T[],
  order: string,
  ascending = false,
): Promise<T[]> {
  if (!supabase) return fallback;
  let query = supabase.from(table).select("*");
  if (table !== "categories" && table !== "social_links") query = query.eq("status", "published");
  const { data, error } = await query.order(order, { ascending });
  if (error && (error.code === "PGRST205" || error.code === "42P01")) {
    // Database tables have not been created yet (setup script not run): show sample content.
    return fallback;
  }
  if (error) {
    console.error(`[content] ${table}:`, error.message);
    throw new Error("We could not load this content. Please try again.");
  }
  return (data ?? []) as T[];
}

export const getCategories = () =>
  rows<Category>("categories", sample.categories, "sort_order", true);
export const getArticles = () => rows<Article>("articles", sample.articles, "published_at");
export const getVideos = async () => {
  const all = await rows<Video>("videos", sample.videos, "published_at");
  // Only videos with a confirmed/known source are shown as public content.
  return all.filter((v) => (v.verification_status ?? "verified") === "verified");
};
export const getResources = () => rows<Resource>("resources", sample.resources, "published_at");
export const getQuiz = () => rows<QuizQuestion>("quiz_questions", sample.quiz, "created_at", true);
export const getSocialLinks = () =>
  rows<SocialLink>("social_links", sample.socialLinks, "sort_order", true);
export async function getClinics(): Promise<Clinic[]> {
  const all = await rows<Clinic>("clinics", [], "name", true);
  // Belt and braces: only human-verified facilities are ever shown publicly.
  return all.filter((c) => c.verification_status === "verified");
}

export async function getArticle(slug: string): Promise<Article | null> {
  const all = await getArticles();
  return all.find((a) => a.slug === slug) ?? null;
}

export function categoryName(categories: Category[], slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? "Health";
}

/** Bespoke editorial illustrations used whenever no custom uploaded image exists. */
export function categoryImage(slug: string): string {
  switch (slug) {
    case "menstrual-health":
      return "/images/health/menstrual-health.svg";
    case "hiv-prevention":
      return "/images/health/hiv-prevention.svg";
    case "contraception":
      return "/images/health/contraception.svg";
    case "sexual-reproductive-health":
    case "maternal-child-health":
      return "/images/health/sexual-reproductive-health.svg";
    default:
      return "/images/health/general-wellness.svg";
  }
}

export function formatDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function matches(text: string, q: string): boolean {
  return text.toLowerCase().includes(q.trim().toLowerCase());
}
