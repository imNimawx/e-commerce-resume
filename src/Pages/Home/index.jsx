import React from "react";
import MainSlider from "./MainSlider";
import DiscountProducts from "./DiscountProduct";
import CategorySection from "./CategorySection";

export default function Home() {
  return (
    <>
      <MainSlider />
      <DiscountProducts/>
      <CategorySection/>
    </>
  );
}
