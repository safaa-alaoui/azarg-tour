import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background video */}
            <div className="absolute inset-0 overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/media/hero-bg.jpeg"
                    className="absolute min-w-full min-h-full object-cover"
                >
                    <source src="/media/hero-video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-r from-dark-green/70 via-dark-green/50 to-dark-green/30" />
            </div>

            {/* Animated shapes */}
            <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
                <div className="max-w-2xl">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6">
                        <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
                        <span className="text-white/90 text-sm font-medium">
                            Agence de voyage N°1 au Maroc
                        </span>
                    </div>

                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-heading text-white leading-tight mb-8">
                        Explorez la beauté{' '}
                        <span className="text-white">du Maroc</span>
                    </h1>

                    <p className="text-xl text-white/80 leading-relaxed mb-12 max-w-xl">
                        Découvrez des excursions inoubliables, des circuits dans le désert et des
                        expériences uniques à travers tout le Maroc.
                    </p>

                    {/* CTA buttons */}
                    <div className="flex flex-wrap items-center gap-4">
                        <Link href="/activites" className="btn-primary text-base !py-3.5 !px-8">
                            Découvrir nos circuits
                            <FaArrowRight />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll down indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
                <span className="text-white/50 text-xs">Défiler</span>
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5">
                    <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
                </div>
            </div>
        </section>
    );
}
