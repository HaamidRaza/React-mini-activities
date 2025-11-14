import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import "./style.css"

const StarRating = ({noOfStars = 5}) => {
  const [ratings, setRatings] = useState(0);
  const [hover, setHover] = useState(0);

  function handleClick(currIndex) {
    setRatings(currIndex)
}

  function handleMouseOver(currIndex) {
    setHover(currIndex)
}

  function handleMouseEnter() {
    setHover(ratings)
}
  return (
    <div className="star-rating">
      {[...Array(noOfStars)].map((_, index) => {
        index++;

        return (
          <FaStar
            key={index}
            className={index <= (ratings || hover) ? 'active' : 'inactive'}
            onClick={() => handleClick(index)}
            onMouseMove={() => handleMouseOver(index)}
            onMouseEnter={() => handleMouseEnter(index)}
            size={40}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
