import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getPublicContentPage,
  getAdminContentPage,
  updateAdminContentPage,
} from "@/api/content-page.api";

import type { UpdateContentPagePayload } from "@/types/content-page.type";

// Query keys.
const publicQueryKey = (slug: string) => ["content-page", slug] as const;

const adminQueryKey = (slug: string) => ["admin-content-page", slug] as const;

// Public page hook.
export const usePublicContentPage = (slug: string) =>
  useQuery({
    queryKey: publicQueryKey(slug),

    queryFn: ({ signal }) => getPublicContentPage(slug, signal),
  });

// Admin page hook.
export const useAdminContentPage = (slug: string) =>
  useQuery({
    queryKey: adminQueryKey(slug),

    queryFn: ({ signal }) => getAdminContentPage(slug, signal),
  });

// Update page hook.
export const useUpdateContentPage = (slug: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: UpdateContentPagePayload) =>
      updateAdminContentPage(slug, body),

    onSuccess: async (response) => {
      // Update admin page cache.
      await queryClient.cancelQueries({
        queryKey: adminQueryKey(slug),
      });

      queryClient.setQueryData(adminQueryKey(slug), response);

      // Refresh public page content.
      await queryClient.invalidateQueries({
        queryKey: publicQueryKey(slug),
      });
    },
  });
};
