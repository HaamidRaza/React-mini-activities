import React from "react";
import "./App.css"
import Accordian from "./components/accordian";
import StarRating from "./components/ratings/star-rating";
import ImageSlider from "./components/image-slider/imageSlider";
import MenuUI from "./components/menu-ui";
import menus from "./components/menu-ui/data";
import QrCodeGenerate from "./components/QR-Code";

const App = () => {
  return (
    <div className="main">
      {/* <Accordian /> */}

      {/* <StarRating noOfStars={5}/> */}

      {/* <ImageSlider
        url={"https://picsum.photos/v2/list"}
        page={"1"}
        limit={"5"}
      /> */}

      {/* <MenuUI menus={menus}/> */}

      {/* <QrCodeGenerate/> */}

    </div>
  );
};

export default App;
