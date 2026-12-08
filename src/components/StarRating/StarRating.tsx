// Hook
import { useState } from "react";
// Icon
import { FaStar } from "react-icons/fa6";
// type
type StarRatingPropsType = {
  starCount: number;
};

function StarRating({ starCount }: StarRatingPropsType) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);

  const chooseRating = (num: number) => setRating((prevNum) => (prevNum = num));
  const chooseRatingOnHover = (num: number) => {
    return setHoverRating(num);
  };
  const onMouseLeaveHandler = () => {
    setHoverRating(0);
  };
  return (
    <>
      <h1 className="text-6xl text-center mt-5">Star Rating</h1>
      <article
        onMouseLeave={onMouseLeaveHandler}
        role="radiogroup"
        aria-label="rating"
        className="flex justify-center mt-20 gap-4"
      >
        {Array.from({ length: starCount }, (_, index) => {
          const numOfStar = index + 1;
          const isFilled = numOfStar <= (hoverRating || rating);
          return (
            <button
              key={numOfStar}
              role="radio"
              type="button"
              aria-label={`${numOfStar} of ${starCount} stars.`}
              aria-checked={numOfStar <= rating}
              onClick={() => chooseRating(numOfStar)}
              onMouseEnter={() => chooseRatingOnHover(numOfStar)}
              className={`${isFilled ? `text-yellow-400` : ``} text-6xl cursor-pointer`}
            >
              <FaStar aria-hidden="true" className="" />
            </button>
          );
        })}
      </article>
    </>
  );
}

export default StarRating;
