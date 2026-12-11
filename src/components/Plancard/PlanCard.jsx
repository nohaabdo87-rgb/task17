import React from "react";
import "./PlanCard.css";

const PlanCard = (props) => {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} width="106px" height="106px" />
      <h4>{props.name}</h4>
      <p>${props.price}/mo*</p>
      <img src="/arrow.png" alt="arrow" width="35px" height="35px" />
    </div>
  );
};

export default PlanCard;
