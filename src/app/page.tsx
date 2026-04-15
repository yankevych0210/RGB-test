import type { Metadata } from "next";
import { PostsList } from "@/features/posts/PostsList";

export const metadata: Metadata = {
  title: "Всі пости | Posts App",
  description:
    "Перегляньте всі доступні публікації. Натисніть «Детальніше» для повного перегляду будь-якого поста.",
};

export default function HomePage() {
  return (
    <div className="relative">
      {/* Decorative background blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-indigo-500/10 dark:bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="relative mb-16 text-center max-w-2xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800/50 text-indigo-700 dark:text-indigo-300 text-sm font-medium tracking-wide">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Останні оновлення
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Досліджуйте світ <br className="hidden sm:block" />
          унікальних історій
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mx-auto">
          Знаходьте найцікавіші публікації, читайте, надихайтеся та відкривайте для себе нові ідеї щодня.
        </p>
      </div>

      <PostsList />
    </div>
  );
}
