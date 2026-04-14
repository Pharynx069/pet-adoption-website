import React from "react";
import Pets from "./Pets";

export default function Dog({ mode, pageSize }) {
  return (
    <Pets
      mode={mode}
      pageSize={pageSize}
      forcedType="Dog"
    />
  );
}