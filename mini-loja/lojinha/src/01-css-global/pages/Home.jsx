import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
import Skeleton from "../components/Skeleton/Skeleton";
import { useCart } from "../../CartContext";

const produtos = [
  {
    id: 1,
    title: "Skadi - Ski Patrol",
    price: 29.99,
    rating: 4.5,
    tag: "Popular",
    image:
      "https://webcdn.hirezstudios.com/smite/god-skins/skadi_ski-patrol.jpg",
  },
  {
    id: 2,
    title: "Cupid - Trick or Treat",
    price: 19.99,
    rating: 4.8,
    tag: "Oferta",
    image:
      "https://webcdn.hirezstudios.com/smite/god-skins/cupid_trick-or-treat.jpg",
  },
  {
    id: 3,
    title: "Izanami - Dreadful Doll",
    price: 14.99,
    rating: 4.2,
    tag: "Econômico",
    image:
      "https://webcdn.hirezstudios.com/smite/god-skins/izanami_dreadful-doll.jpg",
  },
  {
    id: 4,
    title: "Apollo - Elite Agent",
    price: 19.99,
    rating: 4.9,
    tag: "Oferta",
    image:
      "https://webcdn.hirezstudios.com/smite/god-skins/apollo_elite-agent.jpg",
  },
  {
    id: 5,
    title: "Ah Muzen Cab - Ah Muzen Cob",
    price: 219.99,
    rating: 4.0,
    tag: "Oferta",
    image:
      "https://webcdn.hirezstudios.com/smite/god-skins/ah_muzen_cab_ah-muzen-cob.jpg",
  },
  {
    id: 6,
    title: "Xbalanque - Fire Dancer",
    price: 39.99,
    rating: 5.0,
    tag: "Ultimate",
    image:
      "https://webcdn.hirezstudios.com/smite/god-skins/xbalanque_fire-dancer.jpg",
  },
];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  // Simula carregamento dos produtos
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="products-grid">
      {loading
        ? // Skeletons enquanto carrega
          Array(6)
            .fill(0)
            .map((_, index) => <Skeleton key={index} />)
        : produtos.map((produto) => (
            <ProductCard
              key={produto.id}
              product={produto}
              addToCart={addToCart}
            />
          ))}
    </main>
  );
}
