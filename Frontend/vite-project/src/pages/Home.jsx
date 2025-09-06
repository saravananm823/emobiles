import React, { useEffect, useState } from "react";
import Productcard from "./Productcart";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();

  // ✅ get keyword from URL
  const keyword = searchParams.get("keyword") || "";

  useEffect(() => {
    let url = "http://localhost:8000/api/s1/products";
    if (keyword) {
      url += `?keyword=${keyword}`;
    }

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products || []);
      })
      .catch((error) => {
        console.error("API Error:", error);
      });
  }, [keyword]); // ✅ run again when keyword changes

  return (
    <div className="container mt-4">
      <div className="row g-4">
        {Array.isArray(products) &&
          products.map((product, i) => (
            <Productcard key={i} product={product} />
          ))}
      </div>
    </div>
  );
};

export default Home;
