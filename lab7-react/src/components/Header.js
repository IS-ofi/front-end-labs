import React from "react";

function Header(props) {
  return (
    <header>
      <h2>
        <b>{props.name}</b>
      </h2>
    </header>
  );
}

export default Header;
