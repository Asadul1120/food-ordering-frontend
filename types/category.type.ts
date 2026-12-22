export type CategorySection = "MENU" | "KITCHEN_STORE";

export interface Category {
  section: CategorySection;
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  isActive: boolean;
}