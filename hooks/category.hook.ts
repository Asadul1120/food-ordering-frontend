// import { useQuery } from "@tanstack/react-query";

// import { getCategories } from "@/api/category.api";

// export const useCategories = (enabled = true) => {
//   return useQuery({
//     queryKey: ["categories"],

//     queryFn: ({ signal }) => getCategories(signal),

//     enabled,

//     staleTime: 60 * 1000,

//     retry: 1,
//   });
// };

// import type { CategorySection } from "@/types/category.type";

// import { useQuery } from "@tanstack/react-query";

// import { getCategories } from "@/api/category.api";

// export const useCategories = (
//   enabled = true,
//   section: CategorySection | "ALL" = "MENU",
// ) => {
//   return useQuery({
//     queryKey: ["categories"],

//     queryFn: ({ signal }) => getCategories(signal),

//     select: (response) => ({
//       ...response,

//       data: (response.data ?? []).filter(
//         (category) => section === "ALL" || category.section === section,
//       ),
//     }),

//     enabled,

//     staleTime: 60 * 1000,

//     retry: 1,
//   });
// };

import type { CategorySection } from "@/types/category.type";

import { useQuery } from "@tanstack/react-query";

import { getCategories } from "@/api/category.api";

export const useCategories = (
  enabled = true,
  section: CategorySection | "ALL" = "MENU",
) => {
  return useQuery({
    queryKey: ["categories", section],

    queryFn: ({ signal }) => getCategories(signal),

    select: (response) => ({
      ...response,

      data: (response.data ?? []).filter(
        (category) => section === "ALL" || category.section === section,
      ),
    }),

    enabled,

    staleTime: 60 * 1000,

    retry: 1,
  });
};
