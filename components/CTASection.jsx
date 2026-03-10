import Link from 'next/link';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';

export default function CTASection() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative bg-dark-green rounded-3xl overflow-hidden">
                    {/* Background image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-20"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=1920&q=80')`,
                        }}
                    />

                    {/* Content */}
                    <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20 text-center">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white mb-6">
                            Prêt pour votre prochaine{' '}
                            <span className="text-primary">aventure ?</span>
                        </h2>
                        <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
                            Contactez-nous dès aujourd&apos;hui pour planifier votre voyage de rêve au Maroc.
                            Nos experts sont à votre disposition pour créer un circuit sur mesure.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <Link href="/contact" className="btn-primary text-base !py-4 !px-8">
                                Planifier mon voyage
                                <FaArrowRight />
                            </Link>
                            <a
                                href="https://wa.me/212600000000"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-lg"
                            >
                                <FaWhatsapp className="text-xl" />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
