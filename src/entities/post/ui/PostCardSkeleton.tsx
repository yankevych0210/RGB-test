import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export function PostCardSkeleton() {
  return (
    <Card className="flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden relative">
      <CardHeader className="pb-3 pt-6 relative">
        <div className="flex items-start justify-between gap-3">
          <Skeleton className="h-5 w-10 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <Skeleton className="h-5 w-4/5 mt-5 rounded-lg" />
        <Skeleton className="h-5 w-1/2 mt-2 rounded-lg" />
      </CardHeader>
      <CardContent className="flex-1 pb-6 space-y-2.5">
        <Skeleton className="h-3.5 w-full rounded-md" />
        <Skeleton className="h-3.5 w-11/12 rounded-md" />
        <Skeleton className="h-3.5 w-4/5 rounded-md" />
      </CardContent>
      <div className="px-6 pb-5">
        <div className="w-full h-px bg-slate-200 dark:bg-slate-800" />
      </div>
      <CardFooter className="pt-0 pb-6 px-6 mt-auto">
        <Skeleton className="h-[48px] w-full rounded-2xl" />
      </CardFooter>
    </Card>
  );
}
