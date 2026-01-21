import React from 'react';
import stemImg from '../assets/stem_based_approach.jpg';

const Approach = () => {
    return (
        <section className="relative px-4 sm:px-6 lg:px-12 py-16">
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-blue-50/40 to-transparent" />
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 rounded-3xl border border-white/70 bg-white/85 p-10 shadow-[0_30px_70px_rgba(15,23,42,0.1)] backdrop-blur-2xl lg:flex-row">
                <div className="w-full lg:w-1/2">
                    <img src={stemImg} alt="About Us" className="w-full rounded-[2.5rem] object-cover shadow-[0_30px_60px_rgba(15,23,42,0.12)]" />
                </div>
                <div className="w-full space-y-6 text-center lg:w-1/2 lg:text-left">
                    <span className="inline-flex items-center justify-center rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">Our Approach</span>
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                        STEM-Based Approach for <span className="bg-gradient-to-r from-blue-600 via-slate-900 to-orange-500 bg-clip-text text-transparent">Tomorrow's Leaders</span>
                    </h2>
                    <p className="text-base leading-relaxed text-slate-600">
                        Our STEM learning experiences are crafted to blend theory with hands-on exploration, guiding students to absorb complex concepts and immediately apply them through purposeful projects.
                    </p>
                    <p className="text-base leading-relaxed text-slate-600">
                        Learners cultivate problem-solving, critical thinking, creativity, and collaboration while gaining the confidence to innovate with emerging technologies.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Approach