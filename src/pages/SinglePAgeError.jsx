import React from "react";
import { useRouteError } from "react-router-dom";

export default function SinglePAgeError() {
  const error = useRouteError();
  return (
    <div>
      <h2>{error.message}</h2>
    </div>
  );
}
