import { useState } from "react";
import "./Box.css";

function Box(props) {
  return (
    <>
      <div className="info2">
        <img src={props.infoi} alt="" />
        <h3>{props.imfoh}</h3>
        <p>{props.infop}</p>
        <button>Read now</button>
      </div>
    </>
  );
}

export default Box;
