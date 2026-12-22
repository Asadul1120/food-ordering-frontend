import type { CategorySection } from "./category.type";

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string | null;
  price: string;
  imageUrl: string;
  isAvailable: boolean;
  isFeatured: boolean;
  isTodaysAvailable: boolean;
  isSliding: boolean;
  preparationTime: number | null;

  category: {
    section?: CategorySection;
    id: string;
    name: string;
    slug: string;
  };
}

export interface ProductQuery {
  section?: CategorySection;
  page: number;
  limit: number;
  search?: string;
  categoryId?: string;
  isTodaysAvailable?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sortBy: "createdAt" | "price" | "name";
  sortOrder: "asc" | "desc";
}

export interface ProductList {
  products: Product[];

  pagination: {
    totalProducts: number;
    currentPage: number;
    totalPages: number;
    limit: number;
  };
}

export type PriceFilters = Pick<ProductQuery, "minPrice" | "maxPrice">;
