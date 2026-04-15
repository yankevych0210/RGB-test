import { useQuery } from "@tanstack/react-query";
import { postsApi } from "../api/posts.api";

export const postKeys = {
  all: ["posts"] as const,
  detail: (id: number) => ["posts", id] as const,
};

export const usePostsQuery = () =>
  useQuery({
    queryKey: postKeys.all,
    queryFn: postsApi.getAll,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });

export const usePostQuery = (id: number) =>
  useQuery({
    queryKey: postKeys.detail(id),
    queryFn: () => postsApi.getById(id),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
