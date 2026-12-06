import { Suspense } from "react";
import { ImgErrorBoundary } from "./ImgErrorBoundary";
import { getImgFromAPI } from "./fetchImg";
import { FaArrowsRotate } from "react-icons/fa6";
import ImageSlider from "./ImageSlider";

function ImgSliderContainer() {
  return (
    <>
      <ImgErrorBoundary>
        <h2 className="text-5xl text-center my-4">Image slider</h2>
        <Suspense
          fallback={
            <div className="flex justify-center mt-15">
              <span>
                <FaArrowsRotate className="text-5xl animate-spin text-yellow-300" />
              </span>
            </div>
          }
        >
          <ImageSlider imgPromise={getImgFromAPI} />
        </Suspense>
      </ImgErrorBoundary>
    </>
  );
}

export default ImgSliderContainer;
