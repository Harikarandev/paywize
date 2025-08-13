import { useState, useEffect, useRef, useMemo } from "react";

export const Photos = () => {
  const [photos, setPhotos] = useState([]);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);

  const containerRef = useRef(null);
  const height = 40; // px

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
      .then((response) => response.json())
      .then((data) => setPhotos(data))
      .catch((error) => console.log(error));
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      setViewportHeight(containerRef.current.clientHeight);
    }
  }, []);

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  const startIndex = Math.floor(scrollTop / height);
  const visibleCount = Math.ceil(viewportHeight / height);
  const endIndex = Math.min(photos.length - 1, startIndex + visibleCount);

  const visibleItems = useMemo(() => {
    return photos.slice(startIndex, endIndex + 1);
  }, [photos, startIndex, endIndex]);

  return (
    <div
      ref={containerRef}
      style={{
        height: "100vh",
        overflowY: "auto",
        position: "relative",
        border: "1px solid #ccc",
        padding:'10px'
      }}
      onScroll={handleScroll}
    >
         <h1 style={{textAlign:'center', position:'sticky', top:0, backgroundColor:'white',zIndex:1000}}>Photos List of 5000 photos</h1>
      {/* Spacer to make scrollbar correct */}
      <div style={{ height: photos.length * height, position: "relative" }}>
        {visibleItems.map((photo, i) => {
          const index = startIndex + i;
          return (
            <div
              key={photo.id}
              style={{
                position: "absolute",
                top: index * height,
                left: 0,
                height: height,
                padding: "0 10px",
                boxSizing: "border-box",
                borderBottom: "1px solid #eee",
                background: "#fff",
                display: "flex",
                alignItems: "center",
              }}
            >
              {photo.title}
            </div>
          );
        })}
      </div>
    </div>
  );
};
