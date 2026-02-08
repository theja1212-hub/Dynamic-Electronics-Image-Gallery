import React from 'react';
import './App.css';
import ImageCard from './ImageCard';

function App() {
  // This is our image data
  const images = [
    {
      id: 1,
      url: '/images/image1.jpg',
      title: 'Apple Ipad',
      description: 'Simple capable and magical Ipad'
    },
    {
      id: 2,
      url: '/images/image2.jpg',
      title: 'Apple Iphone',
      description: 'The smartphone that changed everything'
    },
    {
      id: 3,
      url: '/images/image3.jpg',
      title: 'Samsung Mobile',
      description: 'Professional grade photos made easy'
    },
    {
      id: 4,
      url: '/images/image4.jpg',
      title: 'Apple Macbook',
      description: 'Work anywhere with incredible ease'
    },
    {
      id: 5,
      url: '/images/image5.jpg',
      title: 'Airpods Tws',
      description: 'Wireless magic for your ears'
    },
    {
      id: 6,
      url: '/images/image6.jpg',
      title: 'Apple SmartWatch',
      description: 'Your world on your wrist'
    }
  ];

  return (
    <div className="App">
      <header className="gallery-header">
        <h1>Electronics Image Gallery</h1>
        <p>A beautiful collection of Electronis Images</p>
        <p>High-tech components visual library</p>
      </header>
      
      <div className="gallery-container">
        {images.map((image) => (
          <ImageCard
            key={image.id}
            url={image.url}
            title={image.title}
            description={image.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;