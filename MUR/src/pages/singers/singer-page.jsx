import { Link, useParams } from "react-router";
import { singers } from "../../Components/singer-list";
import { MiParticles, Navigation } from "../../Components";
import Slider from "react-slick";
import "./singer-page.css";

export default function SingerPage() {
  const { id } = useParams()
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (

    <div>
      <Navigation />
      <h1 className="h1">{singers[id].name}</h1>
      <div className="slider">
        <Slider {...settings}>
          <div>
            <img className="img" src={singers[id].images[0]} alt="" />
          </div>
          <div>
            <img src={singers[id].images[0]} alt="" />
          </div>
          <div>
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
          </div>
        </Slider>
      </div>
      <div className="story"> {singers[id].story} </div>
      <MiParticles />
    </div>


  )
}
