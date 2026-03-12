import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function PropertyGallery({ images }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={16}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      className="property-gallery"
    >
      {images.map((image) => (
        <SwiperSlide key={image}>
          <img src={image} alt="Property" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
