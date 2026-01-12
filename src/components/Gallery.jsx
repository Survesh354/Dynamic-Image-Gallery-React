import React from "react";
import { images } from "../data/images";
import ImageCard from "./ImageCard";

function Gallery() {
  return (
    <>
      <h1 className="heading">Dynamic Image Gallery</h1>
      <div className="gallery">
        {images.map((img) => (
          <ImageCard
            key={img.id}
            url={img.url}
            title={img.title}
            description={img.description}
          />
        ))}
      </div>
    </>
  );
}

export default Gallery;
