import { type ComponentType } from "react";

import ImgSliderContainer from "./components/ImageSlider/ImgSliderContainer";
import StarRatingContainer from "./components/StarRating/StarRatingContainer";
import BgChangerContainer from "./components/BgChanger/BgChangerContainer";
import AccordionContainer from "./components/Accordion/AccordionContainer";
import ProductSearchContainer from "./components/ProductSearch/ProductSearchContainer";

export interface ProjectEntry {
  color?: string;
  slug: string;
  path: string;
  title: string;
  description: string;
  Component: ComponentType;
}

export const PROJECTS: ProjectEntry[] = [
  {
    // color: "text-[#aa3ad6]",
    slug: "image-slider",
    path: "/projects/image-slider",
    title: "Image Slider",
    description: "Carousel component with navigation and slide indicators :)",
    Component: ImgSliderContainer,
  },
  {
    slug: "star-rating",
    path: "/projects/star-rating",
    title: "Star Rating",
    description: "Star rating for set rating on something",
    Component: StarRatingContainer,
  },
  {
    slug: "bg-changer",
    path: "/projects/bg-changer",
    title: "Bg Changer",
    description: "Change background with hex & rgb color",
    Component: BgChangerContainer,
  },
  {
    slug: "accordion",
    path: "projects/accordion",
    title: "Accordion",
    description: "A simple Accordion",
    Component: AccordionContainer,
  },
  {
    slug: "product-search",
    path: "projects/product-serach",
    title: "Product Search",
    description: "Get random products from API",
    Component: ProductSearchContainer,
  },
];
