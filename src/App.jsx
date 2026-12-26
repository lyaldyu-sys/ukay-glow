import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Filter from "./components/Filter";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import { products } from "./data/products";
import "./App.css";

export default function App() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter(p => p.category === active);
  return (
    <>
      <Header />
      <Hero />
      <main id="products" className="container">
        <Filter active={active} setActive={setActive} />
        <section className="grid">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </section>
      </main>
      <Footer />
    </>
  );
}