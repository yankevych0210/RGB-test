"use client";

import { usePostsQuery } from "@/entities/post/model/queries";
import { PostCard } from "@/entities/post/ui/PostCard";
import { PostCardSkeleton } from "@/entities/post/ui/PostCardSkeleton";
import { AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function PostsList() {
  const { data: posts, isLoading, isError, error } = usePostsQuery();
  const [currentPage, setCurrentPage] = useState(1);

  const POSTS_PER_PAGE = 12;
  const totalPages = posts ? Math.ceil(posts.length / POSTS_PER_PAGE) : 0;
  
  const currentPosts = posts?.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-1">
            Помилка завантаження
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
            {error instanceof Error
              ? error.message
              : "Не вдалося завантажити пости. Спробуйте оновити сторінку."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {isLoading
          ? Array.from({ length: 12 }).map((_, i) => (
              <PostCardSkeleton key={i} />
            ))
          : currentPosts?.map((post) => <PostCard key={post.id} post={post} />)}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="rounded-xl bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Попередня
          </Button>
          
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400 min-w-20 text-center">
            Сторінка {currentPage} з {totalPages}
          </span>
          
          <Button
            variant="outline"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="rounded-xl bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
          >
            Наступна
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}
