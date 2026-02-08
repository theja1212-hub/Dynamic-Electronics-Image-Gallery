import React from 'react';
import './ImageCard.css';

function ImageCard({ url, title, description }) {
  return (
    <div className="image-card">
      <div className="image-wrapper">
        <img 
          src={url} 
          alt={title}
          className="gallery-image"
        />
      </div>
      <div className="image-details">
        <h3 className="image-title">{title}</h3>
        <p className="image-description">{description}</p>
      </div>
    </div>
  );
}

export default ImageCard;