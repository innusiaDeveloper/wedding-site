import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getPostBySlugWithMedia,
  getPostCover,
  getPostFileId,
  isPostVideo,
} from "@/lib/posts";
import { PostDetailContent } from "@/components/PostDetailContent";
import { absoluteUrl, directusAssetUrl } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const post = await getPostBySlugWithMedia(slug);

  if (!post) {
    return {
      title: "Публикация не найдена",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = post.title?.trim() || "Свадебный проект";

  const postSlug = post.slug?.trim() || slug;

  const description =
    post.caption?.replace(/\s+/g, " ").trim().slice(0, 160) ||
    `${title}. Свадебные проекты, идеи и вдохновение от свадебного организатора Александры Пирог.`;

  const url = absoluteUrl(`/posts/${postSlug}`);
  const cover = getPostCover(post);
  const coverId = isPostVideo(cover?.type)
    ? getPostFileId(cover?.poster)
    : getPostFileId(cover?.file);
  const image = coverId
    ? directusAssetUrl(coverId, {
        width: 1200,
        height: 630,
        quality: 85,
        fit: "cover",
      })
    : undefined;

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "Александра Пирог",
      locale: "ru_RU",
      images: image
        ? [{ url: image, width: 1200, height: 630, alt: title }]
        : undefined,
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await getPostBySlugWithMedia(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-brand-paper text-brand-dark">
      <PostDetailContent post={post} />
    </main>
  );
}
