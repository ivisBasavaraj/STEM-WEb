import React from 'react';
import heroImg from '../assets/hero.png';
import { useEffect, useState } from 'react';
import CustomForm from './CustomForm';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/autoplay';

import img0 from '../assets/logo_carousel.png';
import img1 from '../assets/1.jpg';
import img2 from '../assets/2.jpg';
import img3 from '../assets/3.jpg';
import img4 from '../assets/4.jpg';
import img5 from '../assets/5.jpg';
import img6 from '../assets/6.png';
import img7 from '../assets/7.jpg';
import img8 from '../assets/8.jpg';
import img9 from '../assets/9.webp';
import img10 from '../assets/10.jpg';
import img11 from '../assets/11.jpg';
import img12 from '../assets/12.jpg';
import img13 from '../assets/13.jpg';
import img14 from '../assets/14.jpg';
import img15 from '../assets/15.jpg';
import img16 from '../assets/16.png';
import img18 from '../assets/18.jpg';
import img19 from '../assets/19.jpg';
import img20 from '../assets/20.jpg';
import img21 from '../assets/21.jpg';

const images = [
    img0, img1, img2, img4, img6, img7, img8, img9, img11, img12, img13, img14, img15, img16, img18, img19, img20, img21
  ];

const Hero = () => {
    const [showForm, setShowForm] = useState(false);

    const handleShowForm = () => {
        setShowForm(true);
    };

    const handleCloseForm = () => {
        setShowForm(false);
    };

    return (
        <>
            {showForm && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/70 transition-opacity duration-300 ease-in-out">
                    <div className="relative w-full max-w-xl transform rounded-3xl bg-white p-8 shadow-[0_30px_80px_rgba(15,23,42,0.25)] transition-all duration-300 ease-in-out animate-popup">
                        <CustomForm formType="enquiry" title="Enquiry Form" handleClose={handleCloseForm} />
                    </div>
                </div>
            )}

            <section className="relative mt-10 px-4 sm:px-6 lg:px-12">
                <div className={`relative mx-auto flex w-full max-w-6xl flex-col gap-12 overflow-hidden rounded-3xl border border-white/70 bg-white/80 px-6 pb-12 pt-10 shadow-[0_35px_80px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition-all duration-500 ${showForm ? 'blur-sm' : ''}`}>
                    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-100 via-white to-orange-100" />
                    <div className="absolute -top-28 -right-20 h-64 w-64 rounded-full bg-orange-200/50 blur-3xl" />
                    <div className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl" />

                    <div className="flex flex-col items-center gap-10 lg:flex-row">
                        <div className="w-full space-y-6 text-center lg:w-1/2 lg:text-left">
                            <span className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-lg">Future Ready Learning</span>
                            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                                Empowering <span className="bg-gradient-to-r from-slate-900 via-blue-600 to-orange-500 bg-clip-text text-transparent">Young Innovators</span>
                            </h1>
                            <p className="mx-auto max-w-xl text-base text-slate-600 sm:text-lg">
                                Immersive STEM journeys blending robotics, AI, and design thinking to transform curious minds into confident creators.
                            </p>
                            <div className="flex justify-center lg:justify-start">
                                <button
                                    className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-slate-900 to-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(15,23,42,0.25)] transition duration-300 hover:from-blue-700 hover:to-slate-900"
                                    onClick={handleShowForm}
                                >
                                    Get Started
                                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition duration-300 group-hover:bg-white group-hover:text-slate-900">→</span>
                                </button>
                            </div>
                        </div>

                        <div className="relative w-full lg:w-1/2">
                            <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-gradient-to-tr from-white/40 via-orange-200/40 to-blue-200/40 blur-3xl" />
                            <img src={heroImg} alt="Innovative Learning" className="w-full rounded-[3rem] border border-white/70 bg-white/70 object-cover shadow-[0_40px_80px_rgba(15,23,42,0.15)]" />
                        </div>
                    </div>

                    <div>
                        <Swiper
                            effect={'coverflow'}
                            grabCursor={true}
                            centeredSlides={true}
                            slidesPerView={'auto'}
                            coverflowEffect={{
                                rotate: 0,
                                stretch: 0,
                                depth: 160,
                                modifier: 3,
                                slideShadows: false,
                            }}
                            autoplay={{
                                delay: 2400,
                                disableOnInteraction: false,
                            }}
                            breakpoints={{
                                640: {
                                    slidesPerView: 1.2,
                                    spaceBetween: 24,
                                },
                                1024: {
                                    slidesPerView: 2.2,
                                    spaceBetween: 32,
                                },
                            }}
                            modules={[EffectCoverflow, Autoplay]}
                            className="mySwiper pb-2"
                        >
                            {images.map((image, index) => (
                                <SwiperSlide key={index} className="!w-[260px] md:!w-[320px] lg:!w-[360px]">
                                    <div className="overflow-hidden rounded-2xl border border-white/60 bg-white/90 shadow-[0_25px_50px_rgba(15,23,42,0.12)]">
                                        <img
                                            src={image}
                                            alt={`Slide ${index + 1}`}
                                            className="h-56 w-full object-cover"
                                        />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </section>
        </>

    )
}


export default Hero