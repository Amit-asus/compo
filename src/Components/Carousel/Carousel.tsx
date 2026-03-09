import { useEffect, useState } from "react"


interface CarouselProps {
  images: { src: string, alt: string}[]
    
}
const Carousel = ({images}: CarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    images.forEach((image, index) => {
      const img = new Image();
      img.src = image.src;
    })
  }, [images])

  return (
    <div className='carousel'>
      <div className="carousel-images">
        <img src={images[currentIndex].src} alt={images[currentIndex].alt} />
      </div>
      <div className="actions">
        <button onClick={() => {
          let nextImageIndex = currentIndex-1
          if(nextImageIndex < 0){
            nextImageIndex = images.length - 1
          }
          setCurrentIndex(nextImageIndex)
        }}>Previous</button>
        <button onClick={() => {
          let nextImageIndex = currentIndex+1
          if(nextImageIndex >= images.length){
            nextImageIndex = 0
          }
          setCurrentIndex(nextImageIndex)
        }}>Next</button>
      </div>
    </div>
  )
}

export default Carousel