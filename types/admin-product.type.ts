import type { CategorySection } from "./category.type";

export interface AdminProductQuery {
  section?: CategorySection | "ALL";
  page: number;
  limit: number;
  search?: string;
  categoryId?: string;
  sortBy: "createdAt" | "price" | "name";
  sortOrder: "asc" | "desc";
}
