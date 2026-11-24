import React from "react";
import GoodsCard from "./GoodsCard";

const goods = [
  {
    id: 1,
    name: "Мальтійський хрест (магніт)",
    price: 120,
    image: "goods/1.webp"
  },
  { id: 2, name: "Оливкова олія з Мальти", price: 450, image: "goods/2.jpg" },
  { id: 3, name: "Мальтійський мед", price: 320, image: "goods/3.jpg" },
  {
    id: 4,
    name: "Керамічна тарілка з Мдіни",
    price: 580,
    image: "goods/4.jpg"
  },
  { id: 5, name: "Червоне вино Maltese", price: 690, image: "goods/5.jpeg" },
  { id: 6, name: "Морська сіль із Гоцо", price: 150, image: "goods/6.jpg" }
];

function Goods() {
  return (
    <section>
      <h2>Сувеніри з Мальти</h2>
      <div className="goods-gallery">
        {goods.map((item) => (
          <GoodsCard
            key={item.id}
            name={item.name}
            price={item.price}
            image={process.env.PUBLIC_URL + "/" + item.image}
          />
        ))}
      </div>
    </section>
  );
}

export default Goods;
