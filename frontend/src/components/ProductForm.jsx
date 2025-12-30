import axios from "axios";
import { useEffect, useState } from "react";

export default function ProductForm({ selectedProduct, onSuccess }) {
  const [productCode, setProductCode] = useState("");
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (selectedProduct) {
      setProductCode(selectedProduct.productCode);
      setProductName(selectedProduct.productName);
      setCategory(selectedProduct.category);
      setPrice(selectedProduct.price);
    }
  }, [selectedProduct]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      productCode,
      productName,
      category,
      price: Number(price),
    };

    try {
      if (selectedProduct) {
        // UPDATE
        await axios.put(
          `http://localhost:5000/api/products/${selectedProduct._id}`,
          data
        );
      } else {
        // CREATE
        await axios.post("http://localhost:5000/api/products", data);
      }

      alert("Success");
      setProductCode("");
      setProductName("");
      setCategory("");
      setPrice("");

      if (onSuccess) onSuccess();
    } catch (err) {
      alert("Error: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Product Code"
        value={productCode}
        onChange={(e) => setProductCode(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Product Name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <button type="submit">
        {selectedProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}
