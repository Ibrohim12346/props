import { useState } from "react";
import "./Crad.css";
function Crad(props) {
  return (
    <>
      <div className="Crads">
        <img src={props.imge} alt="" />
        <h2>{props.name}</h2>
        <p>{props.ish}</p>
        <p>{props.soxa}</p>
      </div>
    </>
  );
}

export default Crad;
