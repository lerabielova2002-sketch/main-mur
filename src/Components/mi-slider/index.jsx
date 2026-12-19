import React from "react";
import Slider from "react-slick";

export function MiSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: true 
  };
  return (
    <Slider {...settings}>
      
        <img src="https://i.pinimg.com/736x/61/11/0d/61110d00f27e54972b1e18844edb42b8.jpg" alt="" />
      
       <img src="https://i.pinimg.com/736x/9b/bd/a5/9bbda59cb410d69251bb1f5dd5668ac9.jpg" alt="" />
     
      {/* <div>
        <h3>3</h3>
      </div>
      <div>
        <h3>4</h3>
      </div>
      <div>
        <h3>5</h3>
      </div>
      <div>
        <h3>6</h3>
      </div> */}
    </Slider>
  );
}