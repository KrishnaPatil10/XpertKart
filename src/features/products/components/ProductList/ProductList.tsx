import { Loader } from "@/components/Feedback/Loader";
import { useProducts } from "../../hooks/useProducts";
import { ErrorDisplay } from "@/components/Feedback/ErrorDisplay";
import type { Product } from "../../types/product";
import { ProductDetails } from "../ProductDetails";

export const ProductList = () => {
  const { data: products, isLoading, isError } = useProducts();
  if (isLoading) return <Loader />;
  if (isError) return <ErrorDisplay />;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products?.map((p: Product) => (
        <ProductDetails key={p.id} product={p} />
      ))}
    </div>
  );
};
