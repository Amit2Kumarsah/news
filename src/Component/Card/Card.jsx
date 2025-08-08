import React from "react";
import "./Card.css";


const Card = ({title, description, image, url, content}) => {
  return (
    <div className="card">
      <div className="left">
        <img
          src={image}
          alt="This is a image"
        />
      </div>
      <div className="right">
        <h3 className="text">
          {title.length > 50 ? title.slice(0, 50) + "..." : title}
        </h3>
        <p className="text">
          {description.length > 100
            ? description.slice(0, 100) + "..."
            : description}
        </p>
        <a
          className="text"
          href={url}
        >
          {url}
        </a>
      </div>
    </div>
  );
};

export default Card;
