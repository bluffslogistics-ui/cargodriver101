import { readFile } from "node:fs/promises";
import path from "node:path";
import { getProduct, type ProductSlug } from "./products";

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
  modules: CourseModule[];
  downloads: CourseDownload[];
};

const contentRoot = path.join(process.cwd(), "content");

function safeSegment(value: string): boolean {
  return /^[a-z0-9-]+$/.test(value);
}

export async function getCourse(slug: string): Promise<Course | null> {
  "use cache";
  if (!getProduct(slug) || !safeSegment(slug)) return null;
  const raw = await readFile(path.join(contentRoot, slug, "course.json"), "utf8");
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

export async function getLessonMarkdown(courseSlug: string, lessonSlug: string): Promise<string | null> {
  "use cache";
  const course = await getCourse(courseSlug);
  const lesson = course ? findLesson(course, lessonSlug) : null;
  if (!course || !lesson || !safeSegment(lessonSlug)) return null;
  if (lesson.file.includes("..") || lesson.file.includes("/") || lesson.file.includes("\\")) {
    return null;
  }
  return readFile(path.join(contentRoot, courseSlug, "lessons", lesson.file), "utf8");
}

export async function getDownload(courseSlug: string, downloadId: string) {
  "use cache";
  const course = await getCourse(courseSlug);
  const download = course?.downloads.find((item) => item.id === downloadId);
  if (!course || !download || !safeSegment(downloadId)) return null;
  if (download.file.includes("..") || download.file.includes("/") || download.file.includes("\\")) {
    return null;
  }
  const body = await readFile(path.join(contentRoot, courseSlug, "downloads", download.file));
  return { download, body };
}
