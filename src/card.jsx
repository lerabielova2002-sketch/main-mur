import { useState } from "react";
import "./Card.css";
import { FaHeadphonesSimple } from "react-icons/fa6";

export const Card = ({href, img}) => {
  return (
      <div className="card1">
        <div className="div">
          <a className="a" href={href}><h3>Spotify</h3></a>
        </div>
        <img
          className="album"
          src={img}
          alt=""
        />
        <FaHeadphonesSimple />
      </div>
  );
};
