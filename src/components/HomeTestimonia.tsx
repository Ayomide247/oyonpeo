import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { homeTestimoniaData } from "@/lib/utils";

const Testimonials: React.FC = () => {
  return (
    <div className="py-20 px-10">
      <div className="flex flex-col items-center justify-center w-full my-5">
        <div className="flex items-center gap-3">
          <p className="border-t-2 border-primary px-5 "></p>
          <h5 className="font-exo text-[1rem] text-primary font-bold">
            "Oyo n pe o" powered by Oriyomi Hamzat.
          </h5>
        </div>
        <h1 className="text-[1.8rem] md:text-[2.75rem] font-extrabold text-center text-pure md:w-[70%] font-exo">
          Stay Connected With Oyo Like Never Before.
        </h1>
        <p className="text-center text-[1rem] lg:w-1/2">
          Experience news, services, and real-time updates in one powerful app.
          Simple. Fast. Beautiful.
        </p>
      </div>

      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          reverseDirection: false,
        }}
        loop={true}
        spaceBetween={20}
        slidesPerView={1}
        speed={2000}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {homeTestimoniaData.map(({ id, title, subtitle }) => (
          <SwiperSlide key={id}>
            <div className="bg-white p-6 shadow-lg text-center h-40 flex flex-col items-center justify-between ease-in-out">
              {/* <img src={bg} alt={title} className="w-20 h-20 rounded-full " /> */}
              <p className=" text-pure font-exo font-bold">“{title}”</p>
              <p className=" text-pure  font-exo">— {subtitle}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex flex-col items-center justify-center w-full my-25">
        <h1 className="text-[1.8rem] md:text-[2.75rem] font-extrabold text-center text-pure md:w-[70%] font-exo">
          Download and join the movement
        </h1>
        <button className="flex items-center justify-center w-[200px] gap-3 bg-primary text-secondary p-5 hover:bg-pure transition duration-500 ease-linear font-bold">
          Download Now
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
