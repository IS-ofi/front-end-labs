import React from "react";

function Image(props) {
  return (
    <a href={props.href} className="image-link">
      <img
        className="city-image"
        src={props.src}
        alt={props.alt}
        style={{ width: props.width + "px", height: "auto" }}
      />
    </a>
  );
}

export default Image;
