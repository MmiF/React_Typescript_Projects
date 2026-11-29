import { type ComponentType } from "react";

import ImgSliderContainer from "./components/ImageSlider/ImgSliderContainer";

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
];
