import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard.jsx";
import Skeleton from "../components/Skeleton/Skeleton.jsx";

const produtos = [
  {
    id: 1,
    titulo: "Kuzenbo - Crime Boss",
    preco: 29.99,
    rating: 4.5,
    tag: "Popular",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/kuzenbo_crime-boss.jpg",
  },
  {
    id: 2,
    titulo: "Ymir - Baron Frostchild",
    preco: 14.99,
    rating: 4.8,
    tag: "Melhor Valor",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/ymir_baron-frostchild.jpg",
  },
  {
    id: 3,
    titulo: "Kumbhakarna - Princess Sleepyhead",
    preco: 24.99,
    rating: 4.2,
    tag: "Econômico",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/kumbhakarna_princess-sleepyhead.jpg",
  },
  {
    id: 4,
    titulo: "Bacchus - Super Chill",
    preco: 19.99,
    rating: 4.9,
    tag: "Oferta",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/bacchus_super-chill.jpg",
  },
  {
    id: 5,
    titulo: "Khepri - Chef's Special",
    preco: 19.99,
    rating: 4.0,
    tag: "Oferta",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/khepri_chefs-special.jpg",
  },
  {
    id: 6,
    titulo: "Sylvanus - Bob Ross / Crossover",
    preco: 59.99,
    rating: 5.0,
    tag: "Ultimate",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/sylvanus_bob-ross.jpg",
  },
];

function Home() {
  const [carregando, setCarregando] = useState(true);

  //Simular o tempo de carregamento
  useEffect(() => {
    const timer = setTimeout(() => {
      setCarregando(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="products-grid">
      {carregando ? (
        <>
          <Skeleton />
          <Skeleton />
          <Skeleton />
          <Skeleton />
          <Skeleton />
          <Skeleton />
        </>
      ) : (
        produtos.map((produto) => (
          <ProductCard key={produto.id} produto={produto} />
        ))
      )}
    </main>
  );
}

export default Home;
