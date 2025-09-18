import { useEffect, useState } from "react";
import { ProductCard, Skeleton } from "../components";

const produtos = [
  {
    id: 1,
    titulo: "Erlang Shen - Monster Trainer",
    preco: 29.99,
    rating: 4.5,
    tag: "Popular",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/erlang_shen_monster-trainer.jpg",
  },
  {
    id: 2,
    titulo: "Bellona - Rock-a-Bellona",
    preco: 19.99,
    rating: 4.8,
    tag: "Melhor Valor",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/bellona_rock-a-bellona.jpg",
  },
  {
    id: 3,
    titulo: "Osiris - Frankenhotep",
    preco: 14.99,
    rating: 4.2,
    tag: "Econômico",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/osiris_frankenhotep.jpg",
  },
  {
    id: 4,
    titulo: "Chaac - SlaughterHouse",
    preco: 29.99,
    rating: 4.9,
    tag: "Oferta",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/chaac_slaughterhouse.jpg",
  },
  {
    id: 5,
    titulo: "Amaterasu - Foxy",
    preco: 29.99,
    rating: 4.0,
    tag: "Oferta",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/amaterasu_foxy.jpg",
  },
  {
    id: 6,
    titulo: "Vamana - Lil' Mana",
    preco: 59.99,
    rating: 5.0,
    tag: "Ultimate",
    imagem:
      "https://webcdn.hirezstudios.com/smite/god-skins/vamana_lil-mana.jpg",
  },
];

function Home() {
  const [carregando, setCarregando] = useState(true);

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
