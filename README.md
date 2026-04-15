# Posts App

A modern Next.js 15+ application for browsing posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts).

## ✨ Features

- 📋 **Posts list** — displays all 100 posts with title and excerpt (first 30 characters)
- 🔍 **Post detail page** — full content view for each post at `/posts/[id]`
- ⚡ **TanStack Query** — smart caching (5-minute stale time, 10-minute GC) via Axios
- 💀 **Skeleton loading** — shadcn/ui `<Skeleton>` components during data fetch
- ❌ **Error handling** — friendly UI for network errors and 404 (not found) cases
- 🏗 **Feature-Sliced Design** — clean layered architecture
- 🎨 **shadcn/ui** — pre-built, accessible component primitives
- 🌙 **Dark mode ready** — full dark theme via CSS variables
- 🔤 **TypeScript** — fully typed throughout

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗 Architecture — Feature-Sliced Design

```
src/
├── app/                         # Next.js App Router pages & layouts
│   ├── layout.tsx               # Root layout (header, footer, QueryProvider)
│   ├── page.tsx                 # Home page — /
│   ├── error.tsx                # Global error boundary
│   ├── not-found.tsx            # 404 page
│   └── posts/[id]/
│       └── page.tsx             # Post detail page — /posts/[id]
│
├── features/                    # User-facing features (slices)
│   └── posts/
│       ├── PostsList.tsx        # Renders grid of posts with loading/error states
│       ├── PostDetail.tsx       # Renders full post detail with loading/error states
│       └── index.ts             # Public API barrel
│
├── entities/                    # Business entities
│   └── post/
│       ├── api/posts.api.ts     # Axios calls: getAll, getById
│       ├── model/
│       │   ├── types.ts         # Post TypeScript type
│       │   └── queries.ts       # TanStack Query hooks: usePostsQuery, usePostQuery
│       ├── ui/
│       │   ├── PostCard.tsx     # Single post card component
│       │   └── PostCardSkeleton.tsx  # Skeleton placeholder card
│       └── index.ts             # Public API barrel
│
├── shared/                      # Shared infrastructure
│   ├── api/
│   │   ├── axios.ts             # Axios instance (baseURL, headers)
│   │   └── index.ts
│   └── lib/
│       ├── QueryProvider.tsx    # TanStack QueryClientProvider wrapper
│       └── index.ts
│
└── components/ui/               # shadcn/ui components
    ├── badge.tsx
    ├── button.tsx
    ├── card.tsx
    ├── separator.tsx
    └── skeleton.tsx
```

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15+** (App Router) | Framework & routing |
| **TypeScript** | Type safety |
| **Axios** | HTTP client |
| **TanStack Query v5** | Data fetching & caching |
| **shadcn/ui** | UI component library |
| **Tailwind CSS v4** | Styling |
| **Lucide React** | Icons |
| **Feature-Sliced Design** | Architecture pattern |

## 📦 Caching Strategy

TanStack Query is configured with:
- `staleTime: 5 minutes` — data is considered fresh for 5 minutes
- `gcTime: 10 minutes` — unused cache entries are garbage collected after 10 minutes
- `refetchOnWindowFocus: false` — no automatic refetch on tab focus
- `retry: 1` — retries once on failure

This means navigating back to the posts list after visiting a detail page will instantly show cached data without a network request.
