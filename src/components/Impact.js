// import React from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/effect-fade';
// import 'swiper/css/autoplay';
// import img1 from '../assets/newsImg1.jpg';
// import img2 from '../assets/newsImg2.jpg';
// import img3 from '../assets/newsImg3.jpg';
// import img4 from '../assets/newsImg4.jpg';
// import img5 from '../assets/newsImg5.jpg';

// const images = [img1, img2, img3, img4, img5];

// const Impact = () => {
//   return (
//     <div className="flex flex-col md:flex-row items-center md:gap-4 justify-between bg-white p-8">
//       <div className="w-full text-center md:text-center space-y-4">
//         <div className="relative inline-block">
//           <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-ubuntu text-center text-blue-400 relative z-10">
//             News and Events
//           </h1>
//         </div>
//         <div className="py-4 w-full">
//           <Swiper
//             effect="fade"
//             grabCursor={true}
//             centeredSlides={true}
//             slidesPerView={1}
//             autoplay={{
//               delay: 4000, 
//               disableOnInteraction: false,
//             }}
//             speed={800} 
//             breakpoints={{
//               640: {
//                 slidesPerView: 1,
//                 spaceBetween: 20,
//               },
//               768: {
//                 slidesPerView: 1, 
//                 spaceBetween: 30,
//               },
//               1024: {
//                 slidesPerView: 1, 
//                 spaceBetween: 40,
//               },
//             }}
//             modules={[Autoplay]}
//             className="mySwiper"
//           >
//             {images.map((image, index) => (
//               <SwiperSlide key={index} className="flex justify-center">
//                 <img
//                   src={image}
//                   alt={`Slide ${index + 1}`}
//                   className="sm:w-[250px] sm:h-[200px] w-full h-[200px] md:w-[600px] md:h-[300px] lg:w-[720px] lg:h-[420px] object-fill rounded-lg border-2 border-[#ff7722]"
//                 />
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Impact;

import React from 'react'

const Impact = () => {
  return (
    <div className='py-40 text-center'>
      <h2 className='uppercase text-4xl text-blue-500'>Coming Soon...</h2>
    </div>
  )
}

export default Impact