'use client';

import { useState } from 'react';
import { testimonials } from '@/lib/api';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="py-20 bg-beige">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
                        <FaStar className="text-primary" />
                        <span className="text-primary text-sm font-semibold">Témoignages</span>
                    </div>
                    <h2 className="section-title">Ce que disent nos voyageurs</h2>
                    <p className="section-subtitle">
                        Des milliers de voyageurs nous font confiance. Voici leurs avis.
                    </p>
                </div>

                {/* Testimonial slider */}
                <div className="max-w-3xl mx-auto relative">
                    <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-lg relative overflow-hidden">
                        <FaQuoteLeft className="text-primary/10 text-6xl absolute top-6 left-6" />

                        <div className="relative z-10">
                            {/* Stars */}
                            <div className="flex gap-1 mb-6">
                                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                                    <FaStar key={i} className="text-yellow-500" />
                                ))}
                            </div>

                            {/* Text */}
                            <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
                                &ldquo;{testimonials[current].text}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full bg-dark-green flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">{testimonials[current].avatar}</span>
                                </div>
                                <div>
                                    <p className="font-bold text-dark-green">{testimonials[current].name}</p>
                                    <p className="text-gray-500 text-sm">{testimonials[current].location}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Nav buttons */}
                    <div className="flex justify-center gap-4 mt-8">
                        <button
                            onClick={prev}
                            className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-primary hover:text-white text-dark-green transition-all"
                            aria-label="Précédent"
                        >
                            <FaChevronLeft />
                        </button>
                        {/* Dots */}
                        <div className="flex items-center gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrent(i)}
                                    className={`w-3 h-3 rounded-full transition-all ${i === current ? 'bg-primary w-8' : 'bg-gray-300'
                                        }`}
                                    aria-label={`Témoignage ${i + 1}`}
                                />
                            ))}
                        </div>
                        <button
                            onClick={next}
                            className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-primary hover:text-white text-dark-green transition-all"
                            aria-label="Suivant"
                        >
                            <FaChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
