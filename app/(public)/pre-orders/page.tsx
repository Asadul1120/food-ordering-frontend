import PreOrderList from "@/components/pre-order/pre-order-list";
import FoodCategoryNav from "@/components/share/FoodCategoryNav";

export const instant = false;

export default function PreOrdersPage() {
  return (
    <>
      <FoodCategoryNav />
      <PreOrderList />
    </>
  );
}
