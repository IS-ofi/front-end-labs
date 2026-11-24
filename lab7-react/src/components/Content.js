import React from "react";
import Image from "./Image";

const MDINA_LINK =
  "https://minerva-suites.com/uk/complete-guide-how-to-visit-mdina-malta/";
const MDINA_SRC = process.env.PUBLIC_URL + "/mdina.png";

class Content extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      // стан кліків по абзацах (аналог toggleColors з лаб. №4)
      element8Active: false,
      element9Active: false,
      // список зображень: кожне має id та ширину
      images: [{ id: 1, width: 900 }],
      nextId: 2,
    };
  }

  toggleElement8 = () => {
    this.setState((s) => ({ element8Active: !s.element8Active }));
  };

  toggleElement9 = () => {
    this.setState((s) => ({ element9Active: !s.element9Active }));
  };

  addImage = () => {
    this.setState((s) => ({
      images: [...s.images, { id: s.nextId, width: 900 }],
      nextId: s.nextId + 1,
    }));
  };

  // змінює ширину останнього зображення на factor
  resizeLast = (factor) => {
    this.setState((s) => {
      if (s.images.length === 0) return null;
      const images = s.images.slice();
      const last = images[images.length - 1];
      images[images.length - 1] = { ...last, width: last.width * factor };
      return { images };
    });
  };

  increaseImage = () => this.resizeLast(1.2);
  decreaseImage = () => this.resizeLast(0.8);

  deleteImage = () => {
    this.setState((s) => ({ images: s.images.slice(0, -1) }));
  };

  render() {
    const { element8Active, element9Active, images } = this.state;

    const style8 = element8Active
      ? { backgroundColor: "rgb(2, 183, 254)", color: "white" }
      : {};
    const style9 = element9Active
      ? { backgroundColor: "rgb(252, 230, 115)", color: "white" }
      : {};

    return (
      <main>
        <p>Дата і місце народження: 3 березня 2005 року, м.Макіївка</p>
        <p>
          Освіта: Миронівський академічний ліцей №3,
          <br />
          КЗ КОР "Білоцерківський гуманітарно-педагогічний фаховий коледж",
          <br />
          НТУУ "КПІ"
        </p>
        <p>Хобі</p>
        <ul>
          <li>Танці</li>
          <li>Йога</li>
          <li>Створення контенту</li>
        </ul>
        <p>Улюблені фільми/книги</p>
        <ol>
          <li>"Віднесені вітром" Маргарет Мітчел</li>
          <li>"Таємна історія" Донна Тарт</li>
          <li>"Догмен", 2023</li>
        </ol>

        <p
          id="target-element-8"
          className="clickable"
          style={style8}
          onClick={this.toggleElement8}
        >
          Мдіна — це давня стародавня столиця Мальти, відома як «Місто тиші».
          Це одне з найкрасивіших середньовічних міст Європи, розташоване на
          вершині пагорба в центрі острова, звідки відкривається панорамний
          вигляд на всю Мальту.
        </p>
        <p
          className="clickable target-element-9"
          style={style9}
          onClick={this.toggleElement9}
        >
          Історія: Місту понад 4000 років. Його заснували фінікійці, згодом
          перебудували римляни, а свій сучасний середньовічний вигляд з
          вузькими вуличками воно отримало завдяки норманам та
          лицарям-іоаннітам.
        </p>
        <p>
          Атмосфера: У місті постійно проживає всього близько 250 людей. В'їзд
          автомобілів (крім транспорту місцевих жителів та спецслужб) тут
          заборонений. Через це на вулицях панує унікальна, майже містична
          тиша.
        </p>
        <p>
          Поп-культура: Саме Мдіна стала першим втіленням міста Королівська
          Гавань у першому сезоні серіалу «Гра престолів».
        </p>

        <div id="image-container">
          {images.map((img) => (
            <Image
              key={img.id}
              href={MDINA_LINK}
              src={MDINA_SRC}
              alt="Мдіна"
              width={img.width}
            />
          ))}
        </div>

        <div className="controls">
          <button onClick={this.addImage}>Додати</button>
          <button onClick={this.increaseImage}>Збільшити</button>
          <button onClick={this.decreaseImage}>Зменшити</button>
          <button onClick={this.deleteImage}>Видалити</button>
        </div>
      </main>
    );
  }
}

export default Content;
