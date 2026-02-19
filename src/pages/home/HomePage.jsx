import { useEffect, useState } from "react";
import axios from "axios";
import "./HomePage.css";
import ChatbotSidebar from "../../components/ChatbotSidebar";

import Header from "../../components/Header";
import ProductsGrid from "./ProductsGrid";

const HomePage = ({ cart, loadCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const getHomeProducts = async () => {
      const response = await axios("/api/products");
      setProducts(response.data);
      setFilteredProducts(response.data);
    };
    getHomeProducts();
  }, []);

  // Fonction de recherche
  const handleSearch = (searchValue) => {
    if (!searchValue) {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((p) =>
          p.name.toLowerCase().includes(searchValue.toLowerCase()),
        ),
      );
    }
  };

  return (
    <>
      <title>Ecommerce project</title>
      <Header cart={cart} onSearch={handleSearch} />
      <div className="home-page">
        <main className="home-main">
          <ProductsGrid products={filteredProducts} loadCart={loadCart} />
        </main>
        <ChatbotSidebar />
      </div>
    </>
  );
};

export default HomePage;
