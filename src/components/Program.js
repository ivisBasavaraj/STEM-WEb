import React from 'react';
import productImg from '../assets/5to7.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import OurPrograms from './OurPrograms';
import roboticsImg from '../assets/robotics.jpg';
import roboticsImg2 from '../assets/P11.jpg';
import iotImg from '../assets/iot.jpg';
import iotImg2 from '../assets/P21.jpg';
import iotImg3 from '../assets/P22.jpg';
import droneImg from '../assets/P31.jpg';
import droneImg2 from '../assets/P32.jpg';
import arvrImg from '../assets/P41.jpg';
import arvrImg2 from '../assets/P43.jpg';
import arvrImg3 from '../assets/16.png';
import printingImg from '../assets/3dprinting.jpg';
import printingImg2 from '../assets/P52.jpg';
import mechanicalImg from '../assets/P61.jpg';
import mechanicalImg2 from '../assets/P62.jpg';
import mechanicalImg3 from '../assets/P63.jpg';

const Program = () => {
  const content = [
    {
      id: 1,
      title: 'Robotics Labs',
      description: 'Hands-on robotics kits, humanoid robots, and AI-based robotics education. Students explore real-world robotics systems through interactive learning.',
      images: [roboticsImg, roboticsImg2],
      delay: 2000
    },
    {
      id: 2,
      title: 'IoT Labs',
      description: 'Equip students to explore smart technology and connected devices. They learn how sensors and networks enable cutting-edge innovations in various industries.',
      images: [iotImg, iotImg2, iotImg3],
      delay: 2500
    },
    {
      id: 3,
      title: 'Drone Technology Labs',
      description: 'Students learn drone mechanics, piloting, and coding in an exciting hands-on environment. Prepare future drone engineers with real-world flight experience.',
      images: [droneImg, droneImg2],
      delay: 2000
    },
    {
      id: 4,
      title: 'AR / VR Labs',
      description: 'Augmented and virtual reality-based learning modules offer immersive education. Students engage in interactive simulations to enhance their understanding of complex concepts.',
      images: [arvrImg, arvrImg2, arvrImg3],
      delay: 2500
    },
    {
      id: 5,
      title: '3D Printing & CAD Labs',
      description: 'From design to production, students explore creativity through 3D modeling and printing. Learn CAD software and experience the full prototyping process.',
      images: [printingImg, printingImg2],
      delay: 2000
    },
    {
      id: 6,
      title: 'Mechanical, Electronics & Electrical Labs',
      description: 'Practical learning for aspiring engineers with hands-on experience in mechanics, electronics, and electrical systems. Students build real-world problem-solving skills.',
      images: [mechanicalImg, mechanicalImg2, mechanicalImg3],
      delay: 2500
    }
  ];

  return (
    <>
      <div className="flex flex-col md:flex-row items-center md:gap-4 justify-between bg-white p-8">

        <div className="md:w-1/2 w-full text-center md:text-center space-y-4">

          <div className="relative inline-block">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-ubuntu text-center text-blue-400 relative z-10">
              Products and Services
            </h1>
          </div>

          <h2 className="text-sm md:text-base text-left font-medium text-black">
            We offer cutting-edge educational products and services designed to immerse K-12 students in hands-on learning. Our Skill Lab setups include Robotics, IoT, Drone Technology, AR/VR, 3D Printing, and Engineering labs.
          </h2>

          <h2 className="text-sm md:text-base text-left font-medium text-black">
            We also provide specialized training programs, workshops, and bootcamps in fields like AI, coding, and design. Additionally, we offer continuous maintenance and support for school lab infrastructures.
          </h2>
        </div>


        <div className="md:w-1/2 w-full flex justify-center mt-8 md:mt-0">
          <img src={productImg} alt="About Us" className="w-full lg:w-[480px] h-80 object-contain" />
        </div>


      </div>

      <div className="flex flex-col bg-violet-100 p-8">
        <div className="w-full text-center mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-ubuntu text-blue-400">
            Skill Lab <span className="text-[#ff7722]">Setups</span>
          </h1>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-8">
          {content.map((item) => (
            <div key={item.id} className="space-y-4 mb-4">
              <div className="flex flex-col mb-4 md:mb-0">
                <h3 className="text-lg md:text-xl py-2 font-semibold text-blue-400">
                  {item.id}. {item.title}
                </h3>
                <p className="text-sm md:text-base py-2 text-black">
                  {item.description}
                </p>
              </div>

              <div className="w-full">
                <Swiper
                  effect={'flip'}
                  grabCursor={true}
                  centeredSlides={true}
                  slidesPerView={1}
                  autoplay={{
                    delay: item.delay,
                    disableOnInteraction: false,
                  }}
                  loop={true}
                  className="mySwiper"
                  modules={[Autoplay]}
                >
                  {item.images.map((image, index) => (
                    <SwiperSlide key={index} className='flex justify-center'>
                      <img src={image} alt={`Slide ${index + 1}`} className="w-[250px] h-[200px] md:w-[600px] md:h-[300px] object-cover rounded-lg" />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          ))}
        </div>

      </div>

      <OurPrograms bgColor="bg-orange-100" hoverColor="bg-violet-100" />
    </>
  )
}

export default Program