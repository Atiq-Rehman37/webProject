import React, { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  const pdata = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching product data:", error);
    }
  };

  console.log("Current products state:", products);

  // Fetch products when provider loads
  useEffect(() => {
    pdata();
  }, []);

  return (
    <ProductContext.Provider value={{ products, pdata }}>
      {children}
    </ProductContext.Provider>
  );
};
