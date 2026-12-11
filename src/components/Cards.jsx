import React from "react";
import "./Cards.css";
import PlanCard from "./Plancard/PlanCard";

const Cards = () => {
    const plans = [
  {
    id: 1,
    img: "/1.png",
    planName: "Basic",
    planPrice: 2.99
  },
  { 
    id:2,
    img: "/2.png",
    planName: "Standard",
    planPrice: 5.99
  },
  {
    id:3,
    img: "/3.png",
    planName: "Premium",
    planPrice: 9.99
  },
  {
    id:4,
    img: "/4.png",
    planName: "Business",
    planPrice: 14.99
  }
];
  return (
    <section className="plans">

      <h1>Pick your perfect web hosting plan</h1>

      <div className="cards">
{plans.map(({id,img,planName,planPrice})=>{
    
    return( 
    <PlanCard 
        key={id} 
        image={img} 
        name={planName} 
        price={planPrice} />
 )
})}
       
     

       
      

      </div>

    </section>
  );
};

export default Cards;
