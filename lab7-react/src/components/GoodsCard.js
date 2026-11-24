import React from "react";

function GoodsCard(props) {
  return (
    <div className="goods-card">
      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
      <p className="price">{props.price} грн</p>
    </div>
  );
}

export default GoodsCard;
