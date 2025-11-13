import React from "react";
import { useLoaderData } from "react-router-dom";
import axios from "axios";
import CocktailList from "../components/CocktailList";
import SearchForm from "../components/SearchForm";
import { useQuery } from "@tanstack/react-query";

const cocKurl = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=`;

const searchQueryFunction = (searchTerm) => {
  return {
    queryKey: ["search", searchTerm || "all"],
    queryFn: async () => {
      searchTerm = searchTerm || "a";
      const response = await axios.get(`${cocKurl}${searchTerm}`);
      return response.data.drinks;
    },
  };
};

export const loader =
  (queryClient) =>
  async ({ request }) => {
    const url = new URL(request.url);
    const searchTerm = url.searchParams.get("search") || "a";
    await queryClient.ensureQueryData(searchQueryFunction(searchTerm));
    // const response = await axios.get(`${cocKurl}${searchTerm}`);
    return { searchTerm };
  };

export default function Landing() {
  const { searchTerm } = useLoaderData();
  const { data: drinks, isLoading } = useQuery(searchQueryFunction(searchTerm));

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <SearchForm searchTerm={searchTerm} />
      <CocktailList drinks={drinks} />
    </div>
  );
}
