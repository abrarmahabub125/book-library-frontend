import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Banner1 from "../assets/banner1.jpg";
import Banner2 from "../assets/banner2.jpg";
import Banner3 from "../assets/banner3.jpg";

export default function Banner() {
  return (
    <div className="h-[80vh] max-h-10/12 overflow-hidden">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
        navigation={false}
        modules={[Autoplay, Pagination, Navigation]}
        className="h-full transition-all duration-300"
      >
        <SwiperSlide>
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={Banner1}
              className="h-full w-full object-cover object-center"
              alt="banner_1"
            />
            <div className="absolute top-0 left-0 z-30 flex h-full w-full flex-col items-center justify-center bg-black/25 px-4">
              <h1 className="text-center text-2xl font-semibold text-white md:text-3xl xl:text-4xl">
                Welcome to Your World of Books
              </h1>
              <p className="mt-2 text-center text-base text-gray-200 xl:text-lg">
                Discover thousands of books, stories, and knowledge — all in one
                place.
              </p>

              <Link
                to="/all-books"
                className="bg-brand mt-6 rounded-full px-5 py-2.5 font-medium text-white opacity-95 transition-shadow hover:opacity-100 lg:px-6 lg:py-3"
              >
                Browse Collection
              </Link>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={Banner2}
              className="h-full w-full object-cover object-center"
              alt="banner_1"
            />
            <div className="absolute top-0 left-0 z-30 flex h-full w-full flex-col items-center justify-center bg-black/25 px-4">
              <h1 className="text-center text-2xl font-semibold text-white md:text-3xl xl:text-4xl">
                A Reader Lives a Thousand Lives
              </h1>
              <p className="mt-2 text-center text-base text-gray-200 xl:text-lg">
                From fiction to facts — find the book that changes your
                perspective.
              </p>

              <Link
                to="/all-books"
                className="bg-brand mt-6 rounded-full px-5 py-2.5 font-medium text-white opacity-95 transition-shadow hover:opacity-100 lg:px-6 lg:py-3"
              >
                Browse Collection
              </Link>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative h-full w-full overflow-hidden">
            <img
              src={Banner3}
              className="h-full w-full object-cover object-center"
              alt="banner_1"
            />
            <div className="absolute top-0 left-0 z-30 flex h-full w-full flex-col items-center justify-center bg-black/25 px-4">
              <h1 className="text-center text-2xl font-semibold text-white md:text-3xl xl:text-4xl">
                Every Genre. Every Age. Every Mind.
              </h1>
              <p className="mt-2 text-center text-base text-gray-200 xl:text-lg">
                Novels, science, history, self-help, kids books — something for
                everyone.
              </p>

              <Link
                to="/all-books"
                className="bg-brand mt-6 rounded-full px-5 py-2.5 font-medium text-white opacity-95 transition-shadow hover:opacity-100 lg:px-6 lg:py-3"
              >
                Browse Collection
              </Link>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
