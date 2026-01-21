import React from 'react';
import beginnerImg from '../assets/beginner.png';
import intermediateImg from '../assets/5to7.jpg';
import advancedImg from '../assets/advanced.png';

const StudentOfferings = () => {
    const offerigsData = [
        {
            title: 'Beginner (Grade 1-4)',
            description: 'Introduction to coding, robotics basics, and problem-solving through interactive projects.',
            image: beginnerImg,
        },
        {
            title: 'Intermediate (Grade 5-7)',
            description: 'Exploring AI, Robotics, IoT, and 3D Printing through real-world applications.',
            image: intermediateImg,
        },
        {
            title: 'Advanced (Grade 8-9)',
            description: 'Dive deep into AI, Robotics, Drones, and AR/VR, with projects that challenge students to innovate and create.',
            image: advancedImg,
        },
    ];

    return (
        <section className="relative py-16 px-4 sm:px-6 lg:px-12">
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-orange-50/60 via-white to-blue-50/60" />
            <div className="mx-auto max-w-4xl text-center">
                <span className="inline-flex items-center justify-center rounded-full bg-orange-100 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-orange-500">Learning Pathways</span>
                <h2 className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl">
                    Our Offerings for <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-blue-600 bg-clip-text text-transparent">K-12 Students</span>
                </h2>
                <p className="mt-4 text-base text-slate-600">
                    Progressively designed programs that adapt to each learner’s pace, inspiring curiosity and building mastery at every stage.
                </p>
            </div>
            <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
                {offerigsData.map((item, index) => (
                    <div
                        key={index}
                        className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/85 shadow-[0_25px_60px_rgba(15,23,42,0.12)] transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_35px_80px_rgba(15,23,42,0.18)]"
                    >
                        <div className="relative h-56 w-full overflow-hidden">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                        </div>
                        <div className="space-y-3 p-8 text-left">
                            <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                            <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default StudentOfferings