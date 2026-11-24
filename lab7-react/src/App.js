import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Goods from "./components/Goods";

function App() {
  return (
    <div className="app">
      <Header name="Мішкурова Софія Вікторівна" />
      <Content />
      <Goods />
    </div>
  );
}

export default App;
