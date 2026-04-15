"use client";

import Link from "next/link";
import { usePostQuery } from "@/entities/post/model/queries";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, ArrowLeft, User, Hash } from "lucide-react";

interface PostDetailProps {
  postId: number;
}

export function PostDetail({ postId }: PostDetailProps) {
  const { data: post, isLoading, isError, error } = usePostQuery(postId);

  if (isError) {
    const isNotFound =
      error instanceof Error && error.message.includes("404");

    return (
      <div className="flex flex-col items-center justify-center py-24 gap-6 text-center">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30">
          <AlertCircle className="w-10 h-10 text-red-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            {isNotFound ? "Пост не знайдено" : "Помилка завантаження"}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md">
            {isNotFound
              ? `Пост з ідентифікатором #${postId} не існує або був видалений.`
              : "Виникла помилка при завантаженні поста. Спробуйте оновити сторінку."}
          </p>
        </div>
        <Button 
          variant="outline" 
          className="rounded-xl gap-2"
          render={<Link href="/" />}
          nativeButton={false}
        >
          <ArrowLeft className="w-4 h-4" />
          Повернутись на головну
        </Button>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto">
      <div className="mb-8">
        <Button 
          variant="ghost" 
          className="rounded-xl gap-2 -ml-2 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
          render={<Link href="/" />}
          nativeButton={false}
        >
          <ArrowLeft className="w-4 h-4" />
          Назад
        </Button>
      </div>

      <div className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl rounded-[2rem] shadow-2xl shadow-indigo-500/5 dark:shadow-indigo-500/10 border border-slate-200/60 dark:border-slate-800/60 p-5 sm:p-8 md:p-14 relative overflow-hidden">
        {/* Subtle background flair */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 dark:bg-indigo-500/20 blur-[80px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />
        
        {isLoading ? (
          <div className="space-y-8 relative">
            <div className="flex gap-4">
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
            </div>
            <div className="space-y-4">
              <Skeleton className="h-12 w-full rounded-2xl" />
              <Skeleton className="h-12 w-4/5 rounded-2xl" />
            </div>
            <Separator className="my-8 opacity-50" />
            <div className="space-y-5">
              <Skeleton className="h-5 w-full rounded-lg" />
              <Skeleton className="h-5 w-full rounded-lg" />
              <Skeleton className="h-5 w-11/12 rounded-lg" />
              <Skeleton className="h-5 w-full rounded-lg" />
              <Skeleton className="h-5 w-4/5 rounded-lg" />
            </div>
          </div>
        ) : (
          <div className="space-y-8 relative">
            <div className="flex items-center gap-4 flex-wrap">
              <Badge className="gap-2 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300 hover:bg-indigo-100 ring-1 ring-inset ring-indigo-700/10 dark:ring-indigo-400/20 rounded-full px-4 py-1.5 text-sm font-medium">
                <Hash className="w-3.5 h-3.5" />
                Публікація {post!.id}
              </Badge>
              <Badge variant="outline" className="gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 border-slate-200/80 dark:border-slate-700/80 bg-white/50 dark:bg-slate-800/50">
                <User className="w-3.5 h-3.5" />
                Автор {post!.userId}
              </Badge>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-[1.15] capitalize tracking-tight">
              {post!.title}
            </h1>

            <Separator className="my-8 border-slate-200/60 dark:border-slate-700/60" />

            <div className="prose prose-lg dark:prose-invert prose-indigo max-w-none">
              <p className="text-slate-600 dark:text-slate-300 leading-[1.8] text-[1.1rem] md:text-[1.2rem] font-medium opacity-90 text-justify sm:text-left break-words">
                {post!.body}
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
