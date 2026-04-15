"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-6 text-center">
      <div className="flex items-center justify-center w-24 h-24 rounded-full bg-red-100 dark:bg-red-900/30">
        <span className="text-4xl">⚠️</span>
      </div>
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Щось пішло не так
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-md">
          {error.message || "Виникла неочікувана помилка. Спробуйте ще раз."}
        </p>
      </div>
      <div className="flex gap-3">
        <Button
          onClick={reset}
          variant="outline"
          className="rounded-xl gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Спробувати знову
        </Button>
        <Button 
          className="rounded-xl gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
          render={<Link href="/" />}
          nativeButton={false}
        >
          <ArrowLeft className="w-4 h-4" />
          На головну
        </Button>
      </div>
    </div>
  );
}
