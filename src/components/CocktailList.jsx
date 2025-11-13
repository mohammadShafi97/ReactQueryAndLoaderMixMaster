import React from "react";
import Wrapper from "../assets/wrappers/CocktailList";
import CocktailCard from "./CocktailCard";

export default function CocktailList({ drinks }) {
  return !drinks ? (
    <h4 style={{ textAlign: "center" }}>No Cocktails found</h4>
  ) : (
    <Wrapper>
      {drinks.map((item) => (
        <CocktailCard key={item.idDrink} {...item} />
      ))}
    </Wrapper>
  );
}
