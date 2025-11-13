import React from "react";
import Wrapper from "../assets/wrappers/CocktailCard";
import { Link, useOutletContext } from "react-router-dom";

export default function CocktailCard({
  idDrink,
  strDrink,
  strDrinkThumb,
  strAlcoholic,
  strGlass,
}) {
  return (
    <Wrapper>
      <div className="img-container">
        <img src={strDrinkThumb} className="img" alt={strDrink} />
      </div>
      <div className="footer">
        <h4>{strDrink}</h4>
        <h5>{strGlass}</h5>
        <p>{strAlcoholic}</p>
        <Link to={`/cocktail/${idDrink}`} className="btn">
          Details
        </Link>
      </div>
    </Wrapper>
  );
}
