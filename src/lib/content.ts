import { readFile } from "node:fs/promises";
import path from "node:path";
import { getProduct, type CourseLanguage, type ProductSlug } from "./products";

export type CourseLesson = {
  slug: string;
  title: string;
  file: string;
  kind: "lesson" | "quiz";
};

export type CourseModule = {
  slug: string;
  title: string;
  lessons: CourseLesson[];
};

export type CourseDownload = {
  id: string;
  title: string;
  file: string;
  filename: string;
};

export type Course = {
  slug: ProductSlug;
  title: string;
  summary: string;
  estimatedTime?: string;
  language?: CourseLanguage;
  placeholder?: boolean;
  modules: CourseModule[];
  downloads: CourseDownload[];
};

const contentRoot = path.join(process.cwd(), "content");

function safeSegment(value: string): boolean {
  return /^[a-z0-9-]+$/.test(value);
}

function courseRoot(slug: string, lang: CourseLanguage = "en"): string | null {
  if (!getProduct(slug) || !safeSegment(slug)) return null;
  if (slug === "hipaa-osha") {
    if (lang !== "en" && lang !== "es") return null;
    return path.join(contentRoot, "hipaa-osha", lang);
  }
  return path.join(contentRoot, slug);
}

export async function getCourse(slug: string, lang: CourseLanguage = "en"): Promise<Course | null> {
  "use cache";
  const root = courseRoot(slug, lang);
  if (!root) return null;
  const raw = await readFile(path.join(root, "course.json"), "utf8");
  return JSON.parse(raw) as Course;
}

export function findLesson(course: Course, lessonSlug: string): CourseLesson | null {
  for (const courseModule of course.modules) {
    const lesson = courseModule.lessons.find((item) => item.slug === lessonSlug);
    if (lesson) return lesson;
  }
  return null;
}

export function courseLessons(course: Course): CourseLesson[] {
  return course.modules.flatMap((courseModule) => courseModule.lessons);
}

export async function getLessonMarkdown(
  courseSlug: string,
  lessonSlug: string,
  lang: CourseLanguage = "en",
): Promise<string | null> {
  "use cache";
  const course = await getCourse(courseSlug, lang);
  const lesson = course ? findLesson(course, lessonSlug) : null;
  const root = courseRoot(courseSlug, lang);
  if (!course || !lesson || !root || !safeSegment(lessonSlug)) return null;
  if (lesson.file.includes("..") || lesson.file.includes("/") || lesson.file.includes("\\")) {
    return null;
  }
  return readFile(path.join(root, "lessons", lesson.file), "utf8");
}

export async function getDownload(courseSlug: string, downloadId: string, lang: CourseLanguage = "en") {
  const course = await getCourse(courseSlug, lang);
  const download = course?.downloads.find((item) => item.id === downloadId);
  const root = courseRoot(courseSlug, lang);
  if (!course || !download || !root || !safeSegment(downloadId)) return null;
  if (download.file.includes("..") || download.file.includes("/") || download.file.includes("\\")) {
    return null;
  }
  const body = await readFile(path.join(root, "downloads", download.file));
  return { download, body };
}
