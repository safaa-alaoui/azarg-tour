'use client';

import { useEffect, useRef, useState } from 'react';
import { statistics } from '@/lib/api';
import { FaUsers, FaRoute, FaMapMarkedAlt, FaCalendarCheck } from 'react-icons/fa';

const icons = [FaUsers, FaRoute, FaMapMarkedAlt, FaCalendarCheck];

function AnimatedCounter({ target, suffix = '' }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const counted = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !counted.current) {
                    counted.current = true;
                    const num = parseInt(target.replace(/\D/g, ''), 10);
                    const duration = 2000;
                    const steps = 60;
                    const increment = num / steps;
                    let current = 0;

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= num) {
                            setCount(num);
                            clearInterval(timer);
                        } else {
                            setCount(Math.floor(current));
                        }
                    }, duration / steps);
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [target]);

    return (
        <span ref={ref}>
            {count}{suffix}
        </span>
    );
}

export default function StatisticsSection() {
    return (
        <section className="py-20 bg-dark-green relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-14">
                    <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mb-4">
                        Azerg Tours en chiffres
                    </h2>
                    <p className="text-white/60 text-lg max-w-xl mx-auto">
                        Des performances qui témoignent de notre engagement envers l&apos;excellence.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {statistics.map((stat, index) => {
                        const Icon = icons[index];
                        const suffix = stat.value.includes('+') ? '+' : '';
                        return (
                            <div key={stat.id} className="text-center group">
                                <div className="w-16 h-16 mx-auto bg-white/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                                    <Icon className="text-primary text-2xl" />
                                </div>
                                <p className="text-4xl font-bold text-white font-heading mb-2">
                                    <AnimatedCounter target={stat.value} suffix={suffix} />
                                </p>
                                <p className="text-white/60 text-sm">{stat.label}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
