
import Carousel from './Carousel'
import './Carousel.css'

const CarouselWrapper = () => {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
      alt: 'Mountain Landscape'
    },
    {
      src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000',
      alt: 'Scenic Hiking'
    },
    {
      src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000',
      alt: 'Forest Path'
    }
  ]

  return (
    <div className="carousel-wrapper">
      <Carousel images={images} />
    </div>
  )
}


export default CarouselWrapper