import { apiClient } from "@/shared/api/axios";
import type { Post } from "../model/types";

export const postsApi = {
  getAll: async (): Promise<Post[]> => {
    const { data } = await apiClient.get<Post[]>("/posts");
    return data;
  },

  getById: async (id: number): Promise<Post> => {
    const { data } = await apiClient.get<Post>(`/posts/${id}`);
    return data;
  },
};
