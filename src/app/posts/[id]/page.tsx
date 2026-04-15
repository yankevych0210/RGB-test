import type { Metadata } from "next";
import { PostDetail } from "@/features/posts/PostDetail";
import { notFound } from "next/navigation";

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { id } = await params;
  const numId = Number(id);

  if (isNaN(numId) || numId < 1) {
    return { title: "Пост не знайдено | Posts App" };
  }

  return {
    title: `Пост #${id} | Posts App`,
    description: `Детальний перегляд публікації з ідентифікатором ${id}.`,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const numId = Number(id);

  if (isNaN(numId) || numId < 1 || numId > 100) {
    notFound();
  }

  return <PostDetail postId={numId} />;
}
