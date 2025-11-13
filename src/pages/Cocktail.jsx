import axios from "axios";
import React from "react";
import { Link, Navigate, useLoaderData } from "react-router-dom";
import Wrapper from "../assets/wrappers/CocktailPage";
import { useQuery } from "@tanstack/react-query";

const singleCocktailUrl =
  "https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=";

const singleCocktailQuery = (id) => {
  return {
    queryKey: ["cocktail", id],
    queryFn: async () => {
      const { data } = await axios.get(`${singleCocktailUrl}${id}`);
      return data;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    const { id } = params;
    await queryClient.ensureQueryData(singleCocktailQuery(id));
    return { id };
  };

export default function Cocktail() {
  const { id } = useLoaderData();

  const { data } = useQuery(singleCocktailQuery(id));

  const singleDrink = data.drinks[0];

  const filteredIngredients = Object.keys(singleDrink)
    .filter((item) => {
      return item.startsWith("strIngredient") && singleDrink[item] !== null;
    })
    .map((item) => singleDrink[item])
    .join(",");

  return (
    <Wrapper>
      <header>
        <Link to={"/"} className="btn">
          Back Home
        </Link>
        <h3>{singleDrink.strDrink}</h3>
      </header>
      <div className="drink">
        <img className="img" src={singleDrink.strDrinkThumb} />
        <div className="drink-info">
          <p>
            <span className="drink-data">name: </span>
            {singleDrink.strDrink}
          </p>
          <p>
            <span className="drink-data">Category: </span>
            {singleDrink.strCategory}
          </p>
          <p>
            <span className="drink-data">Info: </span>
            {singleDrink.strAlcoholic}
          </p>
          <p>
            <span className="drink-data">Glass: </span>
            {singleDrink.strGlass}
          </p>
          <p>
            <span className="drink-data">Ingredients: </span>
            {filteredIngredients}
          </p>
          <p>
            <span className="drink-data">Instructions: </span>
            {singleDrink.strInstructions}
          </p>
        </div>
      </div>
    </Wrapper>
  );
}
