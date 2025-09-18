import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Skeleton from "../components/Skeleton";

const produtos = [
  {
    id: 1,
    titulo: "Ratatoskr - Ragnatoskr",
    preco: 29.99,
    rating: 4.5,
    tag: "Popular",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/ratatoskr_ragnatoskr.jpg",
  },
  {
    id: 2,
    titulo: "Loki - Slasher",
    preco: 19.99,
    rating: 4.8,
    tag: "Melhor Valor",
    imagem: "https://webcdn.hirezstudios.com/smite/god-skins/loki_slasher.jpg",
  },
  {
    id: 3,
    titulo: "Kali - Trophy Hunter",
    preco: 14.99,
    rating: 4.2,
    tag: "Econômico",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/kali_trophy-hunter.jpg",
  },
  {
    id: 4,
    titulo: "Mercury - Shaolin Fury",
    preco: 19.99,
    rating: 4.9,
    tag: "Oferta",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/mercury_shaolin-fury.jpg",
  },
  {
    id: 5,
    titulo: "Thanatos - Jack the Reaper",
    preco: 29.99,
    rating: 4.0,
    tag: "Oferta",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/thanatos_jack-the-reaper.jpg",
  },
  {
    id: 6,
    titulo: "Thor - Valkyrie Bride",
    preco: 59.99,
    rating: 5.0,
    tag: "Ultimate",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/thor_valkyrie-bride.jpg",
  },
];

function Home() {
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setCarregando(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="w-full flex justify-center mt-16 px-5">
      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-7xl w-full">
        {carregando
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)
          : produtos.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
      </div>
    </main>
  );
}

export default Home;
