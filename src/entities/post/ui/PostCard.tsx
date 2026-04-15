import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Post } from "../model/types";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const excerpt =
    post.body.length > 30 ? post.body.slice(0, 30) + "..." : post.body;

  return (
    <Card className="group flex flex-col h-full bg-white dark:bg-slate-900 shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-800 transition-all duration-300 rounded-2xl overflow-hidden relative">
      <CardHeader className="pb-3 relative pt-6">
        <div className="flex items-start justify-between gap-3">
          <Badge
            variant="secondary"
            className="text-xs font-mono shrink-0 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-900/40 dark:text-indigo-300 px-2 py-0.5 rounded-full"
          >
            #{post.id}
          </Badge>
          <Badge
            variant="outline"
            className="text-[11px] uppercase tracking-wider shrink-0 border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400 px-2 rounded-full"
          >
            User {post.userId}
          </Badge>
        </div>
        <CardTitle className="text-[1.1rem] font-bold leading-[1.3] text-slate-800 dark:text-slate-100 line-clamp-2 mt-4 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300 min-h-[2.85rem]">
          {post.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 pb-6">
        <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
          {excerpt}
        </p>
      </CardContent>

      <div className="px-6 pb-5">
        <div className="w-full h-px bg-slate-200 dark:bg-slate-800" />
      </div>

      <CardFooter className="pt-0 pb-6 px-6 mt-auto">
        <Button
          className="w-full bg-[#111827] hover:bg-[#1f2937] text-white dark:bg-white dark:text-slate-900 dark:hover:bg-gray-100 rounded-2xl font-medium transition-all duration-200 py-6 text-[15px]"
          render={<Link href={`/posts/${post.id}`} />}
          nativeButton={false}
        >
          Детальніше
        </Button>
      </CardFooter>
    </Card>
  );
}
