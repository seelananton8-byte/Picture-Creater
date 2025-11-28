import {  useRef, useState } from "react";

function ImageCard({ image }) {
  const imageRef = useRef(null);
  const [spans, setSpans] = useState(0);

  const handleImageLoad = () => {
    const height = imageRef.current.clientHeight;
    const spansValue = Math.ceil(height / 10);
    setSpans(spansValue);
  };

  return (
    <div style={{ gridRowEnd: `span ${spans}` }}>
      <img
        ref={imageRef}
        src={image.urls.small}
        alt={image.alt_description}
        onLoad={handleImageLoad}
      />
    </div>
  );
}

export default ImageCard;
