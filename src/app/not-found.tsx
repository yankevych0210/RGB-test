import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-6 text-center">
      <div className="flex items-center justify-center w-24 h-24 rounded-full bg-indigo-100 dark:bg-indigo-900/30">
        <FileQuestion className="w-12 h-12 text-indigo-500" />
      </div>
      <div>
        <h1 className="text-6xl font-black text-slate-800 dark:text-slate-100 mb-2">
          404
        </h1>
        <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-3">
          Сторінку не знайдено
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-md">
          Сторінка, яку ви шукаєте, не існує або була переміщена.
        </p>
      </div>
      <Button 
        className="rounded-xl gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
        render={<Link href="/" />}
        nativeButton={false}
      >
        <ArrowLeft className="w-4 h-4" />
        На головну
      </Button>
    </div>
  );
}
