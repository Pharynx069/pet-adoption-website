import React from "react";
import Pets from "./Pets";

export default function Cat({ mode, pageSize }) {
  return (
    <Pets
      mode={mode}
      pageSize={pageSize}
      forcedType="Cat"
    />
  );
}