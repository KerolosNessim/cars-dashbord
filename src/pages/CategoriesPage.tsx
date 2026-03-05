import { CategoriesPageSimple } from "@/components/categories/CategoriesPageSimple";

const CategoriesPage = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-red-700"> Equipment Categories</h1>
      </div>
      <CategoriesPageSimple />
    </div>
  );
};

export default CategoriesPage;
