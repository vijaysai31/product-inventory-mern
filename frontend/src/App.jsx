import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Inventory Management</h1>

      <ProductForm
        selectedProduct={selectedProduct}
        onSuccess={() => {
          setSelectedProduct(null);
          setRefreshKey((prev) => prev + 1);
        }}
      />

      <hr />

      <ProductList
        key={refreshKey}
        onEdit={(product) => setSelectedProduct(product)}
      />
    </div>
  );
}
  